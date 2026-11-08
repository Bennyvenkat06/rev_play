# RevPlay — agent rules

Gamified revision site for first-year B.Tech CSE students learning C (JNTUH R25: CS103ES theory, CS107ES lab).
Audience: first-years, mixed confidence, mostly on phones. It must feel like a game that makes them better at C, not like academic software.

## Stack (do not change without asking)
React 18, TypeScript, Vite 6, Tailwind 3.4, lucide-react, canvas-confetti, clsx, tailwind-merge, lenis, docx.
Do not add a dependency without stating what it replaces or enables and why CSS/existing libs cannot do it.

## How to work
1. Before changing anything, read the repo structure and report what you found. Do not assume file paths.
2. One change per task. Do not refactor unrelated files.
3. After each change run `npm run build` and fix every TypeScript error.
4. Verify behaviour in the browser at 390px and 1280px widths. State exactly what you clicked and what happened.
5. Never say a feature works unless you tested it. If something is decorative or unfinished, say so plainly.
6. If a request is ambiguous, ask one short question instead of guessing.

## Truthfulness rules (hard)
- No fake data: no fake leaderboard, fake users, fake "Accepted" verdicts, or invented statistics.
- There is no C compiler in this project. Do not add a Run/Submit button that pretends to compile. Use "Predict the output", "Fix the bug" and "Will it compile?" formats that are graded by stored answers.
- Every C snippet shown must be valid C, and every shown output must be exactly what that code prints. If unsure, say so and flag the item instead of guessing.
- Do not invent previous-year questions or label anything "PYQ". Extra practice is labelled "Extra practice". Official syllabus claims only from material the owner supplies.
- Progress is stored in localStorage. The UI must say "saved on this device", never imply cloud sync.
- DOCX downloads must be real files generated with the `docx` library, never renamed TXT/HTML.

## Game rules
Core loop on every screen: Challenge -> Action -> Feedback -> Reward -> Next step.
- XP is awarded once per question id. Replaying a completed question never awards XP again.
- Wrong answers never deduct XP. Hints cost stars, not XP.
- Stars per stage: 1 = completed, 2 = no hints used, 3 = first-try correct.
- After EVERY answer, right or wrong, show a feedback panel with a step-through trace (Prev / Next / Replay). The highlighted source line, variable values and any diagram must always agree.
- "Restart" resets all progress and must be tested.
- All progress logic lives in one module of pure functions (award XP, record attempt, compute stars, reset) so it can be unit tested. UI components never mutate progress directly.
- Failure paths are designed: wrong answer, empty state, first launch, reset.

## Design tokens (single source of truth: CSS variables, mapped in tailwind.config)
| Role | Value |
|---|---|
| background | #070A12 |
| surface | #0D1320 |
| line | #27334B |
| text | #F4F6FC |
| muted | #8F9DB4 |
| primary (actions) | #4C84FF |
| brand / XP | #9B6DFF |
| progress | #54E0E2 |
| correct | #5BE0A0 |
| wrong | #FF7D73 |
| reward | #C4F36B |

Never hard-code colours in components. Use tokens only.
Practice mode and Challenge mode share these tokens; Challenge swaps the accent variables and uses a denser layout via a `data-mode` attribute on the root.

## Visual rules
- One glowing element per screen. If everything glows, nothing stands out.
- At most one gradient headline per page. No decorative grid or particle background behind content.
- Spacing scale 8 / 16 / 24 / 32. Radius 8 / 14 / 22.
- Text sizes: body 16px, secondary 14px, captions never below 12px. Contrast at least 4.5:1 for text.
- Icons from lucide-react only. No emoji as icons.
- The "JNTUH R25" label appears at most once per page. Course codes live inside region/lab pages, not in the main navigation.
- One primary action per screen.

## Motion rules
- Animate transform and opacity only. Ordinary transitions 150–350 ms. Never block interaction for decoration.
- Honour `prefers-reduced-motion`: replace movement with instant or fade-only changes.
- Do not animate a layout that is still broken. Fix layout first.
- Sound is optional and off by default. Correct/wrong must also be shown visually and with text.
- lenis smooth scroll must be disabled under reduced motion and must never hijack nested scroll areas (code blocks, panels). If it causes any problem, remove it.

## Responsive and accessibility
- Mobile-first. Test at 360, 390, 768 and 1280 px. No horizontal page scroll.
- Under 768px the main navigation becomes a bottom tab bar. Touch targets at least 44px.
- Code blocks scroll inside their own container.
- Visible `:focus-visible` states, keyboard operable controls, labelled buttons, no colour-only feedback, no hover-only information.
- Browser back button must work: use hash routing for screens (ask before adding a router dependency).

