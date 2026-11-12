# RevPlay — The Revised Master Teaching Architecture

> **An adaptive, compiler-first, gamified C programming learning platform for first-year B.Tech CSE students (JNTUH R25).**
> 
> *The objective is not to make students memorize C programming. The objective is to make students understand how a computer thinks, become comfortable solving problems, and develop the confidence to write, compile, debug and complete programs independently.*

---

## Executive Summary & Guiding Principles

This architecture combines three core responsibilities:
1. **A computer science educator** who understands cognitive load, mental models, and how beginners learn to program.
2. **A game designer** who understands reward loops, agency, meaningful choices, and intrinsic motivation.
3. **A curriculum architect** who ensures every challenge maps to the official university syllabus (JNTUH R25: CS105ES/CS103ES Theory and CS107ES Lab) and develops real, transferable engineering competence.

### Synthesis of Workshop Principles with C Pedagogy

From modern iterative development principles (as articulated in the *UI Site Magic Vibe Coding Workshop*), we derive our core operational philosophy:

| Workshop Principle | RevPlay Programming Application |
|---|---|
| **Describe → Generate → Preview → Test → Refine** | **Predict → Code → Compile → Execute → Debug → Improve** |
| **Build in phases** | Teach concepts in progressively more demanding stages |
| **Explain → Show → Refine** | Explain → Demonstrate → Trace → Practice |
| **Every feature must be visible, usable and tested** | Every coding task must have actual compiler-backed verification |
| **One focused change per prompt** | One new programming concept at a time |
| **Save working checkpoints** | Preserve working code versions and allow safe rollback |
| **Judge the working result, not the screenshot** | Judge actual programming understanding, not superficial lesson completion |

> [!IMPORTANT]
> **Core Innovation:** Do not organize RevPlay as a static textbook divided into five dry units. Organize it as a sequence of discoveries, skills, missions, and increasingly independent programming achievements, while keeping the official five-unit university structure visible and fully compliant throughout.

---

## PART I — What the Research Tells Us About Teaching Beginners

### 1. Why Students Lose Interest in Programming

Novices struggle with programming not due to a lack of intelligence or interest, but because conventional curriculum design fails to bridge the gap between abstract syntax and concrete program execution.

#### 1.1 The Theory-Before-Purpose Problem ("Numbers and Strings")
Beginners frequently report feeling trapped in abstract loops: learning syntax without seeing what it builds.
* **The Antidote:** Ground every concept in a concrete, relatable problem immediately. Instead of ten disconnected arithmetic drills, build an evolving mini-system (e.g., student score calculator: input marks → calculate total/average → evaluate pass/fail grade → find top mark → format report).

#### 1.2 The Tutorial-Following Trap ("Tutorial Hell")
Students can often follow a step-by-step tutorial or recognize code, but freeze when presented with a blank editor.
* **The Antidote: The Independence Ladder**
  Every concept must systematically fade scaffolding through seven distinct stages:
  1. **Watch:** Observe a working program and comprehend its overall goal.
  2. **Predict:** Forecast program output before execution.
  3. **Investigate:** Step through line-by-line state changes.
  4. **Modify:** Change specific parameters or logic and observe consequences.
  5. **Complete:** Fill in missing critical expressions or statements (faded worked examples).
  6. **Construct:** Rebuild or assemble solutions with partial guidance (Parsons problems).
  7. **Create:** Solve an unfamiliar problem completely from scratch.

#### 1.3 The Jargon and Abstraction Barrier
Introducing pointers with multi-tier formal definitions overwhelms cognitive working memory.
* **The Antidote:** Visual mental models first, formal terminology second:
  - A variable has a **name** and a **value**.
  - A variable occupies physical **storage (bytes)** in memory.
  - Every storage byte has a numeric **address**.
  - A **pointer** is simply a variable whose value is an address.
  - **Dereferencing** (`*p`) simply means following the arrow to the target object.

