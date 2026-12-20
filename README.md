# Our Little World

Starter foundation for the couple-website platform.

## Included
- Public feature-led landing page in white and deep red.
- Username + password account UI; no email input.
- One-time purchase model shown as coming soon.
- Personalization stays locked until a verified payment is added.
- Supabase schema with per-user profile/site records and RLS.

## Setup
1. Use a dedicated Supabase project; don't run this SQL in a project containing unrelated production data without reviewing it.
2. Run `supabase/schema.sql` in the Supabase SQL Editor.
3. Disable email confirmation in Supabase Auth settings (the frontend maps usernames to an internal synthetic address; users never see or enter it).
4. Replace `YOUR_SUPABASE_URL` and `YOUR_SUPABASE_PUBLISHABLE_KEY` in `index.html`. Never put a service-role/secret key in browser code.
5. Deploy the repo as a static site and test signup/login.

## Not implemented yet
Payment provider/webhook, personalization editor, photo/audio storage, partner invite, custom per-couple public pages, and password recovery. Because signup collects no email, a safe recovery/support flow must be designed before public launch.

The client cannot mark an account paid. Later, only a trusted server-side payment webhook or Edge Function should set `is_paid=true` after verifying payment.
