# NeoPrepMate — product website

Marketing site for **NeoPrepMate by NeoTechMate** (NEET preparation). Static Next.js 15 (App Router, Tailwind v4, framer-motion, Lenis). `npm run build` exports to `./out`; `render.yaml` deploys it as a Render Static Site.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static export to ./out
```

All copy and links live in `lib/site.ts`. Brand fonts (Baloo Thambi 2, Noto Sans, Noto Sans Mono) are bundled in `app/fonts`.

## Where the content comes from

Every feature claim is taken from the product itself (`neoprepmate_web` and the backend defaults): video lessons and material for every chapter (videos, notes, PDFs, slides, flashcards), Today's 20, Reels, Oops/Blur zones, spaced flashcards, the NEET CBT-style player, mock results and insights, doubts (instant worked answer, then an expert), the weekly plan board, "Made for you" personalised notes and tests (Pro), centre codes, the Sunday parent summary, the 7-day refund and the business details.

- **Plans are Free, Plus and Pro** (updated 2026-12-02, matching the app's Plans screen). Pro is the recommended plan. Mentor plans are not shown to students, so the site doesn't mention them.
- **Prices are not on this site.** They are set in the console, so every price link goes to the live page `https://prep.neotechmate.in/pricing`.
- **Free-plan numbers** (first 2 chapters of each subject, 1 own test a week, 1 full mock a month) are the server defaults. Daily practice and revision are open to every plan. If the console changes them, update `free` in `lib/site.ts`.
- **App screens** on the site are illustrations drawn in the app's own style; numbers on them are examples (each section says so).
- **Sample questions** in "Go on. Answer one." were written for the site (`demoQuestions` in `lib/site.ts`).

## Please confirm before going live

- **Links** — sign-up/log-in/pricing point to `https://prep.neotechmate.in`. Confirm the app is live there.
- **PAT360 mention** in the schools section — confirm you want the institute platform named there.
- **Domain** — hosted on Render (`https://neoprepmate.onrender.com`, or the address Render assigns). Set `site.url` in `lib/site.ts` to the final address.
