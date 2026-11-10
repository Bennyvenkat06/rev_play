# RevPlay — Gamified C Revision Platform

[![React 18](https://img.shields.io/badge/React-18.3.1-blue.svg)](https://reactjs.org/)
[![Vite 6](https://img.shields.io/badge/Vite-6.0.1-646CFF.svg)](https://vitejs.dev/)
[![TypeScript 5.6](https://img.shields.io/badge/TypeScript-5.6.3-3178C6.svg)](https://www.typescriptlang.org/)
[![Tailwind CSS 3.4](https://img.shields.io/badge/TailwindCSS-3.4.17-38B2AC.svg)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)

An offline-first, interactive learning platform designed for first-year B.Tech CSE students mastering C programming (based on the JNTUH R25 syllabus: CS103ES theory and CS107ES laboratory). 

RevPlay transforms rote revision into an engaging logic game featuring two distinct operating modes (Practice & Challenge), deterministic step-through execution traces, visual memory models, and exportable revision materials.

---

## Prerequisites & Runtime Environment

Ensure your local development environment meets the following minimum requirements:

| Tool / Runtime | Minimum Version | Verified Version | Notes |
|---|---|---|---|
| **Node.js** | `>= 18.0.0` (LTS recommended) | `v24.14.0` | Required for development server, build, and tests |
| **npm** | `>= 9.0.0` | `11.9.0` | Default package manager (`package-lock.json` tracked) |
| **pnpm** *(optional)* | `>= 8.0.0` | `12.18.0` | Alternative package manager (`pnpm-lock.yaml` tracked) |
| **OS** | Windows, macOS, or Linux | Windows 11 / Linux | Cross-platform compatibility |
| **Browser** | Modern Chromium / WebKit / Gecko | Chrome 120+, Safari 17+ | Responsive down to 360px mobile viewports |

---

## Quick Start / Developer Onboarding

Follow these steps to set up, develop, test, and build RevPlay on any development machine.

### 1. Clone the Repository

```bash
git clone https://github.com/Bennyvenkat06/rev_play.git
cd rev_play
```

### 2. Install Dependencies

RevPlay uses npm as its primary package manager. Run clean install using the locked dependencies:

```bash
# Clean, deterministic installation with npm:
npm ci

# Or standard install:
npm install

# Alternatively, if using pnpm:
pnpm install --frozen-lockfile
```

### 3. Environment Configuration

RevPlay is an offline-first client application. It requires **no external API keys, database credentials, or third-party secrets** for standard operation. All student progress is stored locally in the browser's `localStorage`.

An example configuration file is provided:

```bash
# Optional: create a local environment configuration
cp .env.example .env
```

Available environment options in `.env`:
- `VITE_APP_TITLE`: Application browser title (default: `RevPlay - Gamified C Programming Revision`).
- `VITE_PORT`: Development server port (default: `5173`).
- `VITE_HOST`: Development server host (default: `localhost`).
- `VITE_DEFAULT_SOUND_ENABLED`: Default state for sound effects (default: `true`).

### 4. Start Development Server

```bash
npm run dev
```

The application will start immediately at `http://localhost:5173`. Open this URL in your browser to verify the interactive hero and homepage.

---

## Available Commands

| Command | Action | Purpose |
|---|---|---|
| `npm run dev` | `vite` | Starts local hot-reloading development server on port 5173 |
| `npm run build` | `tsc && vite build` | Runs TypeScript compilation and generates production bundles in `dist/` |
| `npm run preview` | `vite preview` | Previews the production build locally |
| `npm run typecheck` | `tsc --noEmit` | Validates TypeScript types across the entire codebase without emitting JS |
| `npm test` | `tsc --noEmit && ...` | Runs TypeScript check, progress logic unit tests, and DOCX generation tests |
| `npm run test:logic` | `node scratch/test_progress_logic.cjs` | Runs pure-function unit tests for XP, stars, streak, and level calculation |
| `npm run test:docx` | `node scratch/test_docx_generation.cjs` | Tests real Office Open XML document generation with the `docx` library |

---

## Dependency Inventory

All dependencies in RevPlay are strictly curated to prevent bloat and maintain high performance across mobile and desktop devices.

### Production Dependencies (`dependencies`)

| Package | Version | Justification / Role |
|---|---|---|
| `react` | `^18.3.1` | Core reactive UI component architecture |
| `react-dom` | `^18.3.1` | DOM renderer for React web components |
| `lucide-react` | `^0.475.0` | Accessible, lightweight SVG icon system (no emoji as icons) |
| `canvas-confetti` | `^1.9.4` | Milestone celebration particles for stage completions and boss wins |
| `lenis` | `^1.3.27` | Smooth scrolling engine (disabled under `prefers-reduced-motion`) |
| `docx` | `^9.15.0` | Generates genuine Office Open XML (`.docx`) files for revision notes |
| `clsx` | `^2.1.1` | Utility for conditionally constructing `className` strings |
| `tailwind-merge` | `^2.6.0` | Utility to safely merge Tailwind CSS classes without style conflicts |
| `scheduler` | `^0.28.0` | Cooperative task scheduling for React concurrent features |

### Development Dependencies (`devDependencies`)

| Package | Version | Justification / Role |
|---|---|---|
| `vite` | `^6.0.1` | Next-generation fast frontend tooling and dev server |
| `@vitejs/plugin-react` | `^4.3.4` | Enables Fast Refresh with Babel/esbuild in Vite |
| `typescript` | `^5.6.3` | Strict static typing across all components, models, and game logic |
| `tailwindcss` | `^3.4.17` | Utility-first CSS framework mapped to token design system |
| `postcss` | `^8.4.49` | Tool for transforming CSS with plugins |
| `autoprefixer` | `^10.4.20` | PostCSS plugin to parse CSS and add vendor prefixes |
| `@types/react` | `^18.3.12` | TypeScript definitions for React |
| `@types/react-dom` | `^18.3.1` | TypeScript definitions for React DOM |
| `@types/node` | `^22.10.1` | TypeScript definitions for Node.js runtimes |
| `@types/canvas-confetti` | `^1.9.0` | TypeScript definitions for Canvas Confetti |

---

## Project Architecture & Directory Structure

```
rev_play/
├── src/
│   ├── components/
│   │   ├── coverage/       # Coverage matrix & syllabus completion tracker
│   │   ├── dashboard/      # World map, stats header, mistakes review modal
│   │   ├── home/           # Cursor-reactive hero, headline typewriter, overview
│   │   ├── intro/          # 4-second cinematic intro with skip/reduced-motion
│   │   ├── lab/            # CS107ES laboratory practice & challenge arenas
│   │   ├── layout/         # Sticky navbar with 2px scroll progress bar & footer
│   │   ├── notes/          # Revision notes library with DOCX & TXT download
│   │   ├── results/        # Stage completion modal with earned stars & XP count-up
│   │   ├── simulation/     # Visual step-through execution trace panel (Prev/Next/Play)
│   │   └── theory/         # CS103ES theory practice & challenge arenas
│   ├── data/               # Course syllabus, games registry, revision notes content
│   ├── games/              # Unit 1 to Unit 5 interactive learning games
│   ├── types/              # TypeScript interface definitions (progress, syllabus, games)
│   └── utils/              # Sound manager, localStorage persistence, DOCX generators
├── docs/                   # Motion implementation matrix and architectural guides
├── scratch/                # Verification tests, automated audits, screenshot suite
├── index.html              # HTML entry point with metadata and fonts
├── package.json            # Manifest of scripts and dependencies
├── package-lock.json       # Exact lockfile for reproducible npm installs
├── pnpm-lock.yaml          # Exact lockfile for reproducible pnpm installs
├── tailwind.config.js      # Design token mappings (background, surface, primary, brand)
├── tsconfig.json           # Strict TypeScript compiler configuration
└── vite.config.ts          # Vite build and plugin configurations
```

---

## Truthfulness & Educational Integrity (AGENTS.md)

1. **No Fake Compilers**: RevPlay does not pretend to compile arbitrary C code in the browser. Interactive challenges use stored, author-verified models: *Predict the Output*, *Bug Hunt*, and *Will It Compile?*.
2. **Deterministic Step Traces**: Every simulation stepper displays verified transitions where the highlighted source line, variable values, and memory layout strictly agree.
3. **No Fake Data**: No simulated global leaderboards or fake users. All student stats, XP, streaks, and stars represent authentic local achievements stored securely on the user's device (`localStorage`).
4. **Authentic DOCX Exports**: Revision notes generate valid Microsoft Word `.docx` documents via the `docx` library with fallback to `.txt`.

---

## Building for Production

To produce an optimized production bundle:

```bash
npm run build
```

This compiles TypeScript (`tsc`) and bundles optimized static assets into the `dist/` directory. You can preview the production build locally with:

```bash
npm run preview
```

---

## Contributing & Code Quality

Before opening a pull request or submitting changes:
1. Run `npm run typecheck` to ensure there are no TypeScript compiler errors.
2. Run `npm test` to verify progress logic and document generation tests pass.
3. Test layout responsiveness at `360px`, `390px`, `768px`, and `1280px`.
4. Ensure `prefers-reduced-motion` accessibility preferences are respected.

