# Baffy's Computer Solutions

A responsive React, TypeScript and Vite website for Baffy's Computer Solutions. The first release is intentionally frontend-only and static-first so the site can deploy to Vercel without requiring a database, API or authentication service.

## Run locally

```sh
npm install
npm run dev
```

Create a production build with `npm run build` and preview it locally with `npm run preview`.

## Project structure

- `src/App.tsx` defines the page routes and page metadata.
- `src/components/` contains the shared navigation, layout and page-intro components.
- `src/pages/` contains route-level page compositions.
- `src/content.ts` is the single source for the service pillars, industries and delivery process.
- `src/styles.css` defines the brand tokens, responsive layout and reusable visual styles.
- `tailwind.config.ts` provides the shared Tailwind brand palette and class-based dark mode; both themes use the same site-wide design tokens.
- `public/` holds the supplied brand and media assets plus the sitemap and crawler rules.
- `vercel.json` configures the Vite build, SPA routes, legacy URL redirects and basic security headers.
- `docs/SECURITY.md` records the frontend security controls and the OWASP-related work that requires a backend or operational setup.
- `docs/DAILY_REPORT.md` records completed work, validation logs and next steps; append a dated update as work continues.

## Content and trust

The site avoids unverified statistics, testimonials, project claims, public prices, biographies and contact details. The projects and Insights pages explain why those sections are not populated yet rather than presenting invented examples. Draft Privacy and Terms pages are clearly marked for review before production.

The contact form is a frontend preview. It validates required browser fields but does not transmit or store information. Connect it to an approved server-side email service before accepting real enquiries. Do not put email credentials, database keys or other secrets in frontend code or `VITE_` variables. See [docs/SECURITY.md](./docs/SECURITY.md) for what the frontend addresses and what still requires backend and deployment controls.

## Future backend

No Render API, Supabase database/storage, Firebase Firestore or authentication has been added. Those should be introduced only after the actual requirements and ownership rules are agreed. Keep any future API separately deployable, and define validation, access controls, retention and privacy requirements before storing enquiry data or enabling accounts.

## Deployment

Import the GitHub repository into Vercel and use the repository root as the project root. The Vercel configuration builds with `npm run build` and serves `dist/`. Pull requests can use Vercel preview deployments; production should be promoted only after content, contact routes, privacy terms and mobile/accessibility checks are approved.

The canonical URL and sitemap currently use `https://baffy.vercel.app`. Update both if the approved production domain changes.
