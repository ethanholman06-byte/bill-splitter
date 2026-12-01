# Bill Splitter

Split a restaurant bill and tip evenly, to the cent. Log in to save splits to your history.
Built with Next.js and Supabase for MIS325.

## Run it locally

1. `npm install`
2. Copy `.env.example` to `.env.local` and fill in the Supabase Project URL and publishable key
   (Supabase → Project Overview).
3. Run `supabase/schema.sql` in the Supabase SQL Editor (once).
4. `npm run dev` and open http://localhost:3000

## Pages

- `/` — split a bill; **Save split** when logged in
- `/login` — email + password log in or sign up (no email confirmation)
- `/history` — your saved splits, newest first

`classic/` holds the earlier plain HTML/CSS/JS versions from the 6-1 exercises.
