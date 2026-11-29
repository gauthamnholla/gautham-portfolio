# Gautham N Holla — Portfolio (local draft)

"Build Log" concept: an ink-black canvas, one acid-lime accent, Bricolage Grotesque for display type,
Instrument Serif italics for emphasis and JetBrains Mono for the "machine voice".

Stack: React 19 + TypeScript + Vite, GSAP ScrollTrigger (pinned horizontal project rail, scrubbed reveals),
Lenis smooth scrolling and self-hosted fonts. No backend, no keys, no secrets.

```
npm install
npm run dev      # http://localhost:5191
npm run build    # production build in dist/
```

## Where to edit content
All copy lives in `src/data/content.ts`. Screenshots are in `public/work/` and the CV is `public/Gautham_N_Holla_CV.pdf`.

## Placeholders to fill before publishing
| Item | Current state |
|---|---|
| GitHub links for all 5 projects | Shown as "Private repository". The repos found sit under company GitHub accounts |
| OG / social share image | Not created yet |

## User manuals (public/manuals)
| File | Source | What was changed for the public copy |
|---|---|---|
| speed-falcon-expense-manual.pdf | Speed Falcon Expenses repo, docs/manual | Real figures, legacy expense lines, the project/client and a staff name blurred in screenshots 03, 04 and 07-17. "Internal use only" marking and the app address replaced. Rebuilt from manual.html |
| speed-falcon-attendance-manual.pdf | attendance-app repo, docs/user-manual | Unchanged. Its screenshots use made-up demo data, as the manual itself states |
| wider-universal-catalog-guide.pdf | Wider repo, Documentation | Visitor edition: pages 1-6 only (Parts 1-2). The admin manual, admin address, Google account and Analytics ID are left out |

## Sources
- Profile, experience, education and certifications come from `Gautham_Regional_IT_Support_Specialist.pdf` (Desktop).
- Project features and stacks come from each project's README, DEPLOYMENT docs and package.json.
- Screenshots come from the projects' user manuals (attendance shows demo data) and from the live sites captured on 28 Nov 2026.
- "2,517 products across 16 brands" was read from the live Wider Universal catalogue on 28 Nov 2026.

`review-screenshots/` holds the approval screenshots. Nothing has been deployed.

## Deploy (Firebase Hosting)
1. Create a Firebase project in the console. Its project ID becomes the free address `https://<project-id>.web.app`.
2. The project ID is set in `.firebaserc` (`gautham-portfolio-1184c`). `firebase.json` deploys to the Hosting site `gauthamnholla`, so the address is https://gauthamnholla.web.app.
3. Sign in once with `npx firebase-tools login`.
4. Build and deploy:
   ```
   npm ci
   npm run build
   npx firebase-tools deploy --only hosting
   ```

- **Security headers and CSP:** set in `firebase.json`. The CSP applies only to the page, so the browser PDF viewer keeps working for the CV and manuals.
- **Site address:** once the project ID or custom domain is known, add it back as `<link rel="canonical">`, `og:url` and the JSON-LD `url` in `index.html`, set `site.portfolio` in `src/data/content.ts`, and optionally add a sitemap.