#### 1.4 Blank-Editor Anxiety
Jumping directly from conceptual theory to blank text editors triggers cognitive overload.
* **The Antidote:** Intermediate puzzle formats (Parsons code ordering, fill-in-the-gap, spot-the-bug) bridge comprehension and independent synthesis.

---

### 2. Research-Backed Teaching Methodologies

RevPlay synthesizes proven computing education research into its core instructional engine:

```
┌─────────────────────────────────────────────────────────────┐
│                      PRIMM FRAMEWORK                        │
│                                                             │
│   [ Predict ] ──> [ Run ] ──> [ Investigate ] ──> [ Modify ]│
│         │                                             │     │
│         └───────────────────> [ Make ] <──────────────┘     │
└─────────────────────────────────────────────────────────────┘
```

#### 2.1 PRIMM (Predict, Run, Investigate, Modify, Make)
- **Predict:** Students inspect a snippet and forecast standard output before execution.
- **Run:** The code is compiled and executed in a real environment to confirm or disprove expectations.
- **Investigate:** Line-by-line simulation trace highlights variables, stack frames, and control branches.
- **Modify:** Students alter constants, conditions, or loop updates to observe changes in behavior.
- **Make:** Students write a new solution based on the investigated concept.

#### 2.2 Faded Worked Examples
Cognitive load research demonstrates that novice learners develop problem-solving schema faster when studying worked solutions with progressively faded guidance:
- **Level A (Complete Example):** Fully implemented program with step-by-step structural explanation.
- **Level B (Guided Completion):** Program provided with the loop condition or update removed.
- **Level C (Partial Implementation):** I/O harness provided; core algorithm logic left blank.
- **Level D (Independent Challenge):** Blank editor with constraints, sample I/O, and test cases.

#### 2.3 Parsons Problems (Code Reordering)
Students arrange shuffled code blocks into a syntactically and logically correct program. This eliminates syntax friction while teaching program flow, block nesting, and scope.

#### 2.4 Distributed Retrieval Practice & Spaced Repetition
Concepts are systematically reintroduced at escalating intervals:
- **Same-day:** Immediate exit recall challenge.
- **Day 1:** Output prediction on a slight variation.
- **Day 3:** Debugging an intentional syntax/logic flaw.
- **Day 7:** Integrating the concept into a multi-part assignment.
- **Day 14+:** Capstone/boss problem requiring the concept alongside newer topics.

#### 2.5 Dual Coding (Visual & Verbal Models)
Every abstract C construct is paired with an authoritative visual metaphor:
- Pointers = Labeled boxes with arrows pointing to target memory cells.
- Arrays = Fixed-length consecutive row of indexed lockers.
- Call Stack = Stack of physical trays added on call and popped on return.
- Recursion = Nested Russian dolls unwinding back to the base case.

---

### 3. Evidence-Based Gamification

Gamification research in computer science education shows that superficial points and public leaderboards often demotivate struggling learners. Conversely, **clear competency progression, mastery milestones, and safe failure loops** significantly improve retention and achievement.

| Mechanic | RevPlay Role | Educational Impact |
|---|---|---|
| **Skill Levels (1–13)** | Measures authentic programming capability | High — Clear sense of mastery |
| **Missions** | Granular learning objectives per topic | High — Breaks intimidation |
| **Stars (1–3)** | Quality of completion (hints used, attempts) | High — Encourages first-try diligence |
| **Boss Challenges** | Multi-concept integration trials | Very High — Validates true competence |
| **Mistake Vault** | Auto-saves incorrect concepts for targeted review | Very High — Converts failure into progress |
| **Revenge Rounds** | Retesting failed concepts with new inputs | Very High — Spaced mastery verification |
| **XP Rewards** | Earned once per unique challenge | Medium — Prevents grinding; rewards learning |
| **Streaks** | Consistency tracker (with freeze protections) | Medium — Builds daily habit |
| **Public Leaderboards** | Optional, opt-in only | Low — Avoids shaming novices |

---

## PART II — The RevPlay Teaching Philosophy

### 4. The Central Loop: DISCOVER → UNDERSTAND → EXPERIMENT → BUILD → MASTER

