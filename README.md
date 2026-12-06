# Gautham N Holla — Portfolio

**Live site:** https://gauthamnholla.web.app

The personal portfolio of Gautham N Holla, a Junior IT Support Engineer and web developer based in Riyadh, Saudi Arabia. It showcases the business applications and websites he has built, his IT and development skills, and his professional experience.

## Features
- **Build Log design:** an ink-black canvas, one acid-lime accent and an editorial type mix (Bricolage Grotesque, Instrument Serif and JetBrains Mono).
- **Project showcase:** a pinned, horizontally scrolling rail with real screenshots, features, tech stacks, live links and user manuals.
- **Interactive terminal:** try `help`, `projects`, `stack` or `contact`.
- **Tech stack keyboard:** filter skills by category.
- **Experience timeline:** an animated vertical timeline.
- **Workbench:** current projects, what is being explored, and a live Riyadh clock.
- **Responsive and accessible:** mobile-first layout, keyboard navigation and reduced-motion support.

## Tech stack
- **Code:** React 19, TypeScript and Vite.
- **Motion:** GSAP ScrollTrigger and Lenis smooth scrolling.
- **Fonts:** self-hosted through Fontsource.
- **Hosting:** Firebase Hosting.

The site has no backend, API keys or third-party scripts.

## Project structure
```
src/
  components/   page sections (Hero, About, Projects, Stack, Experience, Contact, ...)
  data/         content.ts, all site copy and links
  lib/          motion helpers (GSAP + Lenis)
public/
  work/         project screenshots
  manuals/      public user-manual PDFs
  Gautham_N_Holla_CV.pdf
```

## Run locally
```
npm install
npm run dev      # http://localhost:5191
npm run build    # production build in dist/
```

## Edit content
Text, links and project details are all in `src/data/content.ts`. Screenshots are in `public/work/`, and the CV is `public/Gautham_N_Holla_CV.pdf`.

## Deploy
The site deploys to the Firebase Hosting site `gauthamnholla` in project `gautham-portfolio-1184c`:
```
npm ci
npm run build
npx firebase-tools deploy --only hosting:gauthamnholla
```

## Security
- **Security headers:** Content-Security-Policy, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy and Cross-Origin-Opener-Policy are set in `firebase.json`. The CSP applies to the page only, so browsers' PDF viewers keep working for the CV and manuals.
- **Visitor input:** the terminal is the only place visitors can type. Its input is rendered as escaped text.
- **Published manuals:** these are public editions. Company data is blurred, and admin-only sections are left out.

## Contact
- Email: gauthamnhollaa@gmail.com
- LinkedIn: [linkedin.com/in/gauthamnholla](https://linkedin.com/in/gauthamnholla)
- GitHub: [github.com/gauthamnholla](https://github.com/gauthamnholla)

© 2026 Gautham N Holla
