---

description: "Task list for the Noise pilot"
---

# Tasks: Noise Pilot

**Input**: Design documents from `specs/001-noise-pilot/`

**Prerequisites**: [plan.md](./plan.md), [spec.md](./spec.md), [research.md](./research.md), [data-model.md](./data-model.md), [contracts/url-state.md](./contracts/url-state.md), [quickstart.md](./quickstart.md)

**Tests**: None. The constitution rules out automated tests for now. Every phase ends with the gates (`npm run typecheck`, `npm run build`) and the manual checks named from [quickstart.md](./quickstart.md).

**Organization**: Tasks are grouped by user story so each story can be built and shown on its own.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependency on an unfinished task)
- **[Story]**: Which user story the task belongs to (US1–US4)

## Rules that apply to every task

- Follow `.specify/memory/constitution.md` and the `frontend-component-style` skill:
  - One folder per component, holding `Name.tsx` and `Name.css`.
  - Class names prefixed with the component name.
  - Token-only CSS.
  - `@/` imports, no barrel files.
  - Zero code comments. Explanations go in gitignored `Name.notes.md` files.
- Components only render. Logic goes in `src/hooks/`, maths in `src/lib/`, constants in `src/constants/`.
- Look up React, d3 and Lucide usage through Context7 before writing code that uses them.
- Icons come from `lucide-react` only. Icon-only buttons use `IconButton`, which puts visually hidden text inside the button.
- Explanatory text is original, plain language, and defines TouchDesigner jargon on first use.

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: A running, empty Vite + React + TS app with the project conventions in place

- [X] T001 Scaffold the Vite 8 `react-ts` template into the repo root without touching `.specify/`, `.claude/`, `specs/`, `CLAUDE.md` or `.gitignore`. Add `package.json` scripts `dev`, `build` (`tsc -b && vite build`), `typecheck` (`tsc -b --noEmit`) and `preview`. Set `<title>` in `index.html` to "TouchDesigner Mind Map"
- [X] T002 Install the runtime dependencies `d3-hierarchy`, `d3-zoom`, `d3-selection`, `lucide-react` and `clsx`, and the dev dependencies `@types/d3-hierarchy`, `@types/d3-zoom` and `@types/d3-selection`, in `package.json`
- [X] T003 [P] Configure the `@/*` → `src/*` alias in `tsconfig.app.json` (`paths`) and in `vite.config.ts` (`resolve.alias` with `fileURLToPath(new URL('./src', import.meta.url))`)
- [X] T004 [P] Delete the template demo files (`src/App.css`, `src/index.css`, `src/assets/`, `public/vite.svg`) and strip all comments from the scaffolded `src/main.tsx`, `src/App.tsx` and `vite.config.ts`
- [X] T005 [P] Create `src/styles/tokens.css`, starting from `~/.claude/skills/frontend-component-style/assets/tokens.css`. Add project tokens:
  - grid paper: `--color-grid-line`, `--size-grid`
  - map: `--color-map-line`, `--color-map-dot`, `--size-map-dot`, `--size-map-line`
  - `--color-family-top`, `-chop`, `-sop`, `-pop`, `-dat`, `-mat` and `-comp`, as provisional values until T065
  - `--color-focus-ring`, `--size-panel-width`
  - breakpoints `sm`, `md` and `lg`
- [X] T006 [P] Create `src/styles/global.css` (reset and base element styles, imports `tokens.css`) and import it once in `src/main.tsx`

**Checkpoint**: `npm run dev` shows an empty page, and `npm run typecheck` and `npm run build` pass

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Content types, the TouchDesigner name export, URL state and the app shell, which every story needs

**⚠️ CRITICAL**: No user story work can begin until this phase is complete. T007–T008 need TouchDesigner 2025+ running with the MCP web server on port 9981.

