---

description: "Task list for resizable split and richer operator panel"
---

# Tasks: Resizable Split and Richer Operator Panel

**Tests**: None, by constitution. The gates are typecheck and build.

Components render only; logic goes in `src/hooks/` and `src/lib/`, values in `src/constants/` and
`src/styles/tokens.css`. Look up any React API used via Context7 before coding.

## Phase 1: Foundation

- [X] T001 [P] Add tokens `--size-panel-min-width` (400px), `--size-map-min-width` (320px), `--size-resizer-width` and `--size-param-card-min` to `src/styles/tokens.css`
- [X] T002 [P] Create `src/constants/panel.ts` with the keyboard step (32), the minimum widths as numbers matching the tokens, and the storage key
- [X] T003 [P] Add copy to `src/constants/uiText.ts`: resizer label, "Used in" heading, goals/lessons sub-labels, empty state, connections heading and network label, parameters heading
- [X] T004 Create `src/lib/panelWidth.ts`: parse and clamp, defensive load/save/remove of `localStorage`, and a store with `subscribe`, `getSnapshot`, `set`, `reset` (research R3)
- [X] T005 [P] Create `src/lib/operatorUsage.ts`: `getOperatorUsage(id)` and `getOperatorNeighbours(id)` built once from goals and lesson builds (data-model)
- [X] T006 Run `npm run typecheck`

**Checkpoint**: commit Phase 1.

## Phase 2: US1 - Drag the border to resize the panel (P1) 🎯 MVP

- [ ] T007 [US1] Create `src/hooks/usePanelWidth.ts`: reads the store with `useSyncExternalStore`, handles pointer down/move/up with pointer capture (width = main's right edge minus `clientX`, clamped), arrow/Home/End keys, double-click reset, and returns the current, min and max values for ARIA
- [ ] T008 [US1] Create `src/components/PanelResizer/PanelResizer.tsx` and `.css`: `role="separator"`, vertical, focusable, `aria-controls="details"`, value attributes, visually hidden label, visible focus ring, `touch-action: none`, hidden below 768px
- [ ] T009 [US1] In `src/App.tsx` and `src/App.css`: put the resizer between map and panel, set `--panel-width` on `.App-main` only when a width is stored, and clamp the panel column in CSS (research R4) while keeping the lesson default wider
- [ ] T010 [US1] Browser: quickstart checks 1–6

**Checkpoint**: commit Phase 2.

## Phase 3: US2 - See where an operator is used (P2)

- [ ] T011 [US2] Create `src/components/DetailPanel/DetailPanelUsedIn.tsx` and `.css`: goals and lesson builds as buttons (open goal; open lesson at that build), or the empty state
- [ ] T012 [US2] Show it for operator nodes in `src/components/DetailPanel/DetailPanel.tsx`, wiring `onOpenGoal` and a new `onOpenBuild` from `src/App.tsx`
- [ ] T013 [US2] Browser: quickstart check 7

**Checkpoint**: commit Phase 3.

## Phase 4: US3 - See what an operator connects to (P3)

- [ ] T014 [US3] Add `neighbourNetworkItems(id)` to `src/lib/operatorUsage.ts` (inputs, the operator, outputs as `NetworkItem`s for `layoutNetwork`)
- [ ] T015 [US3] Create `src/components/DetailPanel/DetailPanelNeighbours.tsx` using `NetworkCanvas` and `NetworkBox` (current operator marked selected; boxes open their operator); left out when there are no neighbours
- [ ] T016 [US3] Show it for operator nodes in `DetailPanel.tsx`, then browser: quickstart check 8, including Render TOP and Geometry COMP for width

**Checkpoint**: commit Phase 4.

## Phase 5: US4 - Scan parameters at a glance (P4)

- [ ] T017 [US4] Create `src/components/DetailPanel/DetailPanelParams.tsx` and `.css`: card grid (label and one-liner) that reflows with `auto-fill`; use it instead of `DetailPanelChildren` for operator nodes
- [ ] T018 [US4] Browser: quickstart check 9

**Checkpoint**: commit Phase 5.

## Phase 6: Polish

- [ ] T019 Run `npm run build`, check the bundle stays ≤ 200 KB gzipped, and check reduced motion (no transition on the panel width)
- [ ] T020 axe on operator, lesson and goal views at default and widened widths (temporary file, removed afterwards); quickstart checks 10–12
- [ ] T021 Mark the spec Status as Implemented

**Checkpoint**: commit Phase 6.

## Dependencies

- Phase 1 blocks everything. US1 needs T001, T002, T004. US2 and US3 need T003 and T005.
- US2, US3 and US4 all edit `DetailPanel.tsx`, so they run in order, not in parallel.
- T001, T002, T003 and T005 touch different files and can run together.

## Implementation strategy

MVP is US1 (the resizer), the change asked for directly. Each later story adds one section to the
operator page and can ship on its own.
