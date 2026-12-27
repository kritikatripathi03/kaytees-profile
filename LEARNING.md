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

---

## Stage 2 — Design System & Layout Shell

### Key Architectural Decisions
1. **CSS Custom Properties + `data-theme` attribute for theming**:
   - Sunset (default) and Night palettes live as CSS variables in `client/src/styles/pixel.css`.
   - `ThemeContext` toggles `document.documentElement.dataset.theme` between `'sunset'` and `'night'` and persists the choice in `localStorage` inside a `try/catch` (privacy modes can throw on storage access).
   - Because colors come from CSS variables, every component updates instantaneously without duplicating theme styles in JSX.
2. **Pure CSS stepped pixel borders (no images or UI kits)**:
   - Four cardinal `box-shadow` offsets (`0 -3px`, `0 3px`, `-3px 0`, `3px 0`) form authentic notched 8-bit corners, paired with `inset` bevel highlights and a hard unblurred drop shadow.
   - Zero extra DOM wrappers or raster assets, keeping load time minimal and edges crisp on any DPI.
3. **Typography balance**:
   - `Silkscreen` (Google Fonts) is reserved for headings, navigation, buttons, tags, and window headers.
   - `Space Grotesk` handles body copy so paragraphs stay comfortable and accessible to read.
4. **Reusable pixel primitives**:
   - `PixelFrame`, `PixelButton` (discriminated union supporting `<button>`, React Router `<Link>`, or `<a>`), `PixelWindow`, `PixelLaptop` (ready for Stage 7 project cards), `PixelTag`, and `SectionHeading`.
   - Small original inline SVG icons (`shapeRendering="crispEdges"`) in `PixelIcons.tsx` replace any external icon package.
5. **Accessibility & motion defaults**:
   - Sticky navbar highlights the active route via React Router's `NavLink` (with `end` on `/` so Home doesn't stay active on subpages).
   - Mobile menu uses `aria-expanded`, `aria-controls`, and closes when clicking a link or pressing `Escape`.
   - Skip-to-content link, `:focus-visible` outline, and `@media (prefers-reduced-motion: reduce)` are built into the base layer from day one.
6. **Hard-rule check**:
   - Footer displays only approved contact links (email, GitHub, LinkedIn, LeetCode `[PLACEHOLDER]`) and zero phone numbers.

