# LEARNING.md — Architecture & Interview Notes

This document grows with every stage of the project. Use it to review **how** the app works, **why** each decision was made, and **how** to explain the architecture in an interview.

---

## High-Level Architecture (Planned)

- **Monorepo** with two independent apps:
  - `client/` — React + TypeScript + Vite + React Router + Tailwind CSS (deployed to **Vercel**)
  - `server/` — Node.js + Express + TypeScript + Mongoose (deployed to **Render**)
  - Database — **MongoDB Atlas** (free tier)
- **Why independent `package.json` files instead of npm workspaces?**
  - Each app manages only its own dependencies and builds in isolation.
  - Cloud platforms like Vercel (`Root Directory: client`) and Render (`Root Directory: server`) work predictably with zero dependency-hoisting surprises.
  - A tiny root `package.json` still gives one-command convenience scripts (`npm run build`, `npm run lint`, `npm run typecheck`) using `npm --prefix`.
- **Resilience pattern (planned for Stage 9):**
  - The backend serves portfolio data from MongoDB over read-only REST endpoints.
  - The frontend ships a static JSON fallback copy of that same data so visitors never see an empty or broken page when free-tier backend hosting cold-starts.

---

## Stage 1 — Plan & Scaffold

### Folder Decisions
- `client/src/components/layout/` — shared chrome (navbar, footer, page shell, theme toggle).
- `client/src/components/ui/` — reusable pixel-art UI primitives (frames, buttons, windows, laptop card, scroll reveal).
- `client/src/components/art/` — original CSS/SVG pixel illustrations (sun, clouds, mountains, icons).
- `client/src/context/` — React Context (used for sunset/night theme toggle — no Redux/Zustand needed).
- `client/src/data/` — static JSON fallback matching the MongoDB schema shape.
- `client/src/hooks/` — reusable logic like `useScrollReveal` (`IntersectionObserver`) and data fetching.
- `client/src/pages/` — one small component per route.
- `client/src/styles/` — plain CSS for stepped pixel borders, hard shadows, keyframes, and `prefers-reduced-motion`.
- `client/src/types/` — simple, readable TypeScript interfaces shared across the frontend.
- `server/src/{config,middleware,models,routes,scripts,data}/` — standard layered Express architecture separating configuration, HTTP middleware, database schemas, routes, and seed script.

### Tooling & Configuration Choices
1. **TypeScript `strict: true`** (on both `client` and `server`):
   - Turns on a bundle of safety checks including `noImplicitAny` (you must type values when TS cannot infer them) and `strictNullChecks` (`null` and `undefined` must be handled explicitly).
   - Catches bugs at compile time before code ever runs in a browser or server.
   - We also forbid `any` in ESLint so types stay honest and readable.
2. **ESM (`"type": "module"`) on both sides**:
   - Both `client` and `server` use standard `import` / `export` syntax consistently.
   - On the server, `module: "NodeNext"` and `moduleResolution: "NodeNext"` match Node's native ESM resolver (meaning relative imports inside `server/src` will use `.js` extensions when written).
3. **`tsx` for dev, `tsc` for build (server)**:
   - `tsx` runs TypeScript directly with watch mode during development for instant restarts.
   - `tsc` compiles TypeScript to plain JavaScript in `server/dist/` and performs full type-checking for production.
4. **Vite + `@tailwindcss/vite` (client)**:
   - Vite gives instant dev server startup and fast production bundles.
   - Tailwind CSS v4 integrates directly as a Vite plugin (`@import "tailwindcss";` in CSS) so we avoid extra PostCSS config files.
5. **ESLint (flat config `eslint.config.js`) + Prettier**:
   - ESLint catches logic bugs, React Hook rule violations, and forbidden patterns (like `any`).
   - Prettier handles formatting (quotes, indentation, line width) automatically so code stays consistent without manual nitpicking.
6. **Experience timeline decision**:
   - Ordered strictly newest-first: Sopra Steria (Aug 2025 – Present) → Bosch (Jan 2025 – Apr 2025) → Amazon (May 2024 – Jul 2024).
7. **Typography decision**:
   - Planned for Stage 2: `Silkscreen` for crisp pixel headings/labels + `Space Grotesk` for clean, accessible body text.

### Interview Talking Point (Stage 1)
> "I structured the portfolio as a simple monorepo with isolated `client/` and `server/` packages so each deploys independently to Vercel and Render while sharing consistent TypeScript strictness, ESLint rules, and Prettier formatting from the root. I kept the dependency surface intentionally minimal — no UI kits or state managers — to stay fast and deeply understand every layer."