```mermaid
flowchart LR
    A["1. DISCOVER<br/>(Real-World Hook)"] --> B["2. UNDERSTAND<br/>(Visual Mental Model)"]
    B --> C["3. EXPERIMENT<br/>(Predict & Run)"]
    C --> D["4. BUILD<br/>(Faded Scaffolding)"]
    D --> E["5. MASTER<br/>(Independent Coding)"]
```

#### 4.1 The First 30 Seconds of Every Lesson
Never start with dry syntax declarations:
- ❌ *"Today we will study integer variables and formatting specifiers in C."*
- ✅ *"Can you make a computer remember a player's score? Look at this code. If the score is 100 and we add 50, where does the 100 go? Let's compile it and see."*

#### 4.2 Three Adaptive Difficulty Pathways
Every topic offers three adaptive entry points based on prior diagnostics:
1. **Path A (Explorer):** Plain-language analogies, visual step-throughs, Parsons ordering, guided completion.
2. **Path B (Practitioner):** Code prediction, debugging exercises, partial templates, test-driven validation.
3. **Path C (Master):** Cold specifications, boundary-case constraints, efficiency discussions, boss challenges.

---

## PART III — The Master Curriculum Structure

### 5. Academic Layer vs. Teaching Layer

To ensure 100% university compliance without sacrificing modern pedagogical flow, RevPlay uses a dual-layer curriculum model:
- **Academic Layer (Authoritative):** Preserves the official JNTUH R25 course structures (CS105ES/CS103ES Theory: 5 Units; CS107ES Lab: 6 Categories, 25 Experiments).
- **Teaching Layer (Experiential):** Organizes the journey into 7 Progressive Stages (Stage 0 to Stage 6) with granular missions, boss battles, and fading guidance.

---

### 6. The 7-Stage Learning Map

```
Stage 0: First Steps (Foundations & Compiler Comfort)
   │
Stage 1: Speak the Language of C (Unit I — Basics, Expressions, Decisions, Loops)
   │
Stage 2: Think Like a Programmer (Unit II — Functions, Scope, Pointers)
   │
Stage 3: Control Collections of Data (Unit III — Arrays, 2D Matrices, Strings)
   │
Stage 4: Understand Memory & Execution (Unit IV — Recursion, Call Stacks, Structures, Unions)
   │
Stage 5: Work with Persistent Data (Unit V — File I/O, Linear/Binary Search, Bubble/Select/Insert Sort)
   │
Stage 6: The Final Trial (Integrated Multi-Topic Capstone Trials)
```

---

### 7. Stage 0 — The Programmer's First Steps (Prerequisite Stage)
*Eliminates the beginner barrier before entering the formal university syllabus.*

- **Mission 0.1: What is a Program?** Input, processing, output, instructions as recipes, source code vs. machine code.
- **Mission 0.2: Meet the C Compiler.** What a compiler actually does, compilation vs. execution, editing, standard output, demystifying compiler error messages.
- **Mission 0.3: Think Before You Code.** Problem decomposition, inputs/outputs identification, pseudocode, basic flowcharting.
- **Mission 0.4: Debugging is Normal.** Syntax errors vs. runtime errors vs. logical errors. Making mistakes is part of engineering.
- **Stage 0 Milestone:** Write, compile, and execute a custom greeting; intentionally trigger and diagnose a missing semicolon.

---

### 8. Stage 1 — Speak the Language of C (JNTUH Unit I)

- **Mission 1.1: Make the Computer Remember.** Variables, memory boxes, data types, identifiers, assignment operator.
- **Mission 1.2: Numbers and Types.** `int`, `float`, `double`, `char`, type conversion rules, platform-dependent sizes, format specifiers.
- **Mission 1.3: Talk to the Computer.** Formatted I/O (`printf`, `scanf`), address-of `&`, whitespace handling.
- **Mission 1.4: Calculations & Logic.** Arithmetic operators, precedence, parentheses, relational and logical operators (`&&`, `||`, `!`), short-circuit evaluation.
- **Mission 1.5: Making Decisions.** `if`, `if-else`, nested conditions, `switch-case` with fallthrough rules.
- **Mission 1.6: Repetition & Loops.** `while`, `for`, `do-while`, loop counters, accumulator patterns.
- **Mission 1.7: Why Loops Stop.** Loop bounds, off-by-one errors, loop termination invariants, nested iteration.
- **Mission 1.8: Algorithmic Thinking.** Flowcharts and pseudocode translated to working C logic.
- **Mission 1.9 (Unit I Boss Battle):** **The Smart Student Score System.** Multi-student score accumulator with average, grading ladder, and input bounds checking.

---

### 9. Stage 2 — Think Like a Programmer (JNTUH Unit II)

- **Mission 2.1: Why Functions Exist.** Modular decomposition, avoiding copy-paste code, structure charts.
- **Mission 2.2: Your First Function.** Function declarations (prototypes), definitions, calls, return values.
- **Mission 2.3: How Data Travels.** Pass-by-value, formal vs. actual parameters, local variable lifetimes, the call stack.
- **Mission 2.4: Meet Pointers.** Variables, memory cells, memory addresses, pointer declaration, address-of (`&`), dereference operator (`*`), `NULL` pointers.
- **Mission 2.5: Modifying Caller Data.** Simulating pass-by-reference using pointers, output parameters, the canonical `swap()` function.
- **Mission 2.6: The Standard Library.** Header files (`<math.h>`, `<stdlib.h>`), library contracts, documentation reading.
- **Mission 2.7 (Unit II Boss Battle):** **The Modular Engineering Calculator.** Reusable math functions utilizing output pointers for quotient/remainder calculation.

---

### 10. Stage 3 — Control Collections of Data (JNTUH Unit III)

- **Mission 3.1: Why One Variable Isn't Enough.** Array declaration, consecutive memory allocation, zero-based indexing, array bounds safety.
- **Mission 3.2: Navigating Arrays.** Traversal loops, calculating sum, average, min, max, and reversing in place.
- **Mission 3.3: Arrays & Functions.** Passing arrays to functions, array parameter decay to pointers, passing array size explicitly.
- **Mission 3.4: 2D Grids & Matrices.** Matrix declarations, row-major storage order, nested loops for matrix addition and multiplication.
- **Mission 3.5: Searching & Sorting Foundations.** Concept of linear search, elements swapping, comparison logic.
- **Mission 3.6: Character Sequences (Strings).** Character arrays, null-terminator byte (`'\0'`), string literals, bounded string input.
- **Mission 3.7: String Mastery.** `strlen`, `strcpy`, `strcat`, `strcmp`, ASCII character manipulation, searching characters.
- **Mission 3.8 (Unit III Boss Battle):** **The Student Record Processor.** Array of test scores and string name manipulation with search and validation.

---

### 11. Stage 4 — Understand Memory and Program Execution (JNTUH Unit IV)

- **Mission 4.1: Functions Calling Themselves.** Concept of recursion, base cases, recursive cases, infinite recursion risks.
- **Mission 4.2: Tracing the Call Stack.** Visualizing stack frame allocation, parameter preservation, and unwind phases for `factorial()`.
- **Mission 4.3: Recursive Problem Solving.** Fibonacci, sum of digits, GCD (Euclidean algorithm), recursion vs. iteration trade-offs.
- **Mission 4.4: Grouping Related Data (Structures).** Structure definitions (`struct`), members, member access (`.`), structure variables, structures in functions.
- **Mission 4.5: Shared Storage (Unions).** Union declaration, memory overlap, member overwriting, structures vs. unions comparison.
- **Mission 4.6 (Lab Extension): Dynamic Memory.** `malloc()`, `calloc()`, `free()`, checking for `NULL`, memory leaks, dangling pointers.
- **Mission 4.7 (Unit IV Boss Battle):** **The Structured Recursive Data Engine.** Recursive processing of structured student records with memory footprint inspection.

---

### 12. Stage 5 — Work with Real Data (JNTUH Unit V)

- **Mission 5.1: Persistent Storage.** File concepts, streams, `FILE*` pointer, opening and closing modes (`r`, `w`, `a`).
- **Mission 5.2: Text File Operations.** `fgetc`, `fputc`, `fgets`, `fputs`, `fprintf`, `fscanf`, error checking (`fopen` NULL check).
- **Mission 5.3: Binary File Operations.** `fread`, `fwrite`, `fseek`, `ftell`, `rewind`, binary record storage.
- **Mission 5.4: Searching Algorithms.** Linear search (unsorted data) vs. Binary search (sorted data prerequisite, divide-and-conquer).
- **Mission 5.5: Sorting Algorithms.** Bubble sort (adjacent swaps), Selection sort (finding minimum), Insertion sort (shifting into sorted partition).
- **Mission 5.6: Algorithm Efficiency Intuition.** Comparison count, swap count, best vs. worst case behavior.
- **Mission 5.7 (Unit V Boss Battle):** **The Student Data Management System.** Complete persistent CRUD record management with sorting and searching.

---

### 13. Stage 6 — The Final Trial (Capstone Mastery)

Multi-topic capstone engineering challenges:
- **Bronze Tier:** Single-concept deep application (e.g., matrix transposition & symmetry analyzer).
- **Silver Tier:** Combined topics (e.g., structured library inventory with binary search).
- **Gold Tier:** Full-stack C application (e.g., file-backed student gradebook with sorting, formatted DOCX/report generation, and error handling).

---

## PART IV — The Compiler-First Learning Interface

### 14. Integrated Compiler Experience

Every coding challenge integrates with a real compiler backend or deterministic execution model:

```
┌─────────────────────────────────────────────────────────────┐
│                       REVPLAY ARENA                         │
│                                                             │
│  ┌─────────────────────────┐  ┌──────────────────────────┐  │
│  │     Problem Mission     │  │     Live C Code Editor   │  │
│  │                         │  │                          │  │
│  │  Write a function to    │  │  #include <stdio.h>      │  │
│  │  reverse an array...    │  │  void reverse(...) {     │  │
│  └─────────────────────────┘  └──────────────────────────┘  │
│                                                             │
│  ┌─────────────────────────┐  ┌──────────────────────────┐  │
│  │  Visual Step Simulator  │  │   Actual Output / Test   │  │
│  │                         │  │                          │  │
│  │  [0x1000] -> [0x1004]   │  │  Expected: 5 4 3 2 1     │  │
│  │  Line 12: *p = temp     │  │  Actual:   5 4 3 2 1     │  │
│  └─────────────────────────┘  └──────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

#### 14.1 Practice Mode vs. Challenge Mode
- **Practice Mode:** Untimed, progressive hints (cost stars, never XP), line-by-line simulation trace stepper (Prev / Next / Replay), explanation panel.
- **Challenge Mode:** Timed, cold problem statements, hidden test cases, no explanation until submission is evaluated.

#### 14.2 Pedagogical Compiler Diagnostics
Never show a generic "Wrong Answer". Provide diagnostic guidance:
- Distinguish syntax errors from linker errors and runtime crashes.
- Point to the exact line number and provide a hint explaining what the compiler expected.
- *Strict Rule:* Never mock compiler output or fake an execution verdict.

---

## PART V — The 12-Part RevPlay Lesson Blueprint

### 15. Standardized Micro-Lesson Architecture

Every comprehensive topic follows this modular sequence:
1. **The Hook:** A surprising code output, relatable scenario, or logic puzzle.
2. **The Mission:** Clear statement of what the student will be able to build by the end.
3. **Prerequisite Check:** Fast diagnostic question verifying earlier required knowledge.
4. **Simple Explanation:** Plain-language introduction without academic jargon.
5. **Real-World Connection:** Where this exact construct is used in real software.
6. **Visual Model:** Memory layout, arrow pointer diagram, or execution trace.
7. **Worked Example:** Clean, standard-compliant C program demonstrating the concept.
8. **Predict & Investigate:** PRIMM prediction question before code execution.
9. **Guided Practice:** Faded worked example or Parsons ordering puzzle.
10. **Live Compiler Exercise:** Real code implementation with test case grading.
11. **Independent Challenge:** New problem requiring the same mental model without guidance.
12. **Reflection & Vaulting:** Summary recap, logging any mistakes to the Mistake Vault, scheduling spaced revision.

---

### 16. Multi-Format Question Architecture

RevPlay rejects monotonous multiple-choice questionnaires in favor of 12 active evaluation formats:

```
  1. Concept Prediction (Output)       7. Memory Address Mapping
  2. Parsons Code Block Assembly       8. Variable State Tracing
  3. Bug Hunt (Spot the Flaw)          9. Line-by-Line Flow Stepping
  4. Fill-the-Gap Code Completion     10. Code Optimization Choice
  5. Will It Compile? (Diagnostics)   11. Constraint Refactoring
  6. Edge Case Identification         12. Full Compiler Implementation
