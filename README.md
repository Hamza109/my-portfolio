# HamzaOS Portfolio

The portfolio of **Hamza Hamal** (Full Stack & React Native Developer), built as a desktop operating system: boot sequence, menu bar with live clock, desktop icons, a dock, draggable windows (About / Projects / Experience / Skills / Terminal / Contact), and a working terminal (`whoami`, `projects`, `hire`, …). On phones the windows become stacked panels with the dock as a bottom tab bar.

Content comes from Hamza's resume and lives in one place: `lib/data.ts` — edit that file to update projects, experience, skills or contact details.

## Stack

- Next.js 15 (App Router) + React 19 + TypeScript
- Tailwind CSS 4 (via `@tailwindcss/postcss`) + custom OS chrome in `app/globals.css`
- No backend, no env vars, no API keys — the page prerenders to static HTML

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
```

Production check:

```bash
npm run build
npm start
```

## Deploy to Vercel

No custom domain required — you'll get a `*.vercel.app` URL.

**Option A — Vercel CLI (fastest)**

```bash
npm i -g vercel
cd hamzaos-portfolio
vercel           # first run: log in, accept defaults (Next.js preset)
vercel --prod    # production deploy
```

**Option B — GitHub import**

1. Push this folder to a GitHub repo.
2. Go to [vercel.com/new](https://vercel.com/new), import the repo.
3. Framework preset: **Next.js** (auto-detected). No build settings or env vars to change.
4. Deploy. Every push to `main` redeploys automatically.

**Option C — replace the existing portfolio**

To serve this at the current `hamza-hamal.vercel.app` instead of the old site, deploy this project to that same Vercel project (CLI: `vercel link` and pick the existing project, then `vercel --prod`), or in the Vercel dashboard move the domain to the new project under Project → Settings → Domains.

## Structure

```
app/
  layout.tsx      metadata + root layout
  page.tsx        renders <HamzaOS />
  globals.css     Tailwind + OS window/dock/menu-bar styles, mobile stacking
components/
  HamzaOS.tsx     boot screen, menu bar, desktop icons, dock, window manager, app contents
  Window.tsx      draggable window chrome (close/minimize/maximize)
  Terminal.tsx    working terminal with command history
lib/
  data.ts         all portfolio content (profile, projects, experience, skills)
```
