# PENPE Marketplace Security Specification (Phase 0 TDD)

## 1. Data Invariants
1. **Identity & Email Verification**: Every write (`create`, `update`, `delete`) requires an authenticated user with `request.auth.token.email_verified == true`.
2. **PII Isolation**: Private contact info (`email`, `phone`, `zipCode`) lives exclusively in `/users/{userId}/private/info` and can ONLY be read or written by `request.auth.uid == userId`. Public profiles (`/users/{userId}`) and listings (`/listings/{listingId}`) never contain PII.
3. **Owner Integrity & Immutability**:
   - A listing can only be created with `sellerId == request.auth.uid`, `status == 'active'`, `viewsCount == 0`, and server timestamps `createdAt == request.time`, `updatedAt == request.time`.
   - Only the listing owner (`sellerId == request.auth.uid`) can update or delete their listing, and `sellerId` and `createdAt` remain immutable.
   - Once a listing reaches terminal state (`status == 'sold'`), non-reactivation edits are blocked unless explicitly transitioning status or deleting; specifically, status updates are strictly action-scoped.
4. **Messaging Privacy**: Direct buyer-seller messages (`/messages/{messageId}`) can ONLY be read (`get`, `list`) by the `buyerId` or `sellerId` of that message. No blanket `list` is allowed. Only `senderId == request.auth.uid` can create a message, and they must be either `buyerId` or `sellerId`.
5. **User Favorites Isolation**: `/users/{userId}/favorites/{listingId}` is strictly owned and readable/writable only by `userId == request.auth.uid`.
6. **Forum Integrity**: `/forumPosts/{postId}` can only be created by the authenticated `authorId == request.auth.uid` with `status == 'published'` and bounded fields.
7. **Path & Size Guards**: Every document ID matches `^[a-zA-Z0-9_\\-]+$` (`<= 128` chars), every string enforces explicit `size()` bounds, and every array (`images <= 10`, `attributes <= 15`) enforces bounded length and first-element validation.

## 2. The "Dirty Dozen" Adversarial Payloads (Must All Return PERMISSION_DENIED)
1. **Unverified Email Write**: Authenticated user with `email_verified: false` attempts to create a listing.
2. **Seller Impersonation**: User `uidA` creates a listing with `sellerId: "uidB"`.
3. **Shadow / Ghost Field Injection**: User `uidA` creates a listing or profile with an undeclared field `{ isVerifiedAdmin: true }`.
4. **Client Timestamp Forgery**: User `uidA` creates a listing with `createdAt: "2020-01-01T00:00:00Z"` instead of `request.time`.
5. **ID Poisoning**: User `uidA` attempts `setDoc` on `/listings/${'a'.repeat(500)}` or `/listings/bad..id`.
6. **PII Snooping (`get`)**: User `uidB` attempts `getDoc` on `/users/uidA/private/info`.
7. **Blanket Message Scraping (`list`)**: User `uidC` runs an unscoped `getDocs(collection(db, 'messages'))` without `where('buyerId' | 'sellerId', '==', 'uidC')`.
8. **Message Sender Spoofing**: User `uidC` attempts to send a message between `uidA` and `uidB` (`senderId: "uidC"`, `buyerId: "uidA"`, `sellerId: "uidB"`).
9. **Unauthorized Listing Hijack (`update`)**: User `uidB` attempts to mark `uidA`'s listing as `'sold'`.
10. **Immutable Owner Swap (`update`)**: User `uidA` attempts to update `sellerId` on their own listing to `"uidB"`.
11. **Unbounded Array / Payload DoS**: User `uidA` attempts to create a listing with 25 images or a 20,000-character description.
12. **Cross-User Favorite Tampering**: User `uidB` attempts to add or delete a favorite under `/users/uidA/favorites/item1`.
