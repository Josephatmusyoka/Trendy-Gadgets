# Security Specification for Trendy Gadgets Nairobi

## Data Invariants
1. Products can only be created, updated, or deleted by users with the `admin` role.
2. Users can only read their own private data. Public profile data might be readable if needed, but here most user data is private.
3. Orders belong to a user and once created, the `userId` cannot be changed.
4. Only admins can see all orders and all users.

## The "Dirty Dozen" Payloads (Denial Tests)
1. **Unauthorized Product Create**: Anonymous user attempting to add a product to `/products`.
2. **Identity Spoofing**: Customer user attempting to update their own `role` to 'admin'.
3. **Price Manipulation**: Customer attempting to update the price of a product during an order (though product prices are read-only for customers anyway).
4. **Order Hijacking**: User A attempting to read User B's order.
5. **Ghost Field Injection**: Adding `isVerified: true` to a product create payload.
6. **Cross-User Write**: User A attempting to create an order with `userId: "UserB"`.
7. **Admin Lockout**: Customer attempting to delete the `admins` collection (if it existed as a physical collection, but here we use a role in `users`).
8. **PII Leak**: Anonymous user listing the `users` collection.
9. **Terminal State Bypass**: Customer attempting to set an order status directly to `completed`.
10. **Resource Poisoning**: Using a 2MB string as a product description.
11. **Email Spoofing**: Creating a user profile with an admin email but `email_verified: false`.
12. **Orphaned Order**: Creating an order for a `userId` that does not exist in the `users` collection.

## Test Runner (Logic Overview)
The `firestore.rules` will be tested using these vectors to ensure `PERMISSION_DENIED` for all unauthorized actions.
