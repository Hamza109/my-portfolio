# Hamza Hamal Portfolio

Next.js, TypeScript and Tailwind CSS.

## Run

1. `npm install`
2. `npm run dev`
3. Open `http://localhost:3000`

## Update content

- Profile, employers, projects and case studies: `lib/portfolio-data.ts`
- Skills and navigation: `components/home/constants.ts`
- Case-study themes: `app/work/[slug]/case-study.module.css`
- Project screenshots: `public/work/`
- Resume download: `public/resume.pdf`

## Test

```bash
npm run build
npx next start -p 3118
node --test tests/portfolio.mjs
```