## Definition of done (a task is not finished until all are true)
- `npm run build` passes with no TypeScript errors.
- Checked at 390px and 1280px.
- Works with keyboard only.
- Works with reduced motion on.
- Reload keeps progress; Restart clears it; no double XP.
- No placeholder text, dead buttons or fake data left on the screen.



RevPlay — agent rules

This is the single rules file for the repo. If any older rule file or comment disagrees with this one, this one wins (including the old "preserve the existing look" idea: the tokens below replace the old styling).

What this is

RevPlay turns revising C programming into a game. Players are first-year students, mostly on phones. The goal is simple: learning C should be more fun than reading notes. Players explore, make decisions, see consequences, get things wrong safely, understand why, and want to come back.

Judge every decision with three questions: Is it fun? Is it clear? Is it true?

Two modes with genuinely different flows (not a colour swap):

Practice: explore and learn. Untimed, hints, explanations, replay, no pressure.
Challenge: solve cold. Scored, optional timer, boss stages, no explanation until after you answer.

Five regions of C: Silicon Plains (basics, decisions, loops), Pointer Peaks (functions, pointers), Array Archipelago (arrays, strings), Recursive Abyss (recursion, structures, unions), File Citadel (files, searching, sorting).

No university names, regulation names or course codes in the UI. One optional "based on the R25 C syllabus" line in About/footer is fine. Never present content as "official" or "previous-year" unless the owner supplied the source. Extra practice is just practice.

Stack (do not change without asking)

React 18, TypeScript, Vite 6, Tailwind 3.4, lucide-react, canvas-confetti, clsx, tailwind-merge, lenis, docx. No new dependency without saying what it enables and why CSS or the existing libraries cannot do it. Use the repo's existing package manager and lockfile; never mix npm/pnpm/yarn.

How to work
Before changing anything: inspect the repo, run git status, preserve all user changes. Never reset, clean, force-push or discard work. Do not scaffold or recreate the app.
Name the smallest safe change and the files you expect to touch. One change per task; no opportunistic rewrites.
For version-sensitive APIs, check the installed version and current official docs first.
While working run focused checks (npx tsc --noEmit, unit tests). Run one full npm run build at the end, not after every edit.
Never invent test results, screenshots, browser observations or build success.
Ask one short question when a request is ambiguous instead of guessing.
Finish every task with a report: exact files changed; tests actually run and results; viewport widths actually tested; what was not tested or is unfinished; the real build result; remaining risks.
Truthfulness (hard rules)
No fake data: no fake leaderboard, fake players, fake "Accepted" verdicts, invented statistics.
There is no C compiler in this project yet. Do not add a Run/Submit button that pretends to compile. Use formats graded from stored answers: Predict the Output, Bug Hunt, Will It Compile?, fill-the-gap, ordering and drag puzzles.
A visual simulation is not a compiler. Only show a step trace that is authored or generated from a verified model, and never claim arbitrary code was executed.
Progress lives in localStorage. The UI says "saved on this device" and never implies cloud sync or global rankings.
DOCX downloads must be real Office Open XML generated with the docx library, tested, with a TXT fallback. Never claim export success if generation fails. Notes on screen and in the export come from one source of content.
If something is decorative or unfinished, label it or remove it. No dead buttons or placeholder text.
C correctness (content must be true)
Every C snippet is valid C (state the standard, e.g. C11, where it matters) and every shown output is exactly what that code prints. If unsure, flag the item; do not guess.
Do not show a "deterministic output" for undefined or implementation-defined behaviour; teach it as undefined instead.
|| and && short-circuit. Pointer arithmetic is scaled by the pointed-to type. Array names are not pointers. Ordinary variables are not CPU registers.
Memory addresses, type sizes, padding, endianness and union layouts are shown as "illustrative, platform-dependent".
Test ordinary, boundary and invalid-input cases for every question.
Game rules

Core loop on every screen: Challenge -> Action -> Feedback -> Reward -> Next step. Every game needs a goal, a decision, a visible consequence, a way to recover, and a real finish state.

