# Portfolio — Next.js (App Router) + Tailwind

Generated from the Figma design *Portfolio – Tomasz Gajda (Community)*.
Desktop, mobile, the sticky navbar and the mobile menu are all implemented.

## Run it

```bash
npm install
npm run assets     # downloads every image from Figma into public/assets (see note below)
npm run dev        # http://localhost:3000
```

> **Assets:** Figma's asset links expire after ~7 days. If `npm run assets` reports
> FAIL/403, ask for fresh links (re-run the design-to-code request) and update the four
> `TOKEN_*` values at the top of `scripts/download-assets.sh`.
> Once downloaded, **commit `public/assets`** so Vercel can serve it.

## Edit your content

Everything editable lives in `src/lib/content.ts`: name, texts, links, services, skills,
projects, footer icons. The four footer icons are unlabeled in the design, so set their
`label`/`href` there.

## Contact form

The form posts to [Formspree](https://formspree.io) (free tier). Create a form, then set:

```
NEXT_PUBLIC_FORM_ENDPOINT=https://formspree.io/f/xxxxxxxx
```

locally in `.env.local` and on Vercel (Project → Settings → Environment Variables).

## Deploy on Vercel (free Hobby plan) from GitHub

```bash
git init && git add . && git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/<you>/<repo>.git
git push -u origin main
```

Then on vercel.com: **Add New → Project → Import** the repo → add the env var above → **Deploy**.
Vercel detects Next.js automatically; no extra settings needed. Every push to `main` redeploys.