```

---

### 17. Misconception Engine

The platform actively detects common novice misconceptions and triggers targeted remediation:

| Detected Pattern | Underlying Misconception | Automated Remediation |
|---|---|---|
| `if (x = 5)` | Assignment confused with equality | Branch runner exercise contrasting `=` and `==` |
| `for (i=0; i<=n; i++)` on `a[n]` | Zero-based index boundary error | Visual array bounds simulator showing buffer overrun |
| `int *p; *p = 10;` | Using uninitialized pointer | Memory box visualizer showing wild/garbage address |
| Missing `'\0'` in char array | Not understanding C string representation | Memory slot visualizer showing string functions reading past buffer |
| Recursive call without base case | Missing termination condition | Stack frame overflow visualizer showing call stack exhaustion |
| Binary search on unsorted data | Algorithm precondition ignored | Interactive comparison counter demonstrating failed search |

---

## PART VI — Gamification Architecture

### 18. Competency-Based Progression

```
[Level 1: Syntax Explorer]      --> Basic I/O & Variables
[Level 2: Logic Trainee]        --> Expressions & Decisions
[Level 3: Loop Commander]       --> Repetition & Invariants
[Level 4: Function Architect]   --> Modularity & Stack Frames
[Level 5: Pointer Navigator]    --> Addresses & Indirection
[Level 6: Array Specialist]     --> 1D/2D Collections
[Level 7: String Alchemist]     --> Text & Null Termination
[Level 8: Recursion Adept]      --> Self-Referential Stacks
[Level 9: Struct Builder]       --> Composite Records
[Level 10: File Operator]       --> Persistent Disk Streams
[Level 11: Search Pathfinder]   --> Linear & Binary Algorithms
[Level 12: Sort Strategist]     --> Sorting & Comparisons
[Level 13: C Master Architect]  --> Integrated Capstone Trials
```

#### 18.1 The Mistake Vault & Revenge Rounds
- When a student fails a challenge or chooses an incorrect branch, the question is stored in their personal **Mistake Vault**.
- Mistakes are categorized by concept tags (e.g., `#pointer-dereference`, `#array-bounds`).
- Periodic **Revenge Rounds** present fresh variations of vaulted mistakes. Passing a Revenge Round clears the vault item and awards bonus recovery stars.

---

## PART VII — AI Tutor Teaching Contract

### 19. Personal AI Mentor Guidelines (ChatGPT / Agent)

1. **Socratic Questioning:** Ask guiding questions before providing solutions.
2. **Never Fabricate Compiler Output:** Ground all execution feedback in real compiler outputs or verified deterministic traces.
3. **Curriculum Awareness:** Keep explanations within the student's current stage (do not explain recursion using dynamic heap pointers if the student is in Unit I).
4. **Honest C Semantics:** Explicitly identify undefined, implementation-defined, and standardized behavior. Never teach undefined behavior as deterministic.
5. **No Solution Dumping:** Progressive hints: (1) High-level clue → (2) Structural pseudocode → (3) Specific line pointer. Provide full code only on explicit request after multiple attempts.