- [X] T007 Write `scripts/td/export_params.py` to run inside TouchDesigner. For each operator type in a hard-coded list it:
  1. creates a temporary operator in a temporary Base COMP
  2. reads every parameter's `name`, `label`, `page.name`, `style` and `menuNames`
  3. destroys the temporary Base COMP
  4. writes `src/content/generated/tdOperators.ts`

  That file exports one `as const` object per operator type (so the bundle only includes what runtime code imports), the TouchDesigner build string as `tdBuild`, and the types `TdOperatorType` and `TdParName<T extends TdOperatorType>`. The hard-coded list holds the operator types of every operator in T018–T020, T022 and T051.
- [X] T008 Run `scripts/td/export_params.py` through the TouchDesigner MCP `execute_python_script` tool and commit the generated `src/content/generated/tdOperators.ts`. Then confirm the internal names of the Noise TOP's parameters listed in FR-003, and note any that differ from data-model.md examples in `specs/001-noise-pilot/research.md` §9
- [X] T009 Define all content types in `src/content/types.ts` per `data-model.md`: `Explainer`, `Family`, `Operator`, `Parameter`, `Concept`, `ComingSoonTopic`, `Lesson` (five required parts, `builds` as a non-empty tuple of ≥ 2), `Build`, `BuildStep`, `SwapCard`, `Goal`, `Link`, and the template-literal `NodeId` types built on `TdOperatorType`/`TdParName`
- [X] T010 [P] Create `src/constants/urlParams.ts` (query keys `node`, `lesson`, `build`, `step`, `goal`, `play`, `par`) and `src/constants/families.ts` (family id order `top, chop, sop, pop, dat, mat, comp`)
- [X] T011 Implement `src/lib/urlState.ts`, pure functions that parse and serialise the query string per `contracts/url-state.md`. It covers rule 1 (precedence: `goal` > `lesson` > `node`, `play` on top) and rule 3 (ignore orphaned `build`/`step`, clamp `step`). It returns `{ view, unknown }`, where `unknown` lists invalid values for rule 4
- [X] T012 Implement `src/hooks/useUrlState.ts` with `useSyncExternalStore`. It subscribes to `popstate` plus an internal emitter fired by its own `push(state)` and `replace(state)` functions (contract rule 5), and reads through `src/lib/urlState.ts`
- [X] T013 [P] Implement `src/hooks/useReducedMotion.ts` with `useSyncExternalStore` over `matchMedia('(prefers-reduced-motion: reduce)')`
- [X] T014 [P] Create the shared components:
  - `src/components/shared/VisuallyHidden/VisuallyHidden.tsx` and `.css`
  - `src/components/shared/IconButton/IconButton.tsx` and `.css`: props are a Lucide icon component, a `label` rendered through `VisuallyHidden`, and `onClick`
  - `src/components/shared/Notice/Notice.tsx` and `.css`: a dismissable one-line notice with `role="status"`
- [X] T015 [P] Write `src/content/families.ts`: the 7 `Family` entries with `label`, `fullName` and a plain-language `oneLiner`
- [X] T016 Implement `src/lib/contentIndex.ts`. It builds the node tree from the root, families, operators, parameters, concepts and coming-soon topics, and exports:
  - `getNode(id)`
  - `getChildren(id)`
  - `getPath(id)` (root → node, for the breadcrumb)
  - `isNodeId(value)`

  At module load it throws a descriptive error if any referenced `NodeId` doesn't resolve, or if a build step's `inputs` reference a step that isn't earlier in the same build.
- [X] T017 Create the app shell in `src/App.tsx` and `src/App.css` with three regions: a map area, a detail panel area and a top bar (title plus a slot for the goals entry). It renders `Notice` when `useUrlState` reports unknown values. Below the `md` breakpoint the panel is an overlay that can be dismissed, with an `X` `IconButton`

**Checkpoint**: Gates pass. Changing the query string by hand changes the parsed view (verify in React DevTools or a temporary render)

---

## Phase 3: User Story 1 - Explore the map and understand any node (Priority: P1) 🎯 MVP

**Goal**: A grid-paper mind map of all families, with the Noise TOP expanded to its 14 parameters, coming-soon topics, focus, breadcrumb, a detail panel and shareable links

**Independent Test**: [quickstart.md](./quickstart.md) checks 1–6. From `/`, reach Noise TOP → Period in ≤ 4 interactions and read its details, then reopen the copied URL in a new tab

### Content for User Story 1

- [X] T018 [P] [US1] Write TOP operator files in `src/content/operators/`, one file per operator. Each is a full `Explainer` with `docsUrl` set to the operator's `docs.derivative.ca` page. The operators are:
  - Noise
  - Level
  - Constant
  - Composite
  - Transform
  - Out
  - Null
  - Normal Map
  - Movie File In
  - Render
  - SSAO
  - RGB Key
  - Ramp
  - TOP to CHOP
  - CHOP to TOP

  `noiseTOP.ts` comes in T022.
- [X] T019 [P] [US1] Write CHOP operator files in `src/content/operators/`, one file per operator, each a full `Explainer` with `docsUrl`. The operators are:
  - Select
  - Analyze
  - Math
  - Resample
  - Null
  - Rename
  - Merge
  - Noise CHOP (needed by a swap card)
  - SOP to CHOP
- [X] T020 [P] [US1] Write SOP, POP, MAT and COMP operator files in `src/content/operators/`, one file per operator, each a full `Explainer` with `docsUrl`:
  - SOPs: Grid, Attribute Create, Line, CHOP to SOP
  - POP: Noise POP (the GPU geometry path, per constitution III)
  - MAT: PBR
  - COMPs: Geometry, Camera, Light, Environment Light
- [X] T021 [P] [US1] Write `src/content/concepts.ts` and `src/content/comingSoon.ts`:
  - Concepts (full `Explainer`s): "Pseudo-random noise" under `op:noiseTOP`, and "Converters" (moving data between families) under `root`
  - Coming-soon topics: `soon:audio-reactivity`, `soon:feedback`, `soon:instancing` and `soon:3d-scene`, each with ≥ 2 `willCover` items
- [X] T022 [US1] Write `src/content/operators/noiseTOP.ts`: the Noise TOP `Explainer` plus 14 `Parameter` entries (Type, Seed, Period, Harmonics, Harmonic Spread, Harmonic Gain, Roughness, Exponent, Amplitude, Offset, Monochrome, Aspect Correct, Transform Order, Translate). Each has a `tdName` from the export, `label`, `visualEffect`, and a full `Explainer`. Seed's `insteadOf` explains animating Translate instead
- [X] T023 [US1] Register all operator, concept and coming-soon files in `src/lib/contentIndex.ts` so `getChildren('family:top')` and the others return them, and confirm the load-time checks pass

### Map for User Story 1

- [X] T024 [P] [US1] Create `src/constants/map.ts`: node size `[rowHeight, columnWidth]`, zoom `scaleExtent`, root and child dot radii, and the label offset above the line
- [X] T025 [P] [US1] Implement `src/lib/linkPath.ts`. It exports `linkPath(x0, y0, x1, y1)`, which returns the one-line horizontal cubic Bézier `M x0,y0 C mx,y0 mx,y1 x1,y1`
- [X] T026 [US1] Implement `src/lib/mapLayout.ts`. It takes the root id and a set of expanded ids, builds a `d3-hierarchy` tree of only the visible nodes, and runs `tree().nodeSize(...)` with x and y swapped for a left-to-right layout. It returns positioned nodes `{ id, x, y, depth, hasChildren, isExpanded }` and links `{ source, target, path }`
- [X] T027 [US1] Implement `src/hooks/useExpandedNodes.ts`. It holds the set of expanded node ids, starting with the root's path to the selected node expanded, and exposes `toggle(id)` and `expandPath(id)`
- [X] T028 [US1] Implement `src/hooks/useMapZoom.ts`. It attaches `d3-zoom` to an SVG ref with `scaleExtent` from `src/constants/map.ts`, and exposes:
  - `reset()`, which fits the root into view
  - `focus(x, y)`, which centres a node
  - keyboard handling: `+`/`-` zoom, arrow keys pan, `0` resets

  Transitions are skipped when `useReducedMotion()` is true. It returns the current transform for rendering.
- [X] T029 [US1] Create `src/components/MindMap/MindMapLink.tsx` and `MindMapLink.css`, which render one link path in `--color-map-line`
- [X] T030 [US1] Create `src/components/MindMap/MindMapNode.tsx` and `MindMapNode.css`. Each node is a horizontal line with its label above and a dot at the line's end. The root dot is hollow and child dots are filled. The node is a focusable `<button>`-role SVG group with `aria-expanded` when it has children. Activating an unselected node selects it (which expands it); activating the selected node toggles its children, so each node is one keyboard stop. Modifier classes cover selected, dimmed (not on the selected path) and coming-soon (dashed line, muted label)
- [X] T031 [US1] Create `src/components/MindMap/MindMap.tsx` and `MindMap.css`. It draws a full-size SVG with the grid-paper background from tokens and renders the links and nodes from `mapLayout`. It takes props `selectedId` and `onSelect(id)`, and adds a "Reset view" `IconButton` (Lucide `Maximize`) wired to `useMapZoom().reset`
- [X] T032 [P] [US1] Create `src/components/Breadcrumb/Breadcrumb.tsx` and `Breadcrumb.css`. It renders `getPath(selectedId)` as a `<nav aria-label="Breadcrumb">` list of buttons that call `onSelect`

### Detail panel for User Story 1

- [X] T033 [US1] Create `src/components/DetailPanel/DetailPanelExplainer.tsx` and `DetailPanelExplainer.css`. In order, it shows:
  1. one-liner
  2. "When to use"
  3. "Instead of…": alternative and consequence, or the explicit `none` text
  4. a `<details>` "Go deeper" section, only when `deeper` exists
  5. a docs link (Lucide `ExternalLink`, opens in a new tab with `rel="noreferrer"`)
- [X] T034 [US1] Create `src/components/DetailPanel/DetailPanel.tsx` and `DetailPanel.css`. It shows the breadcrumb, then switches on node kind:
  - root: welcome text
  - family: one-liner plus its operators as buttons
  - operator, parameter or concept: `DetailPanelExplainer`
  - coming soon: "Coming soon" plus the `willCover` list
- [X] T035 [US1] Wire selection in `src/App.tsx`:
  - selecting a node on the map or breadcrumb calls `useUrlState().push({ node })`
  - the URL `node` drives `MindMap selectedId`, `useExpandedNodes().expandPath` and `useMapZoom().focus`
  - an unknown `node` shows the root plus `Notice` (contract rule 4)

**Checkpoint**: Gates pass. quickstart checks 1–6 pass. This is the MVP

---

## Phase 4: User Story 2 - Follow a build step by step (Priority: P2)

**Goal**: The five-part Noise lesson with three step-through builds, converters marked, and seven swap cards

**Independent Test**: quickstart checks 7–8. Step every build forwards and backwards, then rebuild each one in TouchDesigner from the app alone

### Content for User Story 2

- [X] T036 [US2] Create `src/content/lessons/noise.ts` with:
  - `concept`: ≤ 4 short paragraphs on pseudo-randomness and determinism (same seed, same pattern)
  - `operator: 'op:noiseTOP'`
  - `further` links to `goal:audio-fabric`, `soon:feedback` and `soon:instancing`
  - an empty-but-typed `builds` placeholder, replaced in T037–T039
- [X] T037 [US2] Add the `texture-2d` build to `src/content/lessons/noise.ts`. Steps:
  1. Noise with Monochrome off
  2. Level for colour
  3. a second Noise → Level set to 32-bit mono
  4. Constant
  5. Composite in Multiply, then a Level to keep saturation
  6. Composite in Add
  7. Level for post-processing
  8. Transform with scale 0.95
  9. a black Constant
  10. Composite in Over (frame)
  11. Out

  Animation is on the Noise Translate Z parameter with the expression `absTime.seconds/15`. Each step has `why`, `settings` and `inputs`.
- [X] T038 [US2] Add the `displacement-3d` build to `src/content/lessons/noise.ts`:
  - **Map chain:** texture output → Nulls for base colour, emit and height, with Levels (step function for a topographic look) → Normal Map
  - **Scene:** Grid SOP (rows and columns 50) → Attribute Create (Compute Normals and Compute Tangents on) → PBR MAT (base colour, emit, normal and height maps, displacement on) → Geometry COMP (rotate 90/-45)
  - **Lighting and camera:** Environment Light with Movie File In (HDRI), Light (white, intensity 20, shadows on), Camera
  - **Render chain:** Render (1080×1920) → SSAO → RGB Key → Out

  Mark the steps where data changes family (the TOP maps feed the MAT) as `converts`.
- [X] T039 [US2] Add the `line-animation` build to `src/content/lessons/noise.ts`:
  - **Noise to normalised data:** Noise → TOP to CHOP (converts TOP→CHOP) → Select (red channel only) → two Analyze nodes (Maximum, Minimum) → Math (normalise using them) → Resample (time slicing off, 1000 samples, absolute)
  - **Anchored Y channel:** Null `ty` → CHOP to TOP (converts) → Composite (Multiply) with a Ramp black at both ends → TOP to CHOP (converts) → Rename to `ty`
  - **Line points:** Line SOP (1000 points) → SOP to CHOP (converts) → Select (`tx`, `tz`)
  - **Shape and clones:** Merge → CHOP to SOP (converts) → Geometry COMP. A Select (`tx`) → Resample (50 samples) → Math (range 0–5) chain renamed `clones` drives instancing Translate X
- [X] T040 [US2] Add the 7 `swaps` to `src/content/lessons/noise.ts`, each with `related` node ids:
  1. Seed vs Translate for animation
  2. simplex vs other noise types (frame rate)
  3. Noise CHOP vs Noise TOP → TOP to CHOP
  4. missing Compute Normals/Tangents (no displacement)
  5. normal map vs height map
  6. skipping Resample (the line breaks)
  7. a Ramp without black ends (the line ends drift)
- [X] T041 [US2] Recreate each build in TouchDesigner through the TouchDesigner MCP (create nodes, set parameters, connect) and check it produces the described result. Fix any step `settings` in `src/content/lessons/noise.ts` that don't reproduce. Then capture each result with `get_top_image` and save it as WebP at `public/images/builds/texture-2d.webp`, `displacement-3d.webp` and `line-animation.webp`, setting each build's `resultImage`. This is the SC-003 check
- [X] T042 [US2] Register the lesson in `src/lib/contentIndex.ts` (`getLesson`, `getBuild`) so the load-time checks cover every build step's `operator` and `inputs`

### Step-through for User Story 2

- [X] T043 [P] [US2] Create `src/constants/network.ts`: column width, row height and node box size for build diagrams
- [X] T044 [P] [US2] Implement `src/lib/networkLayout.ts`. It takes a build's steps, sets each step's column to the longest input chain and its row to the order within that column, and returns `{ id, column, row, x, y }` plus edges from `inputs`
- [X] T045 [US2] Create `src/components/BuildStepper/BuildNetwork.tsx` and `BuildNetwork.css`. It draws an SVG diagram of steps `0..step` from `networkLayout`:
  - each box filled with its `--color-family-*` token and labelled with the operator name
  - converter steps get a two-colour split border (from-family to to-family)
  - the newest step is emphasised
  - an edge runs from each input
  - each box is a button that calls `onOpenOperator(nodeId)`
