# Security Specification — EL'S LITTLE WORLD

## 1. Data Invariants
1. Public visitors enter Visitor Mode automatically and may ONLY read (`get`) valid, known section documents inside `/portfolio/{sectionId}`.
2. Public visitors must NEVER create, update, delete, or list `/portfolio/{sectionId}` or access `/owner_private/{docId}` in any way.
3. Only an authenticated Google user whose token has `email == 'keeelisha@gmail.com'` AND `email_verified == true` may write to `/portfolio/{sectionId}` or read/write `/owner_private/{docId}`.
4. Every write MUST enforce `updatedBy == request.auth.uid`, `updatedAt == request.time`, strict allowed keys (`hasAll` / `hasOnly` and `affectedKeys().hasOnly(...)`), valid `sectionId` / `docId` format, and strict string/list size ceilings.
5. Unpublished owner writing drafts reside strictly in `/owner_private/drafts` and are never exposed in `/portfolio/writing`.

## 2. The "Dirty Dozen" Adversarial Payloads (Must Return PERMISSION_DENIED)
1. **Unauthenticated Create**: Anonymous visitor writes `/portfolio/books` -> `PERMISSION_DENIED`.
2. **Non-Owner Verified Account Update**: Signed-in user `other@gmail.com` (`email_verified: true`) updates `/portfolio/poster` -> `PERMISSION_DENIED`.
3. **Unverified Owner Email Spoof**: Signed-in user with `email: 'keeelisha@gmail.com'` and `email_verified: false` attempts write -> `PERMISSION_DENIED`.
4. **Shadow / Ghost Field Injection**: Owner writes `/portfolio/poster` with extra field `{ isAdmin: true }` -> `PERMISSION_DENIED`.
5. **Identity Spoofing (`updatedBy` Mismatch)**: Owner writes `/portfolio/books` with `updatedBy: 'someone-else-uid'` -> `PERMISSION_DENIED`.
6. **Client Timestamp Forgery**: Owner writes `/portfolio/writing` with a manual client timestamp instead of `request.time` -> `PERMISSION_DENIED`.
7. **Arbitrary Collection Write**: Owner or visitor writes `/admins/fake` or `/users/1` -> `PERMISSION_DENIED`.
8. **ID Poisoning / Unknown Section ID**: Owner writes `/portfolio/invalid_section_999` or oversized ID > 128 chars -> `PERMISSION_DENIED`.
9. **Visitor Reading Owner Private Drafts**: Unauthenticated or non-owner user attempts `get` on `/owner_private/drafts` -> `PERMISSION_DENIED`.
10. **Blanket Collection Listing**: Unauthenticated or non-owner user attempts `list` query on `/portfolio` -> `PERMISSION_DENIED`.
11. **Oversized String / Resource Exhaustion**: Owner writes `/portfolio/poster` with `posterImage.size() > 750000` -> `PERMISSION_DENIED`.
12. **Array Type Poisoning**: Owner writes `/portfolio/books` with `items: ["not-a-map"]` -> `PERMISSION_DENIED`.