### TypeScript & React Concepts Introduced
- **React Context + custom hook (`ThemeContext` + `useTheme`)**: Shares theme state across the tree without prop drilling or Redux; `useTheme` checks for `null` so misuse fails loudly.
- **Discriminated union (`PixelButtonProps`)**: A single component can render a `<button>`, `<Link>`, or `<a>` while TypeScript guarantees you pass valid props for that mode (e.g., you can't mix `to` and `onClick`).
- **`Record<Key, Value>`**: Maps small literal unions like `'primary' | 'secondary' | 'ghost'` directly to CSS class names cleanly and exhaustively.

### Interview Talking Point (Stage 2)
> "I built a zero-library retro pixel design system using CSS custom properties for instant sunset/night theme switching, pure `box-shadow` stepped borders for crisp 8-bit frames without image assets, and a discriminated-union `PixelButton` that renders semantic `<button>`, `<Link>`, or `<a>` elements safely under strict TypeScript."

---

## Stage 3 — Home Page

### Key Architectural Decisions
1. **Original inline SVG horizon scene (`SunsetHeroScene`)**:
   - Built with stepped `<rect>` and `<path>` elements using `shapeRendering="crispEdges"` so pixels stay razor-sharp on any screen size without external image files.
   - Uses `viewBox="0 0 320 120"` with `preserveAspectRatio="xMidYMax slice"`, which anchors the mountain silhouettes to the bottom edge across mobile and widescreen viewports.
   - Reacts to `useTheme()` to swap between the striped sunset sun and a crescent pixel moon with extra stars.
   - Marked `aria-hidden="true"` so screen readers skip decorative art.
2. **Small, focused section components**:
   - `HomePage` composes `SunsetHeroScene`, the intro `PixelWindow`, `HighlightsStrip`, and `HomeContactBlock` so each file stays readable and easy to evolve.
3. **Honest placeholders (no invented content or fake actions)**:
   - "Download Resume" is visibly disabled with `[PLACEHOLDER: resume PDF]` until a PDF is provided.
   - `HomeContactBlock` links directly to email, GitHub, and LinkedIn, marks LeetCode as `[PLACEHOLDER]`, and clearly notes that the interactive form lands in Stage 10.
4. **Accessible icon-only buttons**:
   - GitHub and LinkedIn icon links include both `ariaLabel` and `sr-only` text for screen readers.

### Interview Talking Point (Stage 3)
> "Instead of shipping heavy hero PNGs or a canvas animation library, I created a lightweight inline SVG pixel-art horizon with `shapeRendering=\"crispEdges\"` and CSS `keyframes` that automatically adapts to the Sunset/Night theme and honors `prefers-reduced-motion`."

---

## Stage 4 — About Page

### Key Architectural Decisions
1. **Reusing Stage 2 primitives with zero new CSS**:
   - `AboutPage` composes `SectionHeading`, `PixelWindow`, `PixelFrame`, `PixelTag`, and `PixelButton` directly—no one-off styles or duplicated components.
2. **Semantic HTML lists and definition lists**:
   - Uses `<ul>` for the "Now" items and "Tools I use" chips, and `<dl>/<dt>/<dd>` for the 3-item summary strip (Focus, Research, Honors) so screen readers announce label-value pairs cleanly.
3. **Honest placeholder marking**:
   - The 3 example "Now" items from the brief are shown under a visible `[PLACEHOLDER: confirm 3 items]` label until confirmed or customized.

### Interview Talking Point (Stage 4)
> "Every page reuses the same small set of semantic pixel-art primitives (`PixelWindow`, `PixelFrame`, `PixelTag`, `PixelButton`) rather than repeating CSS, and pairs lists (`<ul>`) with definition lists (`<dl>`) for accessible key-value summaries."

---

## Stage 5 — Education & Milestones Page

### Key Architectural Decisions
1. **Static JSON fallback schema created early (`client/src/data/education.json`)**:
   - Separating content from JSX prepares cleanly for Stage 9, where `GET /api/education` returns this exact shape from MongoDB and the JSON file serves as the instant fallback.
   - `client/src/types/education.ts` defines readable interfaces (`EducationItem`, `PublicationItem`, `AwardItem`, `EducationData`) so TypeScript verifies the JSON shape at compile time.
2. **Optional fields instead of invented data**:
   - `authors`, `role`, `date`, and `note` are optional (`?`) so we never fabricate dates for awards or author lists that aren't in the brief.
   - Publication DOI/Xplore links remain visible `[PLACEHOLDER]` markers until real URLs are provided.
3. **Pixel "level-up" timeline**:
   - Uses an ordered list (`<ol>`) with a CSS-drawn vertical rail and square stepped pixel milestone nodes—zero extra graphics or libraries.

### TypeScript Concepts Introduced
- **Optional properties (`prop?: string`)**: Marks fields that may be omitted on some items (e.g., only the Bosch hackathon award has a year listed) while forcing components to check before rendering.
- **Static JSON import with type checking**: With `moduleResolution: "bundler"`, Vite lets us import `.json` files directly and assign them to `EducationData` so missing or mistyped fields fail `tsc` immediately.

### Interview Talking Point (Stage 5)
> "I decoupled portfolio content into typed JSON files matching the planned MongoDB API contract. That keeps the UI components pure and lets me add the Express API and fallback layer in Stage 9 with minimal refactoring."

---

## Stage 6 — Experience Page

### Key Architectural Decisions
1. **Strictly newest-first chronological order**:
   - Sopra Steria (`Aug 2025 - Present`) → Bosch Global Software Technologies (`Jan 2025 - Apr 2025`) → Amazon (`May 2024 - Jul 2024`), correcting the original numbered order in the brief per confirmation.
2. **Typed JSON fallback matching future API (`client/src/data/experience.json`)**:
   - `client/src/types/experience.ts` defines a clean `ExperienceItem` interface with optional `location` and `isCurrent` flags.
   - Stage 9 will serve this same structure from `GET /api/experience` with `experience.json` as the cold-start fallback.
3. **Hard-rule audit**:
   - Zero client names, internal system names, notice period, salary, job-search status, or phone numbers.
4. **Consistent pixel timeline pattern**:
   - Reuses the vertical CSS pixel rail and `PixelWindow` cards inside an accessible `<ol>`, with a distinct `--status-live` node and `Current` badge on Sopra Steria.

### Interview Talking Point (Stage 6)
> "I ordered the experience timeline strictly newest-first, isolated the entries in a typed JSON file matching the MongoDB schema shape, and kept optional metadata like `location` and `isCurrent` clean so UI components stay declarative."

---

## Stage 7 — Projects Page

### Key Architectural Decisions
1. **Pixel-laptop showcase (`PixelLaptop`)**:
   - Every project sits inside the reusable CSS-only laptop frame created in Stage 2 (bezel, pixel webcam dot, dark screen interior, stepped keyboard base).
   - A 2-column desktop grid keeps the screen interior spacious so descriptions and tech tags remain readable without cramped wrapping.
2. **Progressive links with visible placeholders**:
   - Each card checks `liveUrl` / `repoUrl`. When a URL is present, `PixelButton` renders a real `<a target="_blank" rel="noopener noreferrer">`. Until then, it renders a disabled button beside the visible `[PLACEHOLDER]` label so there are never broken `#` links.
3. **All 3 project slots kept**:
   - Per approval, FABERY Collections, 1-bit LLM for Hindi (keeping `Hugging Face Transformers [confirm]`), and the optional 3rd slot (visibly flagged `Empty Slot` with `[PLACEHOLDER]` text) are all rendered from `client/src/data/projects.json`.
4. **Static JSON ready for Stage 9**:
   - Matches the planned `GET /api/projects` schema so MongoDB replaces the JSON cleanly while keeping the JSON as a cold-start fallback.

### Interview Talking Point (Stage 7)
> "Each project card renders inside a reusable CSS-only pixel-laptop frame driven by typed JSON data. Link buttons automatically upgrade from disabled placeholders to safe external links once real URLs come back from the API."

---

## Stage 8 — Skills Page

### Key Architectural Decisions
1. **Pixel "inventory" panels**:
   - All 7 skill groups (`Languages`, `Frontend`, `Backend`, `Databases`, `Cloud and DevOps`, `AI/ML`, `Fundamentals`) render as `PixelWindow` panels with `PixelTag` inventory chips and per-category counts.
2. **Derived totals instead of hardcoded numbers**:
   - Category and total skill counts are computed directly with `Array.prototype.reduce` from `skills.json`, so adding or removing a skill from MongoDB in Stage 9 keeps the summary accurate automatically.
3. **Complete static JSON fallback layer**:
   - With `education.json`, `experience.json`, `projects.json`, and `skills.json` all matching their future API routes, Stage 9 can drop in the Express + Mongoose backend and hook up fetching cleanly.

### Interview Talking Point (Stage 8)
> "Now all four data-driven pages share the exact typed JSON schema that the Express/MongoDB backend will return in Stage 9. Even counts in the UI are derived directly from the data instead of hardcoded."

---

## Stage 9 — Backend API, Mongoose Models, Seed Script & Cold-Start Fallback

### Key Architectural Decisions
1. **Patched dependency audit before writing backend code**:
   - Upgraded `mongoose` (`8.x` → `9.x`) and `zod` (`3.x` → `4.x`) after `npm audit` flagged 2 critical (`mongodb` driver) and 1 high (`zod`) advisories. Both `client/` and `server/` now report **0 vulnerabilities**.
2. **Environment validation with Zod (`server/src/config/env.ts`)**:
   - Parses `PORT`, `NODE_ENV`, `MONGODB_URI`, and `CLIENT_ORIGIN` once at startup so invalid config fails immediately with a clear error instead of crashing mid-request.
3. **Security baseline (`helmet`, strict `cors` allowlist, payload cap)**:
   - `helmet()` attaches protective HTTP headers automatically.
   - `cors` allows only explicit comma-separated origins from `CLIENT_ORIGIN` (no wildcard `*`) while still permitting non-browser requests without an `Origin` header (`curl`, health checks).
   - `express.json({ limit: '10kb' })` caps request body size.
   - `app.set('trust proxy', 1)` prepares accurate client-IP reading behind Render/Vercel proxies for Stage 10 rate limiting.
4. **Deterministic Mongoose models & idempotent seed script**:
   - `Project`, `Experience`, and `SkillGroup` store an explicit `order` field so MongoDB queries return exact ordering (`.sort({ order: 1 })`) and strip `_id`/`order` from the API response.
   - `EducationProfile` stores the single `{ education, publications, awards }` record matching `education.json`.
   - `server/src/scripts/seed.ts` clears and re-inserts the portfolio collections so re-running `npm --prefix server run seed` never duplicates records.
5. **Why the client ships static JSON as a cold-start fallback**:
   - Free-tier API hosts (like Render) spin down when idle and can take 20–50 seconds to wake up.
   - `usePortfolioData<T>(endpoint, fallback)` renders the bundled JSON immediately (zero blank screen, zero spinner flash) and silently replaces it with live MongoDB data if the API answers within a 4-second `AbortController` timeout.
   - If the API returns `503` (DB disconnected), errors, times out, or `VITE_API_URL` isn't configured yet, visitors still see the complete portfolio.
6. **Centralized error handling & graceful DB startup**:
   - `errorHandler.ts` maps CORS rejections to `403` and hides internal stack traces when `NODE_ENV === 'production'`.
   - If `MONGODB_URI` is not set yet, `/api/health` still responds (`database: "disconnected"`) and content routes return a clear `503`.

### New Concepts Introduced
- **Helmet**: Express middleware that sets secure HTTP response headers (e.g., `X-Content-Type-Options: nosniff`, disables `X-Powered-By`).
- **CORS allowlist**: Browser security check where the server explicitly declares which frontend origins may read API responses.
- **Zod**: Runtime schema validator—unlike TypeScript (which vanishes at runtime), Zod checks real incoming data like env vars and request bodies.
- **Basic TypeScript generic (`<T>`)**: Lets `usePortfolioData<T>(endpoint, fallback)` preserve each page's exact data type (`ProjectItem[]`, `EducationData`, etc.) without duplicating the hook or falling back to `any`.
- **`AbortController`**: Built-in browser API that cancels slow `fetch` requests cleanly after a timeout or when a component unmounts.

### Interview Talking Point (Stage 9)
> "Free-tier backends cold-start, so I designed the portfolio with progressive hydration from static JSON: the React app renders immediately from bundled typed JSON matching the MongoDB contract, fetches fresh data with an `AbortController` timeout, and gracefully keeps the fallback if the API is asleep or returns `503`."

---

## Stage 10 — Contact Form, Validation, Rate Limiting & Storage

### Key Architectural Decisions
1. **Defense in depth on `POST /api/contact`**:
   - **Rate limit first (`express-rate-limit`)**: 5 requests per IP per 15-minute window runs *before* validation and database writes, keeping spam floods cheap.
   - **Zod schema + sanitization**: Strips ASCII control characters (preserving `\n` only in `message`), trims whitespace, collapses repeated spaces in `name`, lowercases `email`, and enforces strict length bounds (`name` 2–100, `email` ≤254, `message` 10–2000).
   - **Structured error responses**: Validation failures return `400` with a `fieldErrors` map; rate-limit hits return `429`; disconnected DB returns `503` with a direct email fallback; valid inserts return `201 Created` without leaking internal `_id`.
2. **Accessible React form (`ContactForm`)**:
   - Uses `noValidate` so our custom inline error messages render consistently across browsers (and match the server's Zod rules).
   - Pairs `<label htmlFor>`, `aria-invalid`, `aria-describedby`, `role="status"` (success), and `role="alert"` (error) for screen-reader accessibility.
   - Never fakes success when `VITE_API_URL` is missing or the backend is unreachable—always points visitors to `kritika.tripathi03@gmail.com`.

### New Concepts Introduced
- **Rate limiting (`express-rate-limit`)**: Protects public endpoints from spam/brute force by capping how many requests one IP can make in a rolling window (`429 Too Many Requests`). Relies on `app.set('trust proxy', 1)` behind Render/Vercel proxies.
- **Input sanitization**: Cleans untrusted strings (removing control characters, trimming whitespace, normalizing email case) before validation and storage. Combined with Mongoose's typed schema and React's automatic output escaping, this keeps storage and rendering safe without adding extra dependencies.
- **Live regions (`role="status"` / `role="alert"`)**: Announce form submission outcomes dynamically to screen readers without forcing focus jumps.

### Interview Talking Point (Stage 10)
> "I layered `POST /api/contact` in order of cost: `express-rate-limit` blocks abusive IPs before parsing or DB access, Zod validates and sanitizes the payload into explicit field errors, Mongoose persists only schema-approved fields, and the React form surfaces clear `400`/`429`/`503` states while keeping direct email as a fallback."

---

## Stage 11 — Polish (Animations, Accessibility, SEO & 404)

### Key Architectural Decisions
1. **Subtle scroll-reveal with `IntersectionObserver` (`useScrollReveal` + `ScrollReveal`)**:
   - Watches elements entering the viewport (`threshold: 0.12`), flips `isVisible` to `true`, and immediately calls `observer.unobserve()` so content never flickers back out when scrolling up.
   - Immediately reveals content if `prefers-reduced-motion: reduce` is enabled or if `IntersectionObserver` is unavailable.
2. **Zero-flash saved theme**:
   - Added a tiny inline script in `client/index.html` to apply `localStorage`'s saved `'night' | 'sunset'` theme before the browser's first paint, preventing a sunset flash on reload for Night-mode users.
3. **Per-route document title & scroll-to-top (`RouteEffects`)**:
   - Uses React Router's `useLocation()` inside `App.tsx` to reset scroll position and update `document.title` on every navigation—zero extra libraries needed.
4. **SEO, Favicon & Open Graph assets**:
   - Added original pixel-sunset `client/public/favicon.svg` and `client/public/og-image.svg` (1200×630).
   - Added Open Graph, Twitter Card, and `theme-color` meta tags in `client/index.html`. (Note: update `og:image` / `twitter:image` to an absolute HTTPS URL—and optionally export a PNG copy for crawlers like LinkedIn/X—after deploying to Vercel.)
5. **Custom retro pixel 404 page (`NotFoundPage`)**:
   - Original inline pixel-art broken-screen SVG with clear CTAs back to `/` and `/projects`.
   - Removed the temporary Stage 2 `StagePlaceholder.tsx` file now that every route is complete.

### New Concepts Introduced
- **`IntersectionObserver`**: Browser API that efficiently notifies your code when an element enters or leaves the viewport—much faster and cleaner than attaching heavy `window.scroll` listeners.
- **Open Graph (`og:*`) meta tags**: Metadata read by social apps (LinkedIn, Slack, WhatsApp, X) to render rich link preview cards with title, description, and image.

### Interview Talking Point (Stage 11)
> "I used the native `IntersectionObserver` API with one-shot unobserving and `prefers-reduced-motion` support instead of an animation library, kept SEO/per-route titles dependency-free, and added a pre-paint theme script so returning Night-mode users never see a flash of the wrong palette."

---

## Layout Revision — Full-Bleed Retro World & 12-Column Asymmetric Grids

### Why We Revised the Layout
- Earlier pages sat inside a narrow centered `max-w-6xl` container with uniform stacked margins, leaving flat margins on wide monitors (`1440px` / `1920px`).
- Moving to a full-bleed fixed backdrop (`PixelBackdrop`), edge-to-edge themed section bands (`SectionBand`), a fluid `1400px` 12-column `.site-container`, and a two-column hero with `HeroDeskScene` makes the portfolio feel like an intentional pixel-art world rather than a generic template.

### Key Additions (Zero New Libraries)
1. **`PixelBackdrop`**: Fixed `100vw × 100vh` sky layer behind every page with twinkling stars, sun/moon orb, full-width drifting clouds, and horizon hills.
2. **`HeroDeskScene`**: Original pixel-art developer desk & laptop SVG illustration in the right hero column (replaces the stacked `SunsetHeroScene` banner).
3. **`SectionBand`**: Full-bleed `sunset-glow`, `hills` (stepped SVG silhouette edge), `grass` (CSS stepped grass strip), and `night-sky` bands so the environment shifts as you scroll.
4. **`SideRail`**: Slim fixed left rail strictly above `1280px` (`min-[1281px]:flex`) with vertical route indicators and GitHub/LinkedIn icons; `.site-container` reserves left gutter space so cards never collide.
5. **`XpProgressBar`**: Fixed 5px reading-progress bar using `transform: scaleX()` inside `requestAnimationFrame`.
6. **`PixelCursorTrail`**: Plain DOM refs + `requestAnimationFrame` (zero React re-renders per mouse move), disabled on touch devices (`pointer: coarse`) and `prefers-reduced-motion`.
7. **`ThemeSweepOverlay`**: Plays a CSS sunrise/sunset horizon sweep when toggling themes by keying on `sweepCount` (skipped automatically when reduced motion is enabled).
8. **Asymmetric 2–3 column grids + `clamp()` typography**: Smooth scaling headings (`.heading-hero`, `.heading-section`) and subtle vertical offsets on select cards across Highlights, About, Education, Experience, Projects, and Skills.
