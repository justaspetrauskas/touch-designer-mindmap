---

description: "Task list for Map Follows the Explanation"
---

# Tasks: Map Follows the Explanation

**Input**: Design documents from `specs/002-map-follows-explanation/`

**Prerequisites**: [plan.md](./plan.md), [spec.md](./spec.md), [research.md](./research.md), [data-model.md](./data-model.md), [contracts/url-state.md](./contracts/url-state.md), [contracts/goal-content.md](./contracts/goal-content.md), [quickstart.md](./quickstart.md)

**Tests**: None. The constitution rules out automated tests for now. Every phase ends with the gates (`npm run typecheck`, `npm run build`) and the hand checks named from [quickstart.md](./quickstart.md).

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
- Look up React and d3 usage through Context7 before writing code that uses them (IDs checked
  in planning: `/reactjs/react.dev`, `/d3/d3`).
- Icons come from `lucide-react` only. Icon-only buttons use `IconButton`.
- User-facing strings go in `src/constants/uiText.ts`.

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Tokens and constants the stories read. No behaviour change yet.

- [X] T001 [P] Add to `src/styles/tokens.css`: `--mix-map-selected` (how much family colour tints the selected node's background, start at 20%), `--size-map-selected-outline` (outline width of the selected node), and `--size-network-reference-dash` (dash pattern for reference edges, e.g. `4 3`)
- [X] T002 [P] Add `revealMargin` (px kept clear around a node before the map counts it as in view, start at 24) to `mapZoom` in `src/constants/map.ts`, and `rowGap` (20, today's `rowHeight` 64 minus `nodeHeight` 44, so builds keep their spacing), `paramRowHeight` and `paramBaselineOffset` to `networkLayout` in `src/constants/network.ts`. Remove `rowHeight` once T020 no longer reads it
- [X] T003 [P] Add to `src/constants/uiText.ts`: `goalNetworkHeading` ("How it connects"), `goalNetworkLabel(title)` (accessible name of the goal SVG), and `openParameter(label)` (accessible name for a setting link, e.g. "Open Translate on the map")

---

## Phase 2: Foundational (Blocking Prerequisites)

None. Each story touches its own files; shared pieces (network layout, `NetworkBox`) are only
needed by US4 and live in that phase.

---

## Phase 3: User Story 1 - Always see the selected node (Priority: P1) 🎯 MVP

**Goal**: The selected node stands out, opens already in view from a link, and the map only moves when the node is out of view.

**Independent Test**: quickstart checks 1–4.

- [X] T004 [P] [US1] Create `src/lib/mapReveal.ts` with `nodeBox(item: PositionedNode)` returning `{ minX, maxX, minY, maxY }` that matches the node's hit rectangle in `MindMapNode.tsx` (x to x + lineLength + 2 × dotRadius, y − hitHeight to y + 2 × dotRadius), and `isBoxInView(box, transform: ZoomTransform, width, height, margin)` that maps both corners with `transform.apply` and returns true only if both lie inside `[margin, width − margin] × [margin, height − margin]`
- [X] T005 [US1] In `src/hooks/useMapZoom.ts`: give `apply` an `animate` flag (animation only when `animate && !reducedMotion`); keep a `hasMovedRef` so the first `apply` after mount never animates; add `reveal(box)` that reads `zoomTransform(svg)` and calls `focus` on the box's left/vertical centre only when `isBoxInView` is false; return `reveal` alongside the existing functions
- [X] T006 [US1] In `src/components/MindMap/MindMap.tsx`, change `revealNodes` to call `reveal(nodeBox(item))` instead of `focus(item.x, item.y)` for a selected node. Keep `fit` for goal routes and `reset` for root as they are
- [X] T007 [P] [US1] In `src/components/MindMap/MindMapNode.css`: set `--map-node-family` on each `MindMapNode--<family>` class (and a default of `var(--color-map-dot)` on `.MindMapNode`); give `.MindMapNode--selected .MindMapNode-hit` a fill of `color-mix(in srgb, var(--map-node-family) var(--mix-map-selected), var(--color-surface))` and a stroke of `var(--map-node-family)` at `--size-map-selected-outline`. Selected must override `--highlighted`, and the `:focus-visible` focus-ring rule must still win over the selected outline (order the rules accordingly)
- [X] T008 [US1] Run `npm run typecheck` and `npm run build`, then quickstart checks 1–4. For check 3, measure label contrast on the tinted fill for all seven families and lower `--mix-map-selected` until every one passes WCAG AA

**Checkpoint**: Selection is visible and stable on its own; nothing else changed.

---

## Phase 4: User Story 2 - The map follows the lesson step (Priority: P2)

**Goal**: While a build is in use, the map selects that step's operator.

**Independent Test**: quickstart checks 5–7.

- [X] T009 [P] [US2] Create `src/lib/selection.ts` with `selectedNodeFor(view: PanelView): NodeId` (type from `src/lib/urlState.ts`). `node` → its node; `lesson` with `build` set → `getBuild(view.lesson, view.build)?.steps[view.step]?.operator`, falling back to the lesson's operator when undefined or not a map node (`isNodeId`); `lesson` without `build` → `getLesson(view.lesson)?.operator ?? 'root'`; `goal` and `root` → `'root'`
- [X] T010 [US2] In `src/App.tsx`, replace the inline `selectedId` expression with `selectedNodeFor(view)`. Leave the `DetailPanel`/`LessonView` props as they are
- [X] T011 [US2] Run the gates, then quickstart checks 5–7, plus: step through every step of all three Noise builds and confirm the map selects the operator named in each step card (SC-002); in a lesson, "Back to Noise TOP" still returns to the Noise TOP panel, and stepping still replaces (not pushes) history

**Checkpoint**: US1 and US2 both work; the URL contract is unchanged.

---

## Phase 5: User Story 3 - Settings link to their parameters (Priority: P3)

**Goal**: Step-card settings show TouchDesigner's readable names and link to Noise TOP parameter nodes.

**Independent Test**: quickstart checks 8–10.

- [ ] T012 [P] [US3] Create `src/lib/settings.ts` with `settingInfo(operatorId: OperatorNodeId, par: string): { label: string; shortName: string; nodeId?: ParameterNodeId }`. Read the export with `import * as td from '@/content/generated/tdOperators'` and look up `td[operatorType]` (operator type = id without `op:`). `label` = `pars[par].label`, or, if `par` is a tuplet key, the label of its first member, or `par` if neither exists. `nodeId` = `par:<type>.<par>` if `isNodeId`, else `par:<type>.<tuplet>` for the tuplet in `tuplets` that contains `par`, if that is a node
- [ ] T013 [US3] In `src/components/BuildStepper/BuildStepCard.tsx`, add an `onOpenNode: (id: NodeId) => void` prop. Render each setting's `dt` as the readable label followed by the short name in `<code>`. When `nodeId` exists, wrap the label in a `type="button"` with accessible name `uiText.openParameter(label)` that calls `onOpenNode(nodeId)`; otherwise plain text. Style the button as an inline link in `BuildStepCard.css` with tokens only and a visible focus ring
- [ ] T014 [US3] In `src/components/BuildStepper/BuildStepper.tsx`, pass `onOpenOperator` to `BuildStepCard` as `onOpenNode`
- [ ] T015 [US3] Run the gates and measure the JS bundle (gzip): T012's lookup pulls the whole generated export into the bundle (116.5 KB gzip before this feature). If it passes 140 KB, replace the namespace import with a generated labels-only map before moving on. Then quickstart checks 8–10

**Checkpoint**: Settings read clearly and Noise TOP settings open their parameters; Back returns to the step.

---

## Phase 6: User Story 4 - A goal reads as a network (Priority: P4)

**Goal**: The goal's path shows as a boxes-and-wires network with real TouchDesigner wiring.

**Independent Test**: quickstart checks 11–15.

### Content for User Story 4

- [ ] T016 [US4] Build the fabric goal's network in a running TouchDesigner through the TouchDesigner MCP (Audio File In → Audio Spectrum → Analyze → Lag → Math; Math exported to the Noise TOP's Amplitude and Period; Noise TOP as the PBR MAT's height map; Grid SOP and PBR MAT in a Geometry COMP). Record the confirmed wires and references in a gitignored `src/content/goals/audioFabric.notes.md`. If TouchDesigner disagrees with research R6, follow TouchDesigner
- [ ] T017 [US4] In `src/content/types.ts`, replace `GoalStep` with the union from [data-model.md](./data-model.md#goalstep-changed): operator step `{ node: OperatorNodeId; why: string; inputs?: OperatorNodeId[]; references?: OperatorNodeId[] }` and parameter step `{ node: ParameterNodeId; why: string; references?: OperatorNodeId[] }`
- [ ] T018 [US4] In `src/content/goals/audioFabric.ts`, add `inputs`/`references` per T016, and add the `op:geometryCOMP` step after PBR MAT with a one-line `why` in plain language ("Puts the sheet and its material together so it can be rendered."), `inputs: ['op:gridSOP']`, `references: ['op:pbrMAT']`, or whatever T016 confirmed
- [ ] T019 [US4] In `src/lib/contentIndex.ts`, extend the goal checks: every `inputs`/`references` id must be an operator step of the same goal or the operator of one of its parameter steps, and no step may list itself. Throw with the goal id and step node in the message, like the existing checks

### Network for User Story 4

- [ ] T020 [P] [US4] Generalise `src/lib/networkLayout.ts`: `layoutNetwork(items: { id: string; inputs: { id: string; kind: 'wire' | 'reference'; toRow?: number }[]; height: number }[])`. Columns as today (one past the furthest input). Rows stack by cumulative `height + rowGap` per column instead of a fixed `rowHeight`. Edges carry `kind`, and end at `y + nodeHeight/2` or, when `toRow` is set, at that parameter row's centre. Keep `index` on nodes and `fromIndex`/`toIndex` on edges (`BuildNetwork` filters by them to show steps 0..step). Export `NetworkNode`/`NetworkEdge` with the new fields
- [ ] T021 [US4] Create `src/lib/goalNetwork.ts` with `goalNetworkItems(goal)` returning layout items plus per-item `{ operator, name, params: { label, nodeId }[] }`: one item per operator step in path order, plus one for each operator that appears only through parameter steps (inserted where its first parameter step appears), with those parameters as rows. Operator-step `inputs` become `wire` edges; `references` on operator steps become `reference` edges; `references` on parameter steps become `reference` edges into that parameter's row (`toRow`). Height = `nodeHeight + params.length × paramRowHeight`
- [ ] T022 [P] [US4] Create `src/components/shared/NetworkBox/NetworkBox.tsx` and `NetworkBox.css`: a box with family bar, name, operator type, and optional parameter rows. Buttons never nest: without parameter rows the box is one `<g role="button" tabIndex={0}>` (as in builds today); with rows it is a `<g role="group">` whose header (name and type) is one button opening the operator and each row is its own sibling button opening the parameter, all calling `onOpenNode`. Move the box rules from `BuildNetwork.css` into `NetworkBox.css`, renaming classes to the `NetworkBox-` prefix; keep the current-step modifier as a `current` prop
- [ ] T023 [US4] Refactor `src/components/BuildStepper/BuildNetwork.tsx` to map build steps to layout items (all `wire`, fixed height) and render `NetworkBox`. Steps 0..step only, as today. Compare all three Noise builds before and after: positions and wiring must match
- [ ] T024 [US4] Create `src/components/GoalView/GoalNetwork.tsx` and `GoalNetwork.css`: an SVG labelled `uiText.goalNetworkLabel(title)` with edges first (wire solid; reference dashed with `--size-network-reference-dash`) and `NetworkBox` per item; activating a box or parameter row calls `onOpenNode`. Scrolls horizontally inside the panel like `BuildNetwork`
- [ ] T025 [US4] In `src/components/GoalView/GoalView.tsx`, add a section headed `uiText.goalNetworkHeading` with `GoalNetwork` above the numbered path. Keep the path list and the map route highlight unchanged
- [ ] T026 [US4] Run the gates, then quickstart checks 11–15 (check 14: break one `references` entry on purpose, confirm the load error, revert)

**Checkpoint**: All four stories work independently.

---

## Phase 7: Polish & Cross-Cutting Concerns

- [ ] T027 [P] Keyboard pass (quickstart 13): setting links, network boxes and parameter rows are reachable and operable with Enter/Space and show `--color-focus-ring`; the map stays keyboard-pannable. Fix in the owning component
- [ ] T028 [P] Reduced-motion and mobile pass: with reduced motion on, no map animation anywhere; below the `md` breakpoint, setting and network links work from the panel overlay and Back returns to it
- [ ] T029 Run `npm run typecheck` and `npm run build`; confirm the JS bundle is ≤ 150 KB gzip
- [ ] T030 Run all 15 checks in [quickstart.md](./quickstart.md) and fix any failure

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: no dependencies.
- **Foundational (Phase 2)**: empty.
- **US1 (Phase 3)**: after Setup.
- **US2 (Phase 4)**: after Setup. Independent of US1 (works with today's `focus`), but best checked after US1 so the map doesn't re-centre on every step.
- **US3 (Phase 5)**: after Setup. Independent of US1/US2.
- **US4 (Phase 6)**: after Setup. T016 → T017 → T018 → T019; T020 → T021; T022 → T023 and T024; T024 → T025.
- **Polish (Phase 7)**: after the stories you're shipping.

### Within each story

- `src/lib/` functions before the components that call them.
- Gates and quickstart checks close every story.

### Parallel Opportunities

- T001, T002, T003 (different files).
- T004 with T007; T009 and T012 can start any time after Setup.
- In US4: T016 (TouchDesigner) alongside T020 and T022.
- T027 with T028.

---

## Parallel Example: User Story 4

```text
T016 Build the fabric network in TouchDesigner via the MCP
T020 Generalise src/lib/networkLayout.ts
T022 Create src/components/shared/NetworkBox/
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Phase 1 Setup.
2. Phase 3 (US1).
3. Stop and validate with quickstart 1–4. This alone fixes the weakest part of the map: seeing what's selected.

### Incremental Delivery

1. US1 → clear selection.
2. US2 → map matches the lesson step.
3. US3 → settings tie back to parameters.
4. US4 → goals read as a network.
5. Polish.

Commit after each story, as in 001 (`feat: … (Phase N, Txxx–Tyyy)`).

## Notes

- The PBR MAT wiring in the Noise lesson's displacement build (TOPs as `inputs` rather than
  parameter references) is out of scope here; see research R6.
- No URL contract changes. Pilot links keep working.