- [X] T046 [US2] Create `src/components/BuildStepper/BuildStepCard.tsx` and `BuildStepCard.css`. It shows the current step's operator label, `why`, its `settings` as a definition list, and a "Converts TOP → CHOP" badge when `converts` is set
- [X] T047 [US2] Create `src/components/BuildStepper/BuildStepper.tsx` and `BuildStepper.css`. It has Previous and Next `IconButton`s (Lucide `ChevronLeft`/`ChevronRight`) and a "Step n of m" counter with `aria-live="polite"`. It renders `BuildNetwork` and `BuildStepCard`, and shows the build's `resultImage` with alt text on the last step. Stepping calls `useUrlState().replace({ step })` (contract rule 5)
- [X] T048 [P] [US2] Create the lesson parts, each in its own folder under `src/components/LessonView/`:
  - `LessonConcept.tsx`: paragraphs
  - `LessonSwaps.tsx`: cards with choice, alternative, consequence and related-node buttons
  - `LessonFurther.tsx`: links

  Each has a matching `.css` file.
- [X] T049 [US2] Create `src/components/LessonView/LessonView.tsx` and `LessonView.css`. It renders, in order: concept, an anatomy link ("Explore the parameters" → selects `op:noiseTOP` on the map), the build ladder (a tab list of the 3 builds, the selected one rendered by `BuildStepper`), swaps, and further links
- [X] T050 [US2] Wire the lesson into `src/App.tsx` and `src/components/DetailPanel/DetailPanel.tsx`:
  - the Noise TOP panel gets an "Open the Noise lesson" button that calls `push({ lesson: 'noise' })`
  - URL `lesson`/`build`/`step` render `LessonView` in the panel
  - `onOpenOperator` from `BuildNetwork` calls `push({ node })`

**Checkpoint**: Gates pass. quickstart checks 7–8 pass, and the US1 checks still pass

---

## Phase 5: User Story 3 - Start from an idea: audio-reactive fabric (Priority: P3)

**Goal**: A goals entry point and the fabric goal, highlighting its operator path and linking into the displacement build

**Independent Test**: quickstart check 9. From `/`, open the goal without using the map first and follow its link to the displacement build

- [X] T051 [P] [US3] Write the operator files the audio chain needs in `src/content/operators/` (full `Explainer`s with `docsUrl`): Audio File In CHOP, Audio Device In CHOP, Audio Spectrum CHOP, Lag CHOP. Add their types to the export list in `scripts/td/export_params.py` and rerun T008 if they are missing from `src/content/generated/tdOperators.ts`
- [X] T052 [US3] Write `src/content/goals/audioFabric.ts`. The `path` runs Audio File In or Audio Device In → Audio Spectrum or Analyze → Lag (with the jitter consequence of skipping it) → Math (remap range) → Noise TOP Amplitude and Period → Grid SOP → PBR MAT, each with `why`. `builds` is `[{ lesson: 'noise', build: 'displacement-3d' }]`. Register it in `src/lib/contentIndex.ts` (`getGoal`, `listGoals`)
- [X] T053 [US3] Extend `src/lib/mapLayout.ts` and `src/components/MindMap/MindMapNode.tsx` to accept a `highlightedIds` set. Highlighted nodes and the links between them use a highlight modifier class. `src/hooks/useExpandedNodes.ts` gets `expandAll(ids)` so every highlighted node is visible
- [X] T054 [P] [US3] Create `src/components/GoalsMenu/GoalsMenu.tsx` and `GoalsMenu.css`: an "I want to…" disclosure button in the top bar (Lucide `Lightbulb`) listing `listGoals()`, where selecting one calls `push({ goal })`. Also render the same list in the root welcome view of `DetailPanel`
- [X] T055 [US3] Create `src/components/GoalView/GoalView.tsx` and `GoalView.css`. It shows the title and summary, then the path as an ordered list (operator button → `push({ node })`, plus its `why`), then a "Follow the displacement build" link → `push({ lesson, build, step: 0 })`
- [X] T056 [US3] Wire the goal into `src/App.tsx`: URL `goal` renders `GoalView` in the panel and passes the goal's path operator ids to `MindMap` as `highlightedIds`. Unknown goal ids fall back to the root with `Notice`

