# School Management Dashboard

A responsive React dashboard for running a school's day-to-day register —
students, classes and attendance — modelled on the School Management System
(SMS) work I do professionally at Pirnav Software Solutions. Demo data only;
no real student information.

> **Screenshots:** run the app locally (below) — the Overview page with
> stat cards, the attendance chart and the searchable student register is the
> hero view. Add screenshots to a `docs/` folder when publishing.

## Features

- **Protected-route style sign-in** — dashboard renders only after login
- **Overview** with stat cards (enrolment, average attendance, at-risk count)
- **Student register** — live search by name/roll + class filter
- **Add-student form** in a modal with inline validation
- **Attendance chart** built with pure CSS bars (no chart library)
- **Mock REST data layer** (`src/api.js`) — async functions mirroring
 Fetch/Axios patterns, ready to swap for a real backend
- **Context API** global state (auth, students, attendance)
- Fully responsive — sidebar collapses on mobile

## Tech stack

React 18 · Vite · JavaScript (ES6+) · Context API · React Hooks ·
plain CSS design system · Vitest + React Testing Library

## Run locally

```bash
npm install
npm run dev # http://localhost:5173
npm test # component test
npm run build # production build
```

## What this demonstrates

Component-based architecture, reusable UI components, state management with
Context API, REST API integration patterns, form handling with validation,
search/filter logic with `useMemo`, and responsive dashboard design.

---

Built by [Mediboyina Sai Dheeraj](https://github.com/mediboyinasaidheeraj) ·
[LinkedIn](https://www.linkedin.com/in/sai-dheeraj-mediboyina-5a4893399)
