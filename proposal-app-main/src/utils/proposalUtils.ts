import { Timestamp } from 'firebase/firestore';
import { FIELD_LIMITS, ProposalFormValues } from '../types';

export function resolveGreeting(greetingTemplate: string, herName: string): string {
  const safeHer = herName.trim() || 'Someone Special';
  return greetingTemplate.replace(/\[HER_NAME\]/gi, safeHer);
}

const CREATOR_ID_STORAGE_KEY = 'heartnote_creator_id';
let memoryCreatorId: string | null = null;

export function getCreatorId(): string {
  if (memoryCreatorId) return memoryCreatorId;
  try {
    const existing = window.localStorage.getItem(CREATOR_ID_STORAGE_KEY);
    if (existing && /^[a-zA-Z0-9_-]{8,64}$/.test(existing)) {
      memoryCreatorId = existing;
      return existing;
    }
    const created = `creator_${generateShortId(16)}`;
    window.localStorage.setItem(CREATOR_ID_STORAGE_KEY, created);
    memoryCreatorId = created;
    return created;
  } catch {
    memoryCreatorId = `creator_${generateShortId(16)}`;
    return memoryCreatorId;
  }
}

export function generateShortId(length = 8): string {
  const alphabet = 'abcdefghjkmnpqrstuvwxyz23456789';
  const bytes = new Uint8Array(length);
  crypto.getRandomValues(bytes);
  let id = '';
  for (let i = 0; i < length; i++) {
    id += alphabet[bytes[i] % alphabet.length];
  }
  return id;
}

export function isValidProposalId(id: string): boolean {
  return /^[a-zA-Z0-9_-]{4,32}$/.test(id);
}

export function extractYouTubeVideoId(rawUrl: string): string | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return null;
    }

    const host = parsed.hostname.toLowerCase();
    let candidateId: string | null = null;

    if (host === 'youtu.be') {
      candidateId = parsed.pathname.split('/').filter(Boolean)[0] ?? null;
    } else if (
      host === 'www.youtube.com' ||
      host === 'youtube.com' ||
      host === 'm.youtube.com' ||
      host === 'music.youtube.com'
    ) {
      if (parsed.pathname === '/watch') {
        candidateId = parsed.searchParams.get('v');
      } else if (
        parsed.pathname.startsWith('/embed/') ||
        parsed.pathname.startsWith('/shorts/') ||
        parsed.pathname.startsWith('/live/')
      ) {
        candidateId = parsed.pathname.split('/')[2] ?? null;
      }
    }

    if (candidateId && /^[a-zA-Z0-9_-]{11}$/.test(candidateId)) {
      return candidateId;
    }
    return null;
  } catch {
    return null;
  }
}

export function detectDeviceType(): 'mobile' | 'tablet' | 'desktop' {
  if (typeof window === 'undefined') return 'desktop';
  const width = window.innerWidth;
  if (width < 640) return 'mobile';
  if (width < 1024) return 'tablet';
  return 'desktop';
}

export function formatTimestamp(ts: Timestamp | Date | null | undefined): string {
  if (!ts) return 'Not yet';
  const date = ts instanceof Date ? ts : ts.toDate();
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(date);
}

export function getEscapeMessage(attempts: number): string {
  if (attempts <= 0) return '';
  if (attempts === 1) return 'No seems a bit shy 😈';
  if (attempts === 2) return 'Are you sure? 🥺';
  if (attempts === 3) return 'Think again!';
  const extraMessages = [
    'One more chance? ❤️',
    'Pretty please? 🥺',
    'Just click YES! ❤️',
    'Look how big YES is getting! 💕',
  ];
  return extraMessages[(attempts - 4) % extraMessages.length];
}

export function buildPublicProposalUrl(proposalId: string): string {
  return `${window.location.origin}/p/${proposalId}`;
}

export function buildCreatorProposalUrl(proposalId: string): string {
  return `${window.location.origin}/creator/${proposalId}`;
}

export function buildWhatsAppShareUrl(herName: string, publicUrl: string): string {
  const text = `Hey ${herName.trim() || 'there'}! I made a little surprise for you 💌 ${publicUrl}`;
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}

export function sanitizeProposalForm(form: ProposalFormValues): ProposalFormValues {
  const herName = form.herName.trim().slice(0, FIELD_LIMITS.herName);
  const myName = form.myName.trim().slice(0, FIELD_LIMITS.myName);
  const resolvedGreeting = resolveGreeting(
    form.greeting.trim() || 'Dear [HER_NAME],',
    herName
  ).slice(0, FIELD_LIMITS.greeting);
  const question = (form.question.trim() || 'Will you be mine? ❤️').slice(
    0,
    FIELD_LIMITS.question
  );
  const yesText = (form.yesText.trim() || 'YES ❤️').slice(0, FIELD_LIMITS.yesText);
  const noText = (form.noText.trim() || 'NO 🙈').slice(0, FIELD_LIMITS.noText);
  const successHeading = (form.successHeading.trim() || 'Yay! You made my day!').slice(
    0,
    FIELD_LIMITS.successHeading
  );
  const successMessage = (
    form.successMessage.trim() || 'You just made someone very happy! 🥰'
  ).slice(0, FIELD_LIMITS.successMessage);

  const videoId = extractYouTubeVideoId(form.songUrl || '');
  const songUrl = videoId ? `https://www.youtube.com/watch?v=${videoId}` : '';
  const creatorLetter = (form.creatorLetter || '').trim().slice(0, FIELD_LIMITS.creatorLetter);

  return {
    herName,
    myName,
    greeting: resolvedGreeting,
    question,
    yesText,
    noText,
    successHeading,
    successMessage,
    songUrl,
    creatorLetter,
  };
}