XP is awarded once per question id. Retrying never re-awards. Guard against double clicks, page refresh and replaying the result animation.
Wrong answers never deduct XP. Hints cost stars, not XP.
Stars per stage: 1 = completed, 2 = no hints, 3 = first-try correct.
After EVERY answer, right or wrong, show the selected answer, the correct answer, and an explanation panel with step-through trace (Prev / Next / Play / Replay / Reset) when the question supports one. Never fake a trace for question types that cannot support it. Source line, variable values and diagram must always agree.
A failed Challenge links to the Practice game that teaches the missing idea, then returns to the challenge.
Mistake Vault: wrong answers are saved and come back as a Revenge Round.
Streaks are forgiving (one freeze day). No lives, no hearts, no shaming.
All progress logic lives in one module of pure functions (award XP, record attempt, compute stars, reset) with unit tests. Components never mutate progress directly.
Design failure paths: wrong answer, empty state, first launch, reset, offline.
"Restart" resets everything and must be tested.
Game feel
Every tap gets a visible response in under 100 ms (press, pulse, state change).
Reward moments are short and earned: XP count-up, star pop, confetti only for stage completion and boss wins. Not on every click.
Progress is always visible: HUD (level ring, XP bar, streak) on every screen.
Sound is optional, off by default, never the only signal. Correct/wrong is always shown with colour, icon and text.
Each C concept gets a visual metaphor first (pointers = arrows between boxes, arrays = slots in a row, recursion = a growing stack of cards). Text explains the picture, not the other way round.
Explanation order

In every explanation panel use this order: (1) a one-line analogy, (2) the picture or trace, (3) the technical term, (4) the real C program. Short. No lectures.

Tone and copy

Friendly senior, not exam hall. Second person, short sentences, light humour, never mocking. Wrong answer: "Close. Here is what C actually did." Not "Incorrect."

Design tokens (single source: CSS variables, mapped in tailwind.config; never hard-code colours)
Role	Value
background	
#070A12
surface	
#0D1320
line	
#27334B
text	
#F4F6FC
muted	
#8F9DB4
primary (actions)	
#4C84FF
brand / XP	
#9B6DFF
progress	
#54E0E2
correct	
#5BE0A0
wrong	
#FF7D73
reward	
#C4F36B

Practice and Challenge share these tokens. data-mode="challenge" on the root switches the primary action to brand violet and tightens density. It adds no new colours.

Visual rules
One glowing element per screen. If everything glows, nothing stands out.
At most one gradient headline per page. No decorative grid or particle background behind content.
Glass/blur only on the sticky navbar and overlays.
Spacing 8 / 16 / 24 / 32. Radius 8 / 14 / 22.
Text: body 16px, secondary 14px, captions never below 12px, contrast at least 4.5:1.
Icons from lucide-react only, no emoji as icons.
One primary action per screen.
Preserve existing working features: sticky navbar and the page scroll-progress indicator.
Motion rules
Animate transform and opacity. Ordinary transitions 150–350 ms. Never block interaction for decoration; an animation must never change a game result.
Intro: once, 4 seconds or less, one progress fill that never loops or reverses, with a Skip button. Reduced-motion users get a short fade.
Honour prefers-reduced-motion everywhere; essential information must work without animation.
lenis smooth scroll must be off for reduced motion and must never hijack nested scroll areas (code blocks, panels). If it causes any trouble, remove it.
Responsive and accessibility
Mobile-first. Test at 360, 390, 768 and 1280 px. No horizontal page scroll; code scrolls inside its own container.
Under 768px the main navigation is a bottom tab bar: Home, Realm, Lab, Notes, Me. Touch targets at least 44px.
Visible :focus-visible, full keyboard operation, labelled controls, no colour-only feedback, no hover-only information, proper focus handling in modals.
Browser Back must work: hash routing for screens (ask before adding a router package).
Security (when a real compiler is added later)

Never run user C code in the browser or in an unrestricted server process. Use a separate, isolated execution service with time, memory and output limits and no network. Keep API keys, hidden tests and reference solutions server-side, never in source, env files committed to git, localStorage or the bundle. Browser-stored XP is not trusted for any global ranking. Until that exists, nothing in the UI may claim real compilation.

Priorities when rules conflict
Preserve the working app and the user's data.
C correctness and honesty.
Fun, clear game feel that genuinely works.
Accessibility and responsive behaviour.
Visual polish and animation.
Optional extras.
Definition of done
Type check passes; final npm run build passes.
Checked at 390px and 1280px.
Works with keyboard only and with reduced motion on.
Reload keeps progress, Restart clears it, no double XP.
No placeholder text, dead buttons or fake data on screen.
The end-of-task report (see "How to work") is included.