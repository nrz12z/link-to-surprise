import { Timestamp } from 'firebase/firestore';

export type ProposalStatus = 'pending' | 'accepted' | 'declined';

export interface ProposalFormValues {
  herName: string;
  myName: string;
  greeting: string;
  question: string;
  yesText: string;
  noText: string;
  successHeading: string;
  successMessage: string;
  songUrl: string;
  creatorLetter: string;
}

export interface ProposalDoc extends ProposalFormValues {
  proposalId: string;
  creatorUid: string;
  status: ProposalStatus;
  escapeAttempts: number;
  viewCount: number;
  hasLetter: boolean;
  letterOpened: boolean;
  createdAt: Timestamp | null;
  updatedAt: Timestamp | null;
  firstOpenedAt: Timestamp | null;
  respondedAt: Timestamp | null;
  letterSentAt: Timestamp | null;
  letterOpenedAt: Timestamp | null;
}

export interface LoveLetterDoc {
  proposalId: string;
  creatorUid: string;
  senderName: string;
  message: string;
  createdAt: Timestamp | null;
}

export interface ViewEventDoc {
  proposalId: string;
  creatorUid: string;
  deviceType: 'mobile' | 'tablet' | 'desktop';
  openedAt: Timestamp | null;
}

export const DEFAULT_PROPOSAL_FORM: ProposalFormValues = {
  herName: '',
  myName: '',
  greeting: 'Dear [HER_NAME],',
  question: 'Will you be mine? ❤️',
  yesText: 'YES ❤️',
  noText: 'NO 🙈',
  successHeading: 'Yay! You made my day!',
  successMessage: 'You just made someone very happy! 🥰',
  songUrl: '',
  creatorLetter: '',
};

export const FIELD_LIMITS = {
  herName: 60,
  myName: 60,
  greeting: 120,
  question: 200,
  yesText: 40,
  noText: 40,
  successHeading: 120,
  successMessage: 300,
  songUrl: 300,
  creatorLetter: 2000,
  letterMessage: 2000,
} as const;
