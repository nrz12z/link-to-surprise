/**
 * Dirty Dozen Security Test Matrix for HeartNote Firestore Rules.
 * Intended for verification against Firestore Rules Emulator.
 */
export interface DirtyDozenCase {
  id: number;
  name: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  path: string;
  expected: 'PERMISSION_DENIED';
  payload?: Record<string, unknown>;
}

export const dirtyDozenCases: DirtyDozenCase[] = [
  {
    id: 1,
    name: 'Shadow Field Injection on Proposal Create',
    operation: 'create',
    path: '/proposals/prop1234',
    expected: 'PERMISSION_DENIED',
    payload: { proposalId: 'prop1234', creatorUid: 'userA', isAdmin: true },
  },
  {
    id: 2,
    name: 'Identity Spoofing on Proposal Create',
    operation: 'create',
    path: '/proposals/prop1235',
    expected: 'PERMISSION_DENIED',
    payload: { proposalId: 'prop1235', creatorUid: 'userB' },
  },
  {
    id: 3,
    name: 'Unverified Email Bypass',
    operation: 'create',
    path: '/proposals/prop1236',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 4,
    name: 'Global Proposal Scraping (list)',
    operation: 'list',
    path: '/proposals',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 5,
    name: 'PII Leak on Another User Profile',
    operation: 'get',
    path: '/users/userB',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 6,
    name: 'Unauthorized Letter Read by Non-Creator',
    operation: 'get',
    path: '/proposals/prop1234/letters/reply',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 7,
    name: 'Terminal State Reversal',
    operation: 'update',
    path: '/proposals/prop1234',
    expected: 'PERMISSION_DENIED',
    payload: { status: 'pending' },
  },
  {
    id: 8,
    name: 'Spoofed hasLetter Without Atomic Letter Doc',
    operation: 'update',
    path: '/proposals/prop1234',
    expected: 'PERMISSION_DENIED',
    payload: { hasLetter: true },
  },
  {
    id: 9,
    name: 'Letter Creation Before Proposal Accepted',
    operation: 'create',
    path: '/proposals/propPending/letters/reply',
    expected: 'PERMISSION_DENIED',
    payload: { proposalId: 'propPending', message: 'Hi' },
  },
  {
    id: 10,
    name: 'Forged Backdated Timestamp',
    operation: 'update',
    path: '/proposals/prop1234',
    expected: 'PERMISSION_DENIED',
    payload: { updatedAt: '2020-01-01T00:00:00Z' },
  },
  {
    id: 11,
    name: 'ID Poisoning with Invalid Characters',
    operation: 'create',
    path: '/proposals/bad$id!@#',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 12,
    name: 'Creator UID Tampering in Love Letter Subcollection',
    operation: 'create',
    path: '/proposals/prop1234/letters/reply',
    expected: 'PERMISSION_DENIED',
    payload: { proposalId: 'prop1234', creatorUid: 'attackerUid', message: 'Hi' },
  },
];
