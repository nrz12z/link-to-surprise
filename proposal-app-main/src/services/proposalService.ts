import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  increment,
  onSnapshot,
  query,
  runTransaction,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
  Unsubscribe,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { FIELD_LIMITS, LoveLetterDoc, ProposalDoc, ProposalFormValues, ViewEventDoc } from '../types';
import {
  detectDeviceType,
  generateShortId,
  isValidProposalId,
  sanitizeProposalForm,
} from '../utils/proposalUtils';

export async function createProposal(
  creatorUid: string,
  rawForm: ProposalFormValues
): Promise<string> {
  const sanitized = sanitizeProposalForm(rawForm);
  if (!sanitized.herName) {
    throw new Error("Please enter her name first.");
  }

  const proposalId = generateShortId(8);
  const path = `proposals/${proposalId}`;
  const proposalRef = doc(db, 'proposals', proposalId);

  try {
    await setDoc(proposalRef, {
      proposalId,
      creatorUid,
      ...sanitized,
      status: 'pending',
      escapeAttempts: 0,
      viewCount: 0,
      hasLetter: false,
      letterOpened: false,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      firstOpenedAt: null,
      respondedAt: null,
      letterSentAt: null,
      letterOpenedAt: null,
    });
    return proposalId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function getProposalById(proposalId: string): Promise<ProposalDoc | null> {
  if (!isValidProposalId(proposalId)) return null;
  const path = `proposals/${proposalId}`;
  try {
    const snap = await getDoc(doc(db, 'proposals', proposalId));
    if (!snap.exists()) return null;
    return snap.data() as ProposalDoc;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export function subscribeToProposal(
  proposalId: string,
  onData: (proposal: ProposalDoc | null) => void,
  onMissingOrError?: (err: Error) => void
): Unsubscribe {
  if (!isValidProposalId(proposalId)) {
    onData(null);
    return () => {};
  }
  const path = `proposals/${proposalId}`;
  return onSnapshot(
    doc(db, 'proposals', proposalId),
    (snap) => {
      onData(snap.exists() ? (snap.data() as ProposalDoc) : null);
    },
    (error) => {
      if (onMissingOrError) {
        onMissingOrError(error);
      } else {
        handleFirestoreError(error, OperationType.GET, path);
      }
    }
  );
}

export function subscribeToCreatorProposals(
  creatorUid: string,
  onData: (proposals: ProposalDoc[]) => void
): Unsubscribe {
  const path = 'proposals';
  const q = query(collection(db, 'proposals'), where('creatorUid', '==', creatorUid));
  return onSnapshot(
    q,
    (snapshot) => {
      const items = snapshot.docs.map((d) => d.data() as ProposalDoc);
      items.sort((a, b) => {
        const aTime = a.createdAt ? a.createdAt.toMillis() : Date.now();
        const bTime = b.createdAt ? b.createdAt.toMillis() : Date.now();
        return bTime - aTime;
      });
      onData(items);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, path);
    }
  );
}

export async function recordProposalView(proposalId: string): Promise<void> {
  if (!isValidProposalId(proposalId)) return;
  const path = `proposals/${proposalId}`;
  const proposalRef = doc(db, 'proposals', proposalId);
  const viewId = generateShortId(12);
  const viewRef = doc(db, 'proposals', proposalId, 'views', viewId);

  try {
    await runTransaction(db, async (tx) => {
      const snap = await tx.get(proposalRef);
      if (!snap.exists()) return;
      const data = snap.data() as ProposalDoc;

      tx.update(proposalRef, {
        viewCount: (data.viewCount ?? 0) + 1,
        firstOpenedAt: data.firstOpenedAt ?? serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      tx.set(viewRef, {
        proposalId,
        creatorUid: data.creatorUid,
        deviceType: detectDeviceType(),
        openedAt: serverTimestamp(),
      });
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function recordEscapeAttempt(proposalId: string): Promise<void> {
  if (!isValidProposalId(proposalId)) return;
  const path = `proposals/${proposalId}`;
  try {
    await updateDoc(doc(db, 'proposals', proposalId), {
      escapeAttempts: increment(1),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function submitProposalAnswer(
  proposalId: string,
  status: 'accepted' | 'declined',
  localEscapeCount: number
): Promise<void> {
  if (!isValidProposalId(proposalId)) return;
  const path = `proposals/${proposalId}`;
  const proposalRef = doc(db, 'proposals', proposalId);

  try {
    await runTransaction(db, async (tx) => {
      const snap = await tx.get(proposalRef);
      if (!snap.exists()) return;
      const data = snap.data() as ProposalDoc;
      if (data.status !== 'pending') return;

      const safeEscapeCount = Math.min(
        999,
        Math.max(data.escapeAttempts ?? 0, localEscapeCount)
      );

      tx.update(proposalRef, {
        status,
        escapeAttempts: safeEscapeCount,
        respondedAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function submitLoveLetter(
  proposalId: string,
  creatorUid: string,
  senderName: string,
  rawMessage: string
): Promise<void> {
  const message = rawMessage.trim().slice(0, FIELD_LIMITS.letterMessage);
  if (!message) {
    throw new Error('Please write a short note before sending.');
  }

  const path = `proposals/${proposalId}/letters/reply`;
  const letterRef = doc(db, 'proposals', proposalId, 'letters', 'reply');
  const proposalRef = doc(db, 'proposals', proposalId);

  try {
    const batch = writeBatch(db);
    batch.set(letterRef, {
      proposalId,
      creatorUid,
      senderName: senderName.trim().slice(0, FIELD_LIMITS.herName),
      message,
      createdAt: serverTimestamp(),
    });
    batch.update(proposalRef, {
      hasLetter: true,
      letterSentAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function markLetterOpened(proposalId: string): Promise<void> {
  if (!isValidProposalId(proposalId)) return;
  const path = `proposals/${proposalId}`;
  try {
    await updateDoc(doc(db, 'proposals', proposalId), {
      letterOpened: true,
      letterOpenedAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export function subscribeToPrivateLetter(
  proposalId: string,
  onData: (letter: LoveLetterDoc | null) => void
): Unsubscribe {
  const path = `proposals/${proposalId}/letters/reply`;
  return onSnapshot(
    doc(db, 'proposals', proposalId, 'letters', 'reply'),
    (snap) => {
      onData(snap.exists() ? (snap.data() as LoveLetterDoc) : null);
    },
    (error) => {
      handleFirestoreError(error, OperationType.GET, path);
    }
  );
}

export function subscribeToViewEvents(
  proposalId: string,
  creatorUid: string,
  onData: (views: ViewEventDoc[]) => void
): Unsubscribe {
  const path = `proposals/${proposalId}/views`;
  const q = query(
    collection(db, 'proposals', proposalId, 'views'),
    where('creatorUid', '==', creatorUid)
  );
  return onSnapshot(
    q,
    (snap) => {
      const events = snap.docs.map((d) => d.data() as ViewEventDoc);
      events.sort((a, b) => {
        const aTime = a.openedAt ? a.openedAt.toMillis() : Date.now();
        const bTime = b.openedAt ? b.openedAt.toMillis() : Date.now();
        return bTime - aTime;
      });
      onData(events);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, path);
    }
  );
}

export async function deleteProposal(proposalId: string): Promise<void> {
  if (!isValidProposalId(proposalId)) return;
  const path = `proposals/${proposalId}`;
  try {
    await deleteDoc(doc(db, 'proposals', proposalId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
