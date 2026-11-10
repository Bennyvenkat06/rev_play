# REVPLAY — Development Requirements

> Central dependency and development-environment reference for every developer joining RevPlay.
>
> **Last audited:** 2026-11-11 against the committed `package.json`, installed `node_modules`, lockfiles, config files, and source imports.

---

## Table of Contents

1. [System Prerequisites](#1-system-prerequisites)
2. [Production Dependencies](#2-production-dependencies)
3. [Development Dependencies](#3-development-dependencies)
4. [Configuration Files](#4-configuration-files)
5. [Environment Variables](#5-environment-variables)
6. [External Services](#6-external-services)
7. [Agent Skill Scripts (Optional)](#7-agent-skill-scripts-optional)
8. [Git-Tracked Dependency Files](#8-git-tracked-dependency-files)
9. [Developer Onboarding — Step by Step](#9-developer-onboarding--step-by-step)
10. [Available npm Scripts](#10-available-npm-scripts)
11. [Verification Checklist](#11-verification-checklist)

---

## 1. System Prerequisites

Software that must be installed **before** cloning or running RevPlay.

| Tool | Minimum Version | Purpose | Installation |
|---|---|---|---|
| **Node.js** | >= 18.0.0 (LTS recommended) | JavaScript runtime for the dev server, build pipeline, and tests | https://nodejs.org/ — download the LTS installer for your OS |
| **npm** | >= 9.0.0 (ships with Node.js) | Package manager; `package-lock.json` is the primary lockfile | Installed automatically with Node.js |
| **Git** | >= 2.30 | Version control | https://git-scm.com/downloads |
| **Web browser** | Any modern Chromium, WebKit, or Gecko engine | Running and testing the application (responsive from 360 px to 1440 px) | Chrome 120+, Firefox 120+, Safari 17+, Edge 120+ |

### Optional system tools

| Tool | Version | Purpose | When needed |
|---|---|---|---|
| **pnpm** | >= 8.0.0 | Alternative package manager; `pnpm-lock.yaml` is also tracked | Only if you prefer pnpm over npm |
| **Python** | >= 3.10 | Agent skill helper scripts under `.agents/skills/` | Only for running the AI agent design-system and UI-styling skill scripts; not required for the RevPlay application itself |

### Verified development environment

The versions listed below are what the project was last verified against. You do not need to match them exactly — the minimum versions above are sufficient.

```
node  v24.14.0
npm   11.9.0
pnpm  12.18.0
```

---

## 2. Production Dependencies

These packages are required at runtime. They are listed in `package.json` under `"dependencies"` and locked in `package-lock.json`.

| Package | Version in `package.json` | Installed Version | Category | Purpose in RevPlay |
|---|---|---|---|---|
| `react` | `^18.3.1` | 18.3.1 | UI Framework | Core component architecture for the entire application |
| `react-dom` | `^18.3.1` | 18.3.1 | UI Framework | DOM rendering for React components |
| `lucide-react` | `^0.475.0` | 0.475.0 | Icons | SVG icon library (AGENTS.md: icons from lucide-react only, no emoji as icons) |
| `canvas-confetti` | `^1.9.4` | 1.9.4 | Visual Effects | Confetti particles for stage completions and boss wins (AGENTS.md: confetti only for stage completion and boss wins) |
| `lenis` | `^1.3.27` | 1.3.27 | Smooth Scroll | Smooth scrolling engine; disabled under `prefers-reduced-motion` |
| `docx` | `^9.15.0` | 9.15.0 | Document Export | Generates real Office Open XML `.docx` files for downloadable revision notes (AGENTS.md: DOCX downloads must be real files generated with the `docx` library) |
| `clsx` | `^2.1.1` | 2.1.1 | CSS Utility | Conditional `className` string construction |
| `tailwind-merge` | `^2.6.0` | 2.6.1 | CSS Utility | Merges Tailwind CSS classes without precedence conflicts |
| `scheduler` | `^0.28.0` | 0.28.0 | React Internal | Cooperative task scheduling for React concurrent features |

---

## 3. Development Dependencies

These packages are used for building, type-checking, and developing. They are listed in `package.json` under `"devDependencies"`.

| Package | Version in `package.json` | Installed Version | Category | Purpose |
|---|---|---|---|---|
| `vite` | `^6.0.1` | 6.4.5 | Build Tool | Fast frontend bundler, HMR dev server, and production build |
| `@vitejs/plugin-react` | `^4.3.4` | 4.7.0 | Build Plugin | Enables React Fast Refresh and JSX transformation in Vite |
| `typescript` | `^5.6.3` | 5.9.3 | Language | Strict static typing across all components, game logic, and data models |
| `tailwindcss` | `^3.4.17` | 3.4.19 | CSS Framework | Utility-first CSS framework; token colours defined in `tailwind.config.js` and mapped from CSS variables in `src/index.css` |
| `postcss` | `^8.4.49` | 8.5.32 | CSS Toolchain | CSS transformation pipeline; configured in `postcss.config.js` |
| `autoprefixer` | `^10.4.20` | 10.6.2 | CSS Toolchain | Adds vendor prefixes to CSS automatically |
| `@types/react` | `^18.3.12` | 18.3.31 | Type Definitions | TypeScript definitions for React |
| `@types/react-dom` | `^18.3.1` | 18.3.7 | Type Definitions | TypeScript definitions for ReactDOM |
| `@types/node` | `^22.10.1` | 22.20.5 | Type Definitions | TypeScript definitions for Node.js APIs |
| `@types/canvas-confetti` | `^1.9.0` | 1.9.0 | Type Definitions | TypeScript definitions for canvas-confetti |

### What is NOT installed (and why)

RevPlay intentionally has **no** dedicated test framework dependency (no Vitest, Jest, Mocha, or Playwright in `devDependencies`). Tests use Node.js built-in `node:assert` in plain `.cjs` scripts under `scratch/`. This keeps the dependency footprint minimal. The Playwright CLI used for browser automation is installed globally by the Antigravity agent, not as a project dependency.

---

## 4. Configuration Files

Files in the repository root that configure the build and development toolchain.

| File | Purpose | Key Details |
|---|---|---|
| `package.json` | Dependency manifest and npm scripts | `"type": "module"`, defines `dev`, `build`, `preview`, `typecheck`, `test` scripts |
| `package-lock.json` | npm lockfile (lockfileVersion 3) | Ensures reproducible `npm ci` installs |
| `pnpm-lock.yaml` | pnpm lockfile | Synchronized alternative for pnpm users |
| `pnpm-workspace.yaml` | pnpm workspace config | Contains `allowBuilds: { esbuild: true }` |
| `tsconfig.json` | TypeScript compiler configuration | `target: ES2020`, `strict: true`, `jsx: react-jsx`, `moduleResolution: bundler`, `include: ["src"]` |
| `vite.config.ts` | Vite build configuration | React plugin, `preserveSymlinks: true`, dev server on port `5173` with `host: true` |
| `postcss.config.js` | PostCSS plugin pipeline | Loads `tailwindcss` and `autoprefixer` |
| `tailwind.config.js` | Tailwind CSS token configuration | Scans `index.html` and `src/**/*.{js,ts,jsx,tsx}`; maps 11 design-token colours (`background`, `surface`, `line`, `text`, `muted`, `primary`, `brand`, `progress`, `correct`, `wrong`, `reward`) from CSS custom properties |
| `index.html` | HTML entry point | Loads Google Fonts (Inter, Fira Code, Rajdhani) via `<link>`, mounts `<div id="root">`, loads `/src/main.tsx` |
| `.gitignore` | Git exclusion rules | Ignores `node_modules/`, `dist/`, `.env`, `.env.*` (except `.env.example`), `__pycache__/`, `.playwright/`, `.playwright-cli/`, `scratch/*.docx`, `*.tsbuildinfo` |
| `.env.example` | Environment variable template | Documents available `VITE_*` variables without real credentials |
| `Agents.md` | Project rules for AI agents and developers | Authoritative source of truth for architecture, design tokens, game rules, truthfulness requirements |

---

## 5. Environment Variables

RevPlay is an **offline-first client-side application**. It requires **no API keys, database credentials, or third-party secrets** for core gameplay. All student progress lives in browser `localStorage`.

### Currently referenced variables

The application source references exactly one environment variable:

| Variable | File | Required | Default | Purpose |
|---|---|---|---|---|
| `VITE_BACKEND_API_URL` | `src/services/compilerService.ts` (line 62) | **No** | `null` (not configured) | URL of an isolated C compiler backend (FastAPI + Judge0). When absent, the compiler service truthfully returns `NOT_CONFIGURED`. Scheduled for Iteration 3. |

### `.env.example` template variables

These are documented in `.env.example` for developer convenience but are **not read by the application source code** at this time:

| Variable | Example Value | Purpose |
|---|---|---|
| `VITE_APP_TITLE` | `RevPlay - Gamified C Programming Revision` | Application browser title |
| `VITE_APP_DESCRIPTION` | `Interactive C programming learning platform for JNTUH R25 CSE students` | Meta description |
| `VITE_PORT` | `5173` | Dev server port (actual port is set in `vite.config.ts`) |
| `VITE_HOST` | `localhost` | Dev server host |
| `VITE_DEFAULT_SOUND_ENABLED` | `true` | Default sound state |

### Setup

Environment files are optional. If you want one:

```bash
cp .env.example .env
```

The `.gitignore` excludes `.env` and `.env.*` but preserves `.env.example`.

---

## 6. External Services

| Service | Status | Required for Core Gameplay | Details |
|---|---|---|---|
| **Google Fonts CDN** | Active (loaded in `index.html`) | Yes — for typography | Loads Inter, Fira Code, and Rajdhani font families. Requires internet on first page load (fonts are cached by the browser afterwards). |
| **Isolated C Compiler Backend** | Not yet deployed | No | Planned for Iteration 3. Would provide server-side C code compilation and evaluation via `VITE_BACKEND_API_URL`. The application functions fully without it using stored deterministic game models. |

There are **no** databases, authentication services, analytics backends, or payment integrations.

---

## 7. Agent Skill Scripts (Optional)

The `.agents/skills/` directory contains AI agent helper scripts. These are **not** part of the RevPlay application and are **not** required for development, testing, or building.

### Python dependencies (only if running agent skill scripts)

| Skill | requirements.txt Location | Dependencies |
|---|---|---|
| `ui-styling` | `.agents/skills/ui-styling/scripts/requirements.txt` | `pytest>=8.0.0`, `pytest-cov>=4.1.0`, `pytest-mock>=3.12.0` (testing only; runtime uses stdlib only) |
| `ui-styling` tests | `.agents/skills/ui-styling/scripts/tests/requirements.txt` | `pytest>=7.4.0`, `pytest-cov>=4.1.0`, `pytest-mock>=3.11.1` |
| Other skill scripts (`brand`, `design`, `design-system`, `ui-ux-pro-max`) | No `requirements.txt` | Use Python standard library only |

To run these scripts (optional):

```bash
cd .agents/skills/ui-styling/scripts
python -m venv .venv
.venv\Scripts\activate    # Windows
# source .venv/bin/activate  # macOS/Linux
pip install -r requirements.txt
```

---

## 8. Git-Tracked Dependency Files

These files must remain tracked in Git to ensure reproducible builds:

| File | Status | Why It Must Be Tracked |
|---|---|---|
| `package.json` | ✅ Tracked | Defines all npm dependencies and scripts |
| `package-lock.json` | ✅ Tracked | Locks exact dependency versions for `npm ci` |
| `pnpm-lock.yaml` | ✅ Tracked | Locks exact dependency versions for `pnpm install --frozen-lockfile` |
| `pnpm-workspace.yaml` | ✅ Tracked | pnpm build configuration |
| `tsconfig.json` | ✅ Tracked | TypeScript compiler settings |
| `vite.config.ts` | ✅ Tracked | Vite build and server configuration |
| `postcss.config.js` | ✅ Tracked | PostCSS plugin pipeline |
| `tailwind.config.js` | ✅ Tracked | Tailwind design tokens and content paths |
| `index.html` | ✅ Tracked | Application entry point with font loading |
| `.gitignore` | ✅ Tracked | Exclusion rules |
| `.env.example` | ✅ Must be tracked | Environment variable documentation |

### Files that must NEVER be committed

| Path | Reason |
|---|---|
| `node_modules/` | Installed dependencies — use `npm ci` to regenerate |
| `dist/` | Production build output — use `npm run build` to regenerate |
| `.env`, `.env.local`, `.env.production` | May contain real credentials |
| `__pycache__/`, `*.pyc` | Python bytecode cache |
| `.playwright/`, `.playwright-cli/` | Browser automation cache and logs |
| `*.tsbuildinfo` | TypeScript incremental build cache |
| `scratch/*.docx` | Generated test output files |

---

## 9. Developer Onboarding — Step by Step

Follow these steps exactly to set up RevPlay on a new machine.

### Step 1: Install system prerequisites

Install Node.js >= 18 (LTS) from https://nodejs.org/. This includes npm.

Verify:

```bash
node -v    # Must print v18.x.x or higher
npm -v     # Must print 9.x.x or higher
git --version
```

### Step 2: Clone the repository

```bash
git clone https://github.com/Bennyvenkat06/rev_play.git
cd rev_play
```

### Step 3: Install project dependencies

Using npm (recommended — uses the tracked `package-lock.json`):

```bash
npm ci
```

Or using pnpm (uses the tracked `pnpm-lock.yaml`):

```bash
pnpm install --frozen-lockfile
```

> **Do not use `npm install`** for onboarding. `npm ci` deletes `node_modules` and installs exact locked versions, ensuring your environment matches the rest of the team. Use `npm install` only when intentionally updating dependencies.

### Step 4: Configure environment variables (optional)

```bash
cp .env.example .env
```

RevPlay works out of the box without any `.env` file. The only variable the code reads is `VITE_BACKEND_API_URL`, which is intentionally unconfigured until Iteration 3.

### Step 5: Start the development server

```bash
npm run dev
```

Open http://localhost:5173 in your browser. You should see the RevPlay homepage with an animated particle hero, typing headline, and navigation.

### Step 6: Run tests

```bash
npm test
```

This runs three checks in sequence:
1. `tsc --noEmit` — TypeScript strict type check across all source files
2. `node scratch/test_progress_logic.cjs` — Unit tests for XP, level, and star computation
3. `node scratch/test_docx_generation.cjs` — Verifies real `.docx` file generation

Expected output:

```
--- RUNNING REVPLAY LOGIC TESTS ---
✓ Test 1 Passed: Level progression formula strictly verified.
✓ Test 2 Passed: Star calculation rules strictly verified.
✓ Test 3 Passed: XP awarding rules strictly verified (no double XP).
✓ Test 4 Passed: Pure progress state update immutability verified.
--- ALL REVPLAY LOGIC TESTS PASSED (4/4) ---
Testing docx creation with Packer.toBuffer...
Successfully generated scratch/test_output.docx. Size: XXXX bytes
```

### Step 7: Build the production application

```bash
npm run build
```

This runs `tsc && vite build`. The output goes to `dist/`:

```
dist/index.html                   ~1.2 kB
dist/assets/index-XXXXXXXX.css    ~62 kB   (gzip: ~11 kB)
dist/assets/index-XXXXXXXX.js    ~908 kB   (gzip: ~241 kB)
```

Preview the production build locally:

```bash
npm run preview
```

---

## 10. Available npm Scripts

Defined in `package.json`:

| Command | What It Runs | When to Use |
|---|---|---|
| `npm run dev` | `vite` | Start local dev server with hot module replacement |
| `npm run build` | `tsc && vite build` | Type-check and produce production bundles in `dist/` |
| `npm run preview` | `vite preview` | Serve the production build locally for inspection |
| `npm run typecheck` | `tsc --noEmit` | Type-check without producing output files |
| `npm test` | `tsc --noEmit && node scratch/test_progress_logic.cjs && node scratch/test_docx_generation.cjs` | Full verification: type check + logic tests + docx test |
| `npm run test:logic` | `node scratch/test_progress_logic.cjs` | Run only the progress/XP/stars unit tests |
| `npm run test:docx` | `node scratch/test_docx_generation.cjs` | Run only the DOCX generation test |

---

## 11. Verification Checklist

Use this checklist to confirm your environment is correctly set up:

- [ ] `node -v` prints >= 18.0.0
- [ ] `npm -v` prints >= 9.0.0
- [ ] `npm ci` completes with exit code 0
- [ ] `npm run typecheck` reports no errors
- [ ] `npm test` passes all 4 logic tests and generates a valid `.docx`
- [ ] `npm run dev` starts a server at http://localhost:5173
- [ ] The homepage loads with animated particles, a typing headline, and navigation
- [ ] `npm run build` completes and produces files in `dist/`
- [ ] No console errors in the browser developer tools

---

*This document describes the actual state of the RevPlay repository as of 2026-11-11. Do not add dependencies to this document without also adding them to `package.json`. Do not add packages to `package.json` without explaining the justification in this document and in the commit message.*

py -m venv .venv

.\.venv\Scripts\Activate.ps1

python -m pip install -r .agents\skills\ui-styling\scripts\requirements.txt

python -m pip install -r .agents\skills\ui-styling\scripts\tests\requirements.txt