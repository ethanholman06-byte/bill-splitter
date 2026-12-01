# Bill Splitter — Plan

## Goal
Friends at a restaurant enter the bill total, a tip percent, and the number of people,
and instantly see what each person pays. Used on phones at the table.

## Tech spec
- Plain HTML, CSS, and JavaScript in a single `index.html`. No build step, no server.
- Runs locally: open the file in a browser.

## UX (step by step)
1. Type the bill total (decimal keypad on phones).
2. Pick a tip: quick buttons 15 / 18 / 20 / 25 %, or type a custom percent.
3. Set the number of people with big − / + buttons (or type it).
4. Results update as you type: tip amount, total with tip, and **per person** (largest number on the page).

## Design
- Mobile first, single column, max width ~480px centered on desktop.
- Big tap targets (≥ 48px), large numbers, high contrast.
- Supports light and dark themes: follows the device by default, with a Dark mode toggle
  in the header that remembers the choice (localStorage).
- Footer: "Made for MIS325, Washington State University."

## Edge cases
- Empty or zero total → show $0.00, no errors.
- Negative or non-numeric input → ignored / treated as 0.
- People < 1 → clamp to 1. Max 50.
- Uneven cents (e.g. $100 / 3) → round each share **up** to the cent and show a note
  "Some people pay 1¢ more" with the exact breakdown so the total is covered exactly.
- Custom tip outside 0–100% → clamp.

## Tech spec (from 6-2-2)
- Rebuilt with Next.js (App Router) — the HTML versions live in `classic/`.
- Supabase: email + password login (no email confirmation) and a `splits` table
  (`supabase/schema.sql`) with Row Level Security so each user sees only their own splits.
- Keys live in `.env.local` locally and in Vercel's Environment Variables — never in GitHub.

## Tasks
- [x] Loop 1: split total + tip equally (this plan)
- [x] Login page, History page, Save button (Supabase)
- [ ] Deploy on Vercel and add environment variables
- [ ] Loop 2: split by what each person ordered
- [ ] Loop 3: several payers — show who pays whom
