# RevPlay Master Motion Implementation Matrix

**Specification Source:** UI Site Magic Workshop (22 Animation Categories) & AGENTS.md  
**Status Legend:**
- `VERIFIED` — Tested and inspected in the browser.
- `IMPLEMENTED_NOT_TESTED` — Code implemented, pending browser verification.
- `PARTIALLY_IMPLEMENTED` — Partial functionality active.
- `NOT_IMPLEMENTED` — Scheduled for Task 2+.
- `BLOCKED` — Blocked by dependency or architecture constraint.

---

| ID | Animation Type | Suitable Page / Component | Actual Implementation | User Trigger | Reduced-Motion Fallback | Test Result |
|:--:|---|---|---|---|---|:---:|
| **00A** | **Anti-Gravity Pointer-Responsive Background** | `HomePage.tsx` / `HeroBackground.tsx` | Continuous atmospheric particle canvas spanning the hero background with floating ambient drift, soft sinusoidal twinkling, lerp-inertia cursor deflection/repulsion field, and fading sparkle trails. | Pointer movement across hero / ambient idle | Static starfield distribution without motion; zero RAF loop | **VERIFIED** |
| **00B** | **Headline Typewriter Sequence** | `HomePage.tsx` / `HeroHeadline.tsx` | Post-intro sequential typewriter animation: reveals visible traveling caret, types "Think in Code." (Line 1), pauses, moves to Line 2, types "Play the Logic." with cyan/violet gradient, blinks caret, and settles smoothly. | Intro completion / Skip action | Instant full headline rendering without character typing | **VERIFIED** |
| **01** | Animated Gradient Background | Hero visual container / Section headers | Subtle shift in ambient radial gradients using CSS transform/opacity. | Ambient / Auto | Static solid surface token | `NOT_IMPLEMENTED` |
| **02** | Floating Gradient Orbs | Hero visual container (`HeroField.tsx`) | 2 restrained orbital gradient shapes with slow sinusoidal keyframe movement. | Ambient | Static opacity without motion | `NOT_IMPLEMENTED` |
| **03** | Animated Grid / Particles | Contained simulation areas only (no text bg) | Structured memory grid dots within contained C simulation containers. | Ambient / Simulation active | Static memory grid lines | `NOT_IMPLEMENTED` |
| **04** | Gradient Text | `HomePage.tsx` (Single headline per page) | `bg-clip-text text-transparent bg-gradient-to-r from-primary to-brand` | Static display | Plain primary solid text | **VERIFIED** |
| **05** | Fade-in + Slide-up | Section introductions, `InteractiveExecutionPanel` | `animate-in fade-in slide-in-from-top-3 duration-300` | Component mount / answer submit | Instant appearance (`fade-in` only, no translateY) | **VERIFIED** |
| **06** | Staggered Entrance | Topic cards, syllabus units grid | Cascading entrance delay using CSS `animation-delay` increments. | Unit change / Page navigation | Instant rendering without delays | `NOT_IMPLEMENTED` |
| **07** | Button Hover | CTAs, Simulation controls, Run/Submit | `transition-all active:scale-95 hover:bg-primary/90` with visible `:focus-visible` | Mouse hover / Keyboard focus | Instant border/background highlight without scale | **VERIFIED** |
| **08** | Card Lift + Shadow | Topic cards, Mission cards, `TheorySection.tsx` | `.card-lift`: `transform: translateY(-2px)` and opacity border enhancement | Mouse hover / Keyboard focus | Border color highlight without vertical lift | **VERIFIED** |
| **09** | Image Zoom + Overlay | Visual resource cards, Concept previews | Sub-element scale (`scale-102`) with contained overflow. | Card hover | Static preview with border change | `NOT_IMPLEMENTED` |
| **10** | Underline + Icon Movement | Navigation links, Action buttons (`ArrowRight`) | `group-hover:translate-x-1 transition-transform` | Mouse hover / Focus | Underline appearance without icon translation | **VERIFIED** |
| **11** | Scroll Reveal | Long syllabus pages, Revision notes sections | `IntersectionObserver` fading elements in as they enter viewport. | Page scroll | All sections immediately visible (opacity 1) | `NOT_IMPLEMENTED` |
| **12** | Scroll Progress Bar | Global sticky header (`Navbar.tsx`) | Top fixed 2px bar updating width `0% -> 100%` based on `window.scrollY`. | Window scroll | Standard stationary reading indicator | **VERIFIED** |
| **13** | Sticky Navigation Scroll State | `Navbar.tsx` | `sticky top-0 z-40 backdrop-blur-md bg-surface/90 border-b border-line` | Window scroll | Standard static/sticky bar without blur effect | **VERIFIED** |
| **14** | Parallax | Hero field floating nodes (`HeroField.tsx`) | Depth-weighted pointer offsets (`factor = 0.05` to `0.15`). | Pointer movement | Elements remain fixed at initial orbital coordinates | **VERIFIED** |
| **15** | Animated Tabs / Filters | Mode Switcher (Practice / Challenge) | Smooth background indicator slide & color swap (`bg-cyan-600` / `bg-indigo-600`). | Tab click / Keyboard switch | Instant tab change without transition | **VERIFIED** |
| **16** | Accordion Animation | `InteractiveExecutionPanel.tsx`, Hints | Chevron rotation `180deg` with smooth body height transition. | Header click / Key press | Instant display toggle (no height animation) | **VERIFIED** |
| **17** | Modal / Mobile Drawer | `Navbar.tsx` mobile drawer, `RevisionNotesModal` | Slide-in drawer with backdrop fade and trapped keyboard focus. | Hamburger toggle / Notes button | Instant modal popover with focus trap | **VERIFIED** |
| **18** | Loading / Success Feedback | DOCX export, Answer submission | Spinner animation during generation; instant green checkmark and sound on success. | Export / Submit action | Static text "Saved" / "Done" | **VERIFIED** |
| **19** | 3D Card Tilt | Featured experience showcase card | Subtly tilted card with restrained `rotateX` / `rotateY` (`max 6deg`). | Pointer hover over showcase card | Flat hover lift or static state | `NOT_IMPLEMENTED` |
| **20** | Mask / Clip-path Reveal | Hero field reveal / Diagnostic code lens | Opacity/transform-based reveal overlay mask. | Page mount / Mode switch | Direct instant visibility | `NOT_IMPLEMENTED` |
| **21** | Scroll-linked Animation | Syllabus journey path / Learning roadmap | Path drawing or dot traversal linked to scroll progress. | Scroll through syllabus world | Pre-filled complete journey line | `NOT_IMPLEMENTED` |
| **22** | Page / View Transition | View transitions between Home, Theory, Lab | Fade and subtle horizontal transform on hash route change. | Navigation change | Instant view replacement | `NOT_IMPLEMENTED` |

---

## Architecture & Motion Compliance Rules (AGENTS.md)
1. **Transform and Opacity Only:** Never animate width, height, top, left, margins, blur filters, or heavy box-shadows.
2. **Timing Scale:** 150ms – 350ms for micro-interactions; continuous animations must use efficient `requestAnimationFrame` with idle auto-canceling.
3. **One Glow Element Per Screen:** Single glowing element constraint enforced (`glow-primary` / central C focal object).
4. **Accessible Fallbacks:** Every effect must honor `prefers-reduced-motion: reduce`.

