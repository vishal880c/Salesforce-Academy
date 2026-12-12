# Security Specification & Payload-First TDD (`security_spec.md`)

## 1. Data Invariants
1. **Identity Integrity**: A user document `/users/{userId}` can only be created when `userId == request.auth.uid`, `incoming().uid == userId`, and `incoming().role == 'student'` (unless `isBootstrappedSuperAdmin()`). Users cannot elevate their own `role` or `status`.
2. **PII Isolation**: User email addresses are stored exclusively in `/users/{userId}/private/info`, accessible only to `userId == request.auth.uid` or `isAdmin()`.
3. **Master Gate on Subcollections**: `/courses/{courseId}/modules/{moduleId}` requires the parent `/courses/{courseId}` document to exist via `exists(...)`.
4. **Submission Lifecycle & Tiered RBAC**: Students may create `/submissions/{submissionId}` only with `status == 'submitted'` and `userId == request.auth.uid`. Students may edit `codeOrNotes` only while `status in ['submitted', 'needs_revision']` and cannot alter `grade`, `feedback`, or `reviewedBy`. Only Instructors or Super Admins may review, grade, or approve submissions.
5. **Admin-Only Governance**: Only verified Super Admins (`vishal3rr@gmail.com` or `/admins/{uid}` marker) may modify `/admins/{userId}`, `/certConfigs/{certId}`, or user roles/statuses.
6. **Temporal Integrity & Immutability**: All `createdAt` and `updatedAt` fields must equal `request.time` on creation/update, and `createdAt`, `uid`, and `userId` remain immutable after creation.

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Self-Role Escalation (Create)**: Student sends `{ uid: auth.uid, role: 'super_admin', ... }` to `/users/{auth.uid}`. -> `PERMISSION_DENIED`.
2. **Self-Role Escalation (Update)**: Student updates `/users/{auth.uid}` with `{ role: 'instructor' }`. -> `PERMISSION_DENIED`.
3. **Shadow Field Injection**: User sends `{ ...validPayload, isVerifiedAdmin: true }` to `/submissions/{id}`. -> `PERMISSION_DENIED` (`hasOnly` rejects ghost key).
4. **Email Spoofing Attack**: Unverified account (`email_verified: false`) with spoofed email attempts admin write. -> `PERMISSION_DENIED`.
5. **PII Leakage**: Authenticated student attempts `get` on `/users/otherUid/private/info`. -> `PERMISSION_DENIED`.
6. **Orphaned Module Write**: Instructor attempts to create `/courses/nonExistent/modules/mod1`. -> `PERMISSION_DENIED` (Master Gate `exists` check fails).
7. **Grade Tampering by Student**: Student updates their own `/submissions/{id}` with `{ grade: 100, status: 'approved' }`. -> `PERMISSION_DENIED`.
8. **ID Poisoning**: User attempts write to `/codeSnippets/{2KB_junk_id}`. -> `PERMISSION_DENIED` (`isValidId` fails).
9. **Denial-of-Wallet Array Overflow**: User sends `completedLessonIds` with 500 strings to `/users/{uid}`. -> `PERMISSION_DENIED` (array `.size() <= 200` fails).
10. **Blanket List Scraping**: Student attempts `list` on `/quizAttempts` without filtering `where('userId', '==', auth.uid)`. -> `PERMISSION_DENIED` (`allow list` enforces `resource.data.userId == request.auth.uid`).
11. **Timestamp Backdating**: User sends `createdAt: "2020-01-01"` on create. -> `PERMISSION_DENIED` (`createdAt == request.time` fails).
12. **Cross-User Snippet Hijack**: Student A updates or deletes Student B's `/codeSnippets/{id}`. -> `PERMISSION_DENIED`.
