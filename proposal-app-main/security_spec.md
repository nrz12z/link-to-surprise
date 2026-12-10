# Security Specification — HeartNote

## 1. Data Invariants
1. **User PII Isolation**: `/users/{userId}` contains `email` and profile details and is strictly readable and writable only by the authenticated owner (`request.auth.uid == userId` with verified email).
2. **Proposal Ownership & Non-Enumerability**: `/proposals/{proposalId}` can be fetched individually (`get`) by anyone with the unique link ID, but global `list` queries are strictly restricted to `resource.data.creatorUid == request.auth.uid`.
3. **Immutable Creator & Terminal Answer Locking**: `creatorUid`, `proposalId`, and `createdAt` can never be mutated. Once `status` transitions from `pending` to `accepted` or `declined`, no subsequent update can alter `status` or `respondedAt`.
4. **Private Love Letters**: `/proposals/{proposalId}/letters/{letterId}` stores private recipient replies. Only the proposal creator (`creatorUid == request.auth.uid`) may read or list letters. Unauthenticated recipients may create `'reply'` only when the parent proposal has `status == 'accepted'` and `creatorUid` matches the parent proposal.
5. **Atomic Letter Flag**: Setting `hasLetter: true` on `/proposals/{proposalId}` requires `existsAfter(.../letters/reply)` in the same batch write so `hasLetter` cannot be spoofed without a real letter document.
6. **Temporal Integrity**: All `createdAt`, `updatedAt`, `respondedAt`, `letterSentAt`, `letterOpenedAt`, and `openedAt` timestamps are strictly enforced to equal `request.time`.

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Shadow Field Injection on Proposal Create**: Adding `isAdmin: true` or `extraField: "x"` to `/proposals/{id}`.
2. **Identity Spoofing on Proposal Create**: Creating a proposal with `creatorUid` set to another user's UID.
3. **Unverified Email Bypass**: Attempting to create a proposal or read a private letter when `email_verified` is `false`.
4. **Global Proposal Scraping (`list`)**: Running a collection query on `/proposals` without filtering by `creatorUid == request.auth.uid`.
5. **PII Leak on `/users/{otherUid}`**: Attempting to `get` or `list` another user's profile document.
6. **Unauthorized Letter Read**: Recipient or non-creator attempting to `get` or `list` `/proposals/{id}/letters`.
7. **State Reversal After Terminal Outcome**: Attempting to update `status` from `'accepted'` back to `'pending'` or `'declined'`.
8. **Spoofed Letter Flag Without Document**: Updating `hasLetter: true` on `/proposals/{id}` outside a batch that creates `letters/reply`.
9. **Letter Injection Before Acceptance**: Creating `/proposals/{id}/letters/reply` when the parent proposal's `status` is still `'pending'` or `'declined'`.
10. **Forged Timestamp**: Setting `createdAt` or `respondedAt` to a backdated client timestamp instead of `request.time`.
11. **ID Poisoning / Resource Exhaustion**: Using an oversized (>128 chars) or invalid-character document ID, or injecting a >2000 char letter message.
12. **Creator UID Tampering in Subcollection**: Creating a letter or view event with a `creatorUid` that does not match the parent proposal's `creatorUid`.
