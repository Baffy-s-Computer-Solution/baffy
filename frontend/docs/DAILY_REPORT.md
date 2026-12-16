# Daily progress report

**Date:** 2026-12-16

**Project:** Baffy's Computer Solutions website redevelopment
**Latest GitHub source commit:** `80e9391` - `Add HR and workforce systems catalogue` (pushed to `main`)
**Vercel production status:** Existing deployment `ETiNNmAtFzK96DgppVrXhx45a6MA` is Ready on commit `af88bf2`. The newer service-page and HR-catalogue commits are not live yet; production still serves the earlier asset bundle.

## Completed today

- Replaced the legacy static-site entry point with a responsive React, TypeScript and Vite frontend.
- Added the home, about, solutions, systems and software, training and consultancy, cybersecurity, IT support, industries, projects, insights, contact, privacy, terms and not-found pages.
- Added a shared Tailwind brand palette and class-based light/dark theme. The theme follows the device preference initially, can be changed from the navigation and remembers the selection in browser storage.
- Increased normal copy to 16px and supporting text to at least 13px; paragraphs are now 18px for readability in both themes.
- Added ten project listings from the supplied portfolio and accessible public repository descriptions. Public versus private/development status is called out; unverified client metrics and testimonials were not invented.
- Added the confirmed contact details: `baffy.bcs@gmail.com` and `+266 6321 0786`, with email, telephone and WhatsApp links.
- Preserved the existing Google Search Console verification token; corrected the canonical domain, page titles/descriptions, sitemap, robots rules and organization structured data. Removed the old unverified address/business claims and did not add analytics tracking.
- Added Vercel SPA routing, legacy page redirects, security headers, a GitHub Actions build workflow and security/deployment notes.
- Organized the frontend app and documentation under `frontend/`, leaving the repository root ready for a separate future backend. Updated CI to install, typecheck and build from `frontend/`.
- Updated the SPA fallback to target `/` because `cleanUrls` is enabled; Vercel's Vite guidance requires the extensionless path in this configuration.
- Committed and pushed the frontend to the original GitHub repository's `main` branch. The supplied blueprint file remains local and was not committed.
- Expanded Training & Consultancy and Cybersecurity with practical programme topics, a consultant-profile embed, authorised assessment scope, deliverables, safety boundaries and updated metadata.
- Added `/solutions/hr-workforce-management` with all 67 catalogue options and indicative Lesotho Loti starting estimates, plus audience examples, custom features, modular delivery, implementation stages, governance considerations and pricing exclusions.
- Published the supplied catalogue PDF at `frontend/public/documents/Custom_HR_and_Workforce_Management_Systems_Catalogue.pdf`, linked it from the new page, added sitemap metadata and links from Solutions and the site footer. The original PDF is linked unchanged; current website enquiry links use the BCS company contacts.
- Pushed commits `9031e56` (service pages) and `80e9391` (HR catalogue and PDF) to the organisation repository's `main` branch.

## Verification log

| Check | Result |
|---|---|
| `npm run build` | Passed after paragraph-size change; rerun from `frontend/` after source relocation |
| `npm audit` | Passed: 0 known vulnerabilities |
| Dependency advisory scan | Initial scan found 4 React Router advisories; upgraded `react-router-dom` from 6.30.6 to 7.18.7; final scan reported no known issues for the scanned direct dependencies |
| Browser route check | Passed: all 13 site routes and the 404 route rendered a page title and heading |
| Project filters | Passed: security filter displayed only its 3 matching project cards |
| Contact form preview | Passed: required fields validated and the form explicitly confirmed that details were not sent or saved |
| Theme and navigation | Passed: dark/light toggle worked, persisted across routes, and mobile navigation opened accessibly |
| `git diff --check` and deployment JSON | Passed before publishing |
| Vercel Production deployment | Ready for commit `af88bf2` after manually creating the deployment in the Vercel dashboard |
| Public deep links | `/projects` and `/contact` render the React app when opened directly |
| Paragraph readability | Browser computed style on `/projects` confirms 18px paragraph text |
| Latest `npm run build` | Passed after the service-page and HR-catalogue changes |
| HR catalogue browser check | Passed: 67 systems in 10 categories, 18px system text and no horizontal overflow at 390px |
| Catalogue PDF | Local response returned HTTP 200, `application/pdf`, 306606 bytes |
| Dark/light theme | Passed: catalogue background and theme tokens updated when toggled |
| Latest production check | Not deployed: production still serves `index-BjR8DiYE.js` and `index-D-xbZ7R3.css`; the PDF URL currently falls back to the SPA HTML |

## Current limitations and follow-up

1. The contact form is a frontend preview and intentionally does not transmit or store enquiries. Configure a reviewed server-side handler before accepting form submissions.
2. No Render backend, Supabase database/storage, Firebase Auth or Firestore is connected. Define specific data, access, retention and privacy requirements before adding them.
3. Confirm final company copy, project links/statuses, service availability, legal text and production domain. Some portfolio repositories were not accessible through the available GitHub connection; their private contents were not assumed.
4. Vercel project `baffy` now uses `frontend` as its Root Directory, and the organization repository is displayed as connected. A push did not automatically create a deployment; the latest commit was deployed manually. Verify automatic Git deployment triggers on a future push. Do not treat GitHub CI success as deployment confirmation.
5. Continue a production accessibility, contrast, keyboard and small-screen review before launch.
6. Deploy commit `80e9391` to Vercel Production and verify the HR catalogue route, PDF download, training page and cybersecurity page on the live site.

## Security note

The frontend includes browser-side safeguards and deployment headers, but it does not claim complete OWASP Top 10 compliance. Authentication, authorization, server-side validation, abuse protection, data storage, audit logging, monitoring and recovery controls remain out of scope until the backend is designed. See [SECURITY.md](./SECURITY.md).

## Logs summary

- Dependency install completed and generated a lockfile; no credentials were added.
- The first advisory scan identified the installed React Router 6 release. The patched React Router 7 release built successfully; npm audit and the follow-up advisory scan were clean.
- Local Vite preview returned HTTP 200. Browser navigation, project filtering, contact-form non-submission and theme persistence were exercised.
- Verified the public production homepage on `https://baffy.vercel.app/`; direct navigation to `/projects` returned Vercel `404: NOT_FOUND`, so deep-link routing needs production verification after the rewrite fix.
- The previous report's Vercel root-directory/deployment details were superseded by the successful manual production deploy of `9375c80`; the next deploy must also update the Vercel Root Directory to `frontend`.
- Moved the app source (`src/`), static media (`public/`), build configuration, package manifests and app documentation into `frontend/`; retained repository CI and a root README/ignore file for future backend work. The supplied blueprint stays local and is excluded from commits.
- Increased page paragraph text to 18px and confirmed `npm run build` succeeds from `frontend/` after the move.
- Updated GitHub Actions to use the frontend lockfile and run install, typecheck and build in `frontend/`.
- Set the Vercel Root Directory to `frontend`; after the push did not auto-deploy, manually created Production deployment `ETiNNmAtFzK96DgppVrXhx45a6MA` from commit `af88bf2`. Vercel showed it as Ready.
- Opened production `/projects` and `/contact` directly in the browser. Both loaded the SPA instead of returning Vercel 404; the projects page paragraph computed font size was `18px`.
- Local build passed after the service-page and catalogue work. Browser checks verified the embedded public profile, the full HR catalogue list and PDF response. Production still serves the previous bundle; the current deployment has not been started because the browser deployment client is unavailable.
