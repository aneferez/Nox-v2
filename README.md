# NOX — Own your time

[![Quality checks](https://github.com/aneferez/Nox-v2/actions/workflows/ci.yml/badge.svg)](https://github.com/aneferez/Nox-v2/actions/workflows/ci.yml)
[![Deploy to GitHub Pages](https://github.com/aneferez/Nox-v2/actions/workflows/deploy-pages.yml/badge.svg)](https://github.com/aneferez/Nox-v2/actions/workflows/deploy-pages.yml)

NOX is a responsive reminder and timeline application built with React, TypeScript, Firebase Authentication, Tailwind CSS, and Vite. Reminders persist in the browser so users can return to their schedule without recreating it.

## Live application

**GitHub Pages:** https://aneferez.github.io/Nox-v2/

Google sign-in requires `aneferez.github.io` to be listed under **Firebase Console → Authentication → Settings → Authorized domains**.

## Features

- Google authentication through Firebase
- Reminder creation with date and time
- LocalStorage persistence
- Today-focused timeline
- Browser notification scheduling
- Responsive sidebar and mobile navigation
- Installable Progressive Web App

## Quality evidence

Every pull request and push to `main` runs:

- ESLint
- Strict TypeScript checking
- 16 automated unit and component tests
- Coverage thresholds for the reminder core
- A production Vite build

Current local verification:

| Check | Result |
| --- | --- |
| Automated tests | 16 passing |
| Line coverage | 100% |
| Function coverage | 100% |
| Branch coverage | 91.66% |
| Production build | Passing |

The coverage scope includes reminder creation and persistence, notification behavior, reminder views, timeline filtering, and form interactions.

## Run locally

Requirements: Node.js 22 or later.

```bash
npm ci
npm run dev
```

## Verify locally

```bash
npm run lint
npm run typecheck
npm run test:coverage
npm run build
```

## Deployment

The `Deploy NOX to GitHub Pages` workflow verifies the app, creates the production bundle with the `/Nox-v2/` base path, uploads the Pages artifact, and deploys it.

Deployment runs automatically after changes reach `main`, or manually through **GitHub → Actions → Deploy NOX to GitHub Pages → Run workflow**.

If Pages has not been enabled for this repository yet, select **GitHub Actions** under **Settings → Pages → Build and deployment → Source** once. No paid hosting service or deployment secret is required for this public repository.

## Technology

- React 19
- TypeScript
- Vite
- Tailwind CSS
- Firebase Authentication
- Framer Motion
- Vitest and Testing Library
- GitHub Actions and GitHub Pages