---

## PART VIII — Official Laboratory Architecture (25 Experiments)

### 20. JNTUH R25 CS107ES Complete Lab Mapping

Every official syllabus task is structured with three difficulty tiers: (1) Concept Inspection, (2) Guided Implementation, and (3) Independent Compilation with boundary test suites.

| No. | Official Experiment | Category | Interactive RevPlay Experience |
|---|---|---|---|
| 1 | Max and Min of Three Numbers | Decisions | Conditional Branch Arena |
| 2 | Simple and Compound Interest | Expressions | Formula & Expression Engine |
| 3 | Multiplication Table Generator | Loops | Loop Reactor Challenge |
| 4 | Binary Equivalent of Number (0–255) | Bitwise / Loops | Bit-Shifting & Masking Laboratory |
| 5 | Menu Calculator using Switch | Branching | Switch-Case Control Room |
| 6 | Prime Number Verification | Loops / Logic | Divisibility & Optimization Mission |
| 7 | Sum of Digits & Palindrome Check | Arithmetic / Loops | Number Reversal & Digit Extractor |
| 8 | Fibonacci Sequence Generation | Sequences | Iterative State Pipeline |
| 9 | Min, Max, Average of Array | 1D Arrays | Array Analytics Board |
| 10 | Matrix Addition & Multiplication | 2D Arrays | Matrix Forge Laboratory |
| 11 | Array Read via Pointer, Display via Array | Pointers / Arrays | Pointer vs. Array Index Visualizer |
| 12 | Reverse Array Display via Pointer | Pointers | Reverse Pointer Traversal Arena |
| 13 | File Copy with Lower-to-Upper Case | File I/O | Text Stream Filter Mission |
| 14 | Merge Two Files into Third | File I/O | Dual Stream File Combiner |
| 15 | Insert Substring at Position | Strings | In-Place String Shifter |
| 16 | Delete N Characters from Position | Strings | String Memory Splicer |
| 17 | String Palindrome Check | Strings | Two-Pointer Symmetry Arena |
| 18 | Find Character Position in String | Strings | Character Scanner Challenge |
| 19 | Count Lines, Words, Characters in File | Text / Files | Text Analyzer & Parsing Engine |
| 20 | Linear Search (Non-Recursive) | Search | Linear Step Scanner |
| 21 | Binary Search (Non-Recursive) | Search | Binary Divide-and-Conquer Arena |
| 22 | Bubble Sort Ascending | Sorting | Bubble Swap Racing Track |
| 23 | Selection Sort Descending | Sorting | Selection Min/Max Tournament |
| 24 | Insertion Sort Ascending | Sorting | Card Inserter Partition Arena |
| 25 | Sort Array of Names | Strings / Sorting | String Alphabetical Sort Master |

---

## PART IX — Critical C Semantics Often Neglected

### 21. Rigorous C Foundations

RevPlay explicitly teaches concepts that traditional introductory syllabi frequently gloss over:
- **Undefined Behavior (UB):** Out-of-bounds access, signed integer overflow, uninitialized reads. UB means no guarantees.
- **Input Validation:** Always checking return values of `scanf`, handling unexpected input characters.
- **Buffer Safety:** Using bounded reading (`fgets`, `%19s`) instead of unsafe `gets()`.
- **Memory Lifetime:** Stack allocation vs. heap allocation, scope exit deallocation.
- **Format Specifier Safety:** Matching `%d`, `%ld`, `%f`, `%lf`, `%c`, `%s`, `%p` with exact variable types.

---

## PART X — Data Model & Curriculum Schema

### 22. Standard Topic Data Contract

