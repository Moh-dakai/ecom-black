# Task: Restrict Admin Button to Admin Users Only

## Information Gathered
- The admin button in `src/components/Header.tsx` is currently shown to all logged-in users (`{user && ...}`).
- The user has added `customers.is_admin boolean` to Supabase.
- `src/lib/AuthContext.tsx` provides user auth but not admin status.
- `src/lib/types.ts` defines Customer interface without is_admin field.

## Plan
- Update `src/lib/types.ts`: Add `is_admin: boolean` to Customer interface.
- Update `src/lib/AuthContext.tsx`: Fetch is_admin from customers table and add to context.
- Update `src/components/Header.tsx`: Change admin link condition to check `user && user.is_admin`.

## Dependent Files to Edit
- `src/lib/types.ts`
- `src/lib/AuthContext.tsx`
- `src/components/Header.tsx`

## Followup Steps
- Test the changes by logging in as admin and non-admin users.
- Ensure admin page is accessible only to admins.
