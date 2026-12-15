# Chutki's Magical ONEderland 🎂

A gentle, mobile-first first-birthday keepsake website for **Shivakshi**
(nickname **Chutki**), with love from **Roshini & Manish** — celebrating
**15 December 2026**.

Eleven connected storybook scenes, two distinct rope experiences, an
interactive cake, a 12-photo memory gallery, bilingual English/Telugu
greetings, and a printable family keepsake. No backend, no accounts, no
tracking, no paid services, no API keys.

## Quick start (Windows / macOS / Linux)

```bash
npm install
npm run dev        # local development server
npm run typecheck  # TypeScript check
npm run build      # production build into dist/
npm run preview    # serve the production build locally
```

Then open the printed URL (usually http://localhost:5173).

## Add the family's photos

1. Copy the 12 photos into `public/photos/` as `chutki-01.jpg` … `chutki-12.jpg`.
2. Copy family portraits into `public/family/` (see `public/family/README.txt`
   for exact filenames and the composite policy).
3. Strip location metadata before deployment (see `public/photos/README.txt`).
4. Missing photos are fine — graceful placeholders appear automatically.

## Personalization

Everything lives in **`src/config/site.config.ts`**: names, dates, captions,
greetings (English + Telugu drafts), tribute wording, photo paths, keepsake
settings and limits. Edit that one file; nothing else needs changing.

Telugu text is included exactly as supplied — confirm spelling with the family
before publishing. Greeting/tribute wording is clearly labelled as editable
drafts for family approval, never as attributed quotations.

## Deploy (static — works on Vercel)

1. `npm run build`
2. Deploy the `dist/` folder (Vercel: framework “Vite”, build `npm run build`,
   output `dist`).
3. **Privacy first:** this site holds identifiable child photos. Use
   parent-approved, access-controlled hosting (Vercel Deployment Protection,
   password-protected staging, or a private share). An unlisted URL or a
   client-side PIN is **not** real privacy. Keep photos out of public
   repositories.

## Accessibility & kindness

- Sound is **off by default** and plays only after an explicit tap; all chimes
  are quiet, original Web Audio syntheses.
- Calm mode + `prefers-reduced-motion` support; pause control; animations stop
  when the tab is hidden.
- Large touch targets (56px+, primary 72px), keyboard navigation, visible
  focus, screen-reader-friendly dialogs.
- Designed for parent-supervised, brief, joyful use.

## Scripts

| Command             | What it does                          |
| --------------------- | ------------------------------------- |
| `npm run dev`       | Start Vite dev server                 |
| `npm run typecheck` | `tsc --noEmit` (TypeScript)           |
| `npm run build`     | Typecheck + production build          |
| `npm run preview`   | Serve `dist/` locally                 |

## Project structure

See `CHUTKI_VSCODE_AGENT.txt` (the full implementation handoff) for the
complete file-by-file guide, asset manifest, privacy checklist and acceptance
checklist.