```typescript
export interface CurriculumTopic {
  id: string;                      // e.g. "u1-loops-while"
  officialUnit: 1 | 2 | 3 | 4 | 5; // JNTUH Unit mapping
  stage: 0 | 1 | 2 | 3 | 4 | 5 | 6;// RevPlay experiential stage
  title: string;                   // "Mastering While Loops"
  prerequisites: string[];         // ["u1-expressions", "u1-if-else"]
  learningObjectives: string[];
  mentalModelVisualizer: string;   // Identifier for visual diagram
  primmSequence: {
    predictQuestion: PredictTask;
    runSnippet: string;
    investigateSteps: StepTrace[];
    modifyChallenge: CodeTask;
    makeProblem: CodeTask;
  };
  commonMisconceptions: string[];
  officialLabMappings: number[];   // e.g. [3, 6, 7]
  verificationStandard: 'C11';
}
```

---

## PART XI — University Examination Alignment

### 23. Academic Rigor without Sacrificing Engagement

- **Theory Exam Prep:** Dedicated sections for university-style questions:
  - 2-mark definitions and distinctions (e.g., `while` vs. `do-while`, `struct` vs. `union`).
  - 5-mark and 10-mark full program synthesis questions with algorithm flowcharts.
  - Tricky trace-the-output exam puzzles.
- **Lab Exam Prep:** Viva voce question banks for every official lab experiment, troubleshooting faulty code under timed conditions.
- **Authentic PYQ Handling:** Only genuine university past papers are labeled as PYQs. All RevPlay practice problems are clearly marked "Extra Practice".

---

## PART XII — Implementation Roadmap

```
Phase 1: Academic & Data Schema Core
   ├── Standardize topic metadata and prerequisites
   └── Map 25 lab tasks to PRIMM sequences

Phase 2: Pedagogical Engine Implementation
   ├── PRIMM question player
   ├── Visual memory & stack trace simulators
   └── Parsons code-block puzzle engine

Phase 3: Real Compiler Sandbox Connector
   ├── Isolated execution backend (FastAPI + Judge0 on Cloud Run)
   └── Test case runner with boundary & hidden suites

Phase 4: Adaptive Gamification & AI Tutor
   ├── Mistake Vault & Revenge Round mechanics
   └── Socratic AI hint and diagnostic assistant

Phase 5: Full Syllabus Rollout & Student Pilot
   ├── Complete authoring for all 5 Units and 25 Lab tasks
   └── Pilot evaluation with 1st-year B.Tech CSE cohorts
```

---

## PART XIII — Reference Library

### Academic Literature on Computing Pedagogy
1. **Sentance, S., et al.** (2019). *PRIMM: A Teacher-Led Approach to Teaching Programming in Schools.*
2. **Ericson, B. J., et al.** (2022). *Using Adaptive Parsons Problems to Scaffold Write-Code Problems.* ACM TOCE.
3. **Sweller, J.** (2006). *The Worked Example Effect and Human Cognitive Architecture.*
4. **Karpicke, J. D., & Blunt, J. R.** (2011). *Retrieval Practice Produces More Learning than Elaborative Studying with Concept Mapping.* Science.
5. **JNTUH Academic Regulations (R25).** *B.Tech I Year Course Structure & Syllabus (CSE & IT).*

---

## PART XIV — The Master Blueprint Summary

```
=============================================================================
                          REVPLAY MASTER BLUEPRINT
=============================================================================
  Core Loop:      Discover ──> Understand ──> Experiment ──> Build ──> Master
  Scaffolding:    Predict ──> Run ──> Investigate ──> Modify ──> Make (PRIMM)
  Pedagogy:       Visual Mental Models + Line-by-Line Traces + Faded Examples
  Verification:   Real Compiler Execution + Deterministic Simulation Checks
  Progression:    13 Competency Levels + Boss Battles + Mistake Vault Revenge
  Compliance:     100% JNTUH R25 Compliant (CS105ES/CS103ES + CS107ES Lab)
=============================================================================
```

> **The Final Criterion:** A student must never finish a RevPlay unit thinking *"I read some slides on pointers."* They must finish thinking: *"I understand memory addresses. I can draw them. I can dereference them. I can predict what happens on the stack. I can write working C code and debug my own mistakes."*
