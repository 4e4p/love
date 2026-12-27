# OUR LITTLE WORLD

A cinematic couples-site preview built with **Vite, Three.js, CSS, JavaScript modules, and Supabase Auth**.

## Stack
- Three.js heart constellation in the opening hero scene.
- Separate `src/styles.css`, `src/main.js`, `src/scene.js`, and `src/lib/supabase.js`.
- Vite development server and production build.
- Supabase Auth with username/password UI. Usernames are internally mapped to a reserved synthetic email because Supabase password auth accepts email or phone identifiers.

## Run locally
1. Install Node.js 20.19+.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Add your Supabase project URL and **publishable** key.
5. Run `npm run dev`. Build with `npm run build`.

## Supabase setup
Use a dedicated Supabase project for OUR LITTLE WORLD. For the username-only synthetic-email approach, disable email confirmation because users cannot receive confirmation messages. Apply `supabase/schema.sql` to that dedicated project. Never expose a service-role or secret key in frontend code. Password recovery requires a separate verified recovery flow because no email or phone is collected.

## Still to build
Payment checkout and verified entitlements, the full personalization editor, media uploads, and partner invitations. No payment unlock is simulated.