**Checkpoint**: Gates pass. quickstart check 9 passes, and the US1–US2 checks still pass

---

## Phase 6: User Story 4 - See what a parameter does (Priority: P4)

**Goal**: A live noise playground with TouchDesigner-named controls, labelled as an approximation, reachable from parameter panels and the lesson

**Independent Test**: quickstart checks 10–11. Move every control and see an immediate change. Seed jumps, Translate flows. Without WebGL2, a fallback is shown

- [X] T057 [P] [US4] Create `src/constants/playground.ts`. It holds the control ids (`seed`, `period`, `harmonics`, `roughness`, `exponent`, `amplitude`, `offset`, `monochrome`, `translateZ`, `animate`), each with a TouchDesigner label, min, max, step and default matching the Noise TOP defaults from the export, plus the canvas resolution
- [X] T058 [P] [US4] Implement `src/lib/noiseShader.ts`. It exports vertex and fragment GLSL ES 3.0 source strings: a full-screen triangle, and 3D simplex noise (Stefan Gustavson / Ashima Arts, MIT) summed over harmonics with these mappings:
  - a fixed 2× step between harmonics, with roughness as the per-harmonic strength (TouchDesigner's own falloff for non-Harmonic-Summation types)
  - exponent applied with `pow`
  - amplitude and offset as final scale and bias
  - monochrome vs three decorrelated channels
  - seed as an offset into noise space
  - period as frequency scale

  Add `THIRD_PARTY_NOTICES.md` at the repo root with the simplex noise MIT notice.
- [X] T059 [US4] Implement `src/hooks/useNoiseRenderer.ts`. It takes a canvas ref and control values, creates a WebGL2 context, compiles `noiseShader`, and draws on change. While `animate` is on it uses a `requestAnimationFrame` loop that advances `translateZ`, paused when `useReducedMotion()` is true. It returns `{ supported: boolean }` and cleans up on unmount
- [X] T060 [P] [US4] Create `src/components/Playground/PlaygroundControls.tsx` and `PlaygroundControls.css`: labelled `<input type="range">` and checkbox controls from `src/constants/playground.ts`. The control matching the `par` prop is highlighted and receives focus
- [X] T061 [P] [US4] Create `src/components/Playground/PlaygroundFallback.tsx` and `PlaygroundFallback.css`: a static image `public/images/playground-fallback.webp` (captured from the playground at default settings) with a one-line message that the live preview needs WebGL2
- [X] T062 [US4] Create `src/components/Playground/Playground.tsx` and `Playground.css`. It contains:
  - the canvas, plus the visible label "Approximation of TouchDesigner's Noise TOP"
  - `PlaygroundControls`, or `PlaygroundFallback` when `supported` is false
  - a close `IconButton` (Lucide `X`)
  - local `useState` for the control values
- [X] T063 [US4] Playground control ids are the Noise TOP's own parameter names, so `src/lib/playground.ts` derives which parameters have a control (no extra content field). Add a "Try it in the playground" button in `src/components/DetailPanel/DetailPanelExplainer.tsx` that calls `push({ node, play: 1, par })`. Add the same entry point (no `par`) in `src/components/LessonView/LessonView.tsx`
- [X] T064 [US4] Wire the playground into `src/App.tsx`: when URL `play=1`, render `Playground` over the panel view (contract rule 1), passing `par`. Closing it calls `push` without `play`/`par`

**Checkpoint**: Gates pass. quickstart checks 10–11 pass, and all earlier checks still pass

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Accuracy, accessibility, mobile and performance across all stories

- [ ] T065 Capture TouchDesigner's family colours (OP Create dialog or node tiles in a TouchDesigner 2025 network) and set `--color-family-*` in `src/styles/tokens.css`. Adjust lightness only as far as needed for WCAG AA against label text
- [ ] T066 [P] Content review across `src/content/`: every explainer field filled (SC-004), jargon defined on first use, original wording only, and every operator `docsUrl` opens the right page
- [ ] T067 [P] Keyboard pass: every node, toggle, breadcrumb item, step control, tab, slider and close button is reachable and operable by keyboard with a visible `--color-focus-ring`. Fix in the owning component's `.css`/`.tsx`
- [ ] T068 [P] Mobile pass below the `md` breakpoint: the panel overlay opens and closes, and map tap, drag and pinch work. Fix in `src/App.css` and `src/components/MindMap/MindMap.css`
- [ ] T069 [P] Reduced-motion pass with the OS setting on: no animated pan, zoom, focus or playground animation
- [ ] T070 Rerun `scripts/td/export_params.py` against TouchDesigner and run `npm run typecheck` to confirm every name still matches (SC-002)
- [ ] T071 Run `npm run build` and check the JS bundle is ≤ 150 KB gzip in the build output. If it's over, find the cause with the Vite build report before changing anything
- [ ] T072 Run all 15 manual checks in `specs/001-noise-pilot/quickstart.md`, including an axe or Lighthouse accessibility pass and a Fast 4G load ≤ 3 s, and fix any failures

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies
- **Foundational (Phase 2)**: Depends on Setup. T007–T008 need TouchDesigner running. Blocks all stories
- **US1 (Phase 3)**: Depends on Foundational. This is the MVP
- **US2 (Phase 4)**: Depends on Foundational and on US1's operator content (T018–T020) and map (T031), because build steps reference map nodes. T041 needs TouchDesigner running
- **US3 (Phase 5)**: Depends on US1, and uses US2's `displacement-3d` build id. It can start in parallel with US2 if that id is agreed
- **US4 (Phase 6)**: Depends on US1 (parameter panels) only. It can run in parallel with US2 and US3
- **Polish (Phase 7)**: After the stories you intend to ship

### Within each story

Content → lib/hooks → components → wiring in `App.tsx`. Tasks touching `src/App.tsx`, `src/lib/contentIndex.ts` or `src/content/lessons/noise.ts` are sequential.

### Parallel Opportunities

- Setup: T003, T004, T005 and T006 together after T001–T002
- Foundational: T010, T013, T014 and T015 together. T009 waits for T008
- US1: T018, T019, T020 and T021 (content) together, and T024, T025 and T032 together
- US2: T043 and T044 alongside the content tasks T036–T040. T048 alongside T045–T047
- US3: T051 and T054 together
- US4: T057, T058, T060 and T061 together. US4 as a whole alongside US2 and US3
- Polish: T066–T069 together

## Parallel Example: User Story 1

```text
Task: "T018 Write TOP operator files in src/content/operators/"
Task: "T019 Write CHOP operator files in src/content/operators/"
Task: "T020 Write SOP, POP, MAT and COMP operator files in src/content/operators/"
Task: "T021 Write src/content/concepts.ts and src/content/comingSoon.ts"
```

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Phase 1 Setup → Phase 2 Foundational (start TouchDesigner for T007–T008)
2. Phase 3 US1
3. **Stop and validate**: quickstart checks 1–6. This is a useful public map on its own

### Incremental Delivery

1. US1 → validate (MVP)
2. US2 → validate checks 7–8 (needs TouchDesigner for T041)
3. US3 → validate check 9
4. US4 → validate checks 10–11
5. Polish → all 15 checks

## Notes

- No test tasks, by constitution. The gates are `npm run typecheck` and `npm run build`.
- Commit after each task or logical group.
- Stop at any checkpoint to validate a story on its own.
- T007, T008, T041, T051 (if re-export is needed), T065 and T070 need TouchDesigner 2025+ open with the MCP server. Plan sessions around that.
