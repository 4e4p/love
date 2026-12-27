# Our Little World

A couples-website platform: a cinematic public preview first, then username/password accounts and a one-time unlock before personalization.

## Current experience

- White + deep-red visual identity with editorial typography.
- Animated opening collage and hand-drawn thread detail.
- Six-scene preview carousel with manual controls, auto-advance, and pause-when-offscreen behavior.
- Editorial feature list for photo memories, audio, letters, timeline, surprises, and personal styling.
- Scroll-driven memory finale, responsive layouts, and reduced-motion support.
- Username + password account UI; no email input.
- One-time purchase model shown as coming soon. Personalization stays locked until payment is genuinely verified.

## Setup

1. Use a dedicated Supabase project. Do not run this SQL in a project containing unrelated production data.
2. Review `supabase/schema.sql` before applying it. It is an initial schema, not production-ready payment/entitlement security.
3. Disable email confirmation in Supabase Auth settings (the frontend maps usernames to an internal synthetic address; users never see or enter it).
4. Replace `YOUR_SUPABASE_URL` and `YOUR_SUPABASE_PUBLISHABLE_KEY` in `index.html`. Never put a service-role/secret key in browser code.
5. Deploy as a static site and test signup/login only after Supabase is configured.

## Not production-ready yet

Payment provider/webhook, personalization editor, photo/audio storage, partner invite, custom per-couple public pages, and password recovery are not implemented. No payment is processed and no account is unlocked by the current frontend.

Before launch, redesign the entitlement data model and RLS. The current `couple_sites` update policy is intentionally limited to unpaid rows and will also prevent owners from editing a site after it becomes paid. Do not loosen that policy by letting clients update `is_paid`; paid status must be changed only by a trusted server-side payment webhook or Edge Function after verifying payment.

Because signup collects no email, a safe account-recovery/support flow must also be designed before public launch.
