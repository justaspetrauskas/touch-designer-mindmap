---

description: "Task list for parameter depth for every operator"
---

# Tasks: Parameter Depth for Every Operator

**Input**: Design documents from `specs/003-parameter-depth/`

**Prerequisites**: [plan.md](./plan.md), [spec.md](./spec.md), [research.md](./research.md), [data-model.md](./data-model.md), [quickstart.md](./quickstart.md)

**Tests**: None, by constitution. The gates are `npm run typecheck` and `npm run build`. After T005, `build` also runs the content checks in Node.

**Organization**: By user story. US1 covers the 22 operators that lessons and goals use, US2 the other 15, and US3 readability.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependency on an unfinished task)
- **[Story]**: US1–US3

## How to write each operator's parameters (applies to T008–T011 and T014–T017)

For every operator in a content task:

1. Run `node scripts/docs/extract_params.mjs <tdType>`. It writes Derivative's parameter
   descriptions for that operator to the scratchpad (never into the repo).
2. Choose parameters by research §2: lesson and goal settings first, then main-page parameters
   that change what you see, then reference parameters. Stop at 8. Use a group name (`t`,
   `color`, `resolution`) wherever the export has a multi-member group.
3. Write each `Parameter` in the operator's `src/content/operators/<tdType>.ts`, in
   TouchDesigner's order:
   - `tdName`, plus `label` exactly as TouchDesigner shows it
   - `visualEffect`, `oneLiner`, `whenToUse` (saying when it has no effect, if that applies)
   - `insteadOf`, and optional `deeper`

   Write in your own words from the docs reference, match the Noise TOP's depth, and define
   jargon on first use.
4. Where the docs are thin or ambiguous, check the behaviour in TouchDesigner through the MCP
   and note it in `selection-notes.md`.
5. Add the operator's row to `specs/003-parameter-depth/selection-notes.md`.

---

## Phase 1: Setup

- [X] T001 Install `vite-node` as a dev dependency in `package.json`
- [X] T002 [P] Create `specs/003-parameter-depth/selection-notes.md` with a table (Operator | Parameters | Used by lessons | Reasoning) and one empty row for each of the 37 operators other than the Noise TOP
- [X] T003 [P] Write `scripts/docs/extract_params.mjs`. It takes a `tdType`, reads the operator's `docsUrl` from `src/content/operators/<tdType>.ts`, fetches the page, and extracts each "Label `name` - description" entry. It writes them as plain text to the session scratchpad directory, given as the second argument, and never into the repo

---

## Phase 2: Foundational (Blocking)

- [X] T004 Create `src/lib/contentChecks.ts`. Run at module load, it collects all failures and then throws one error listing them, for these rules:
  1. **Group**: no parameter `tdName` may be a member of a multi-member group in `tdLabels[tdType].tuplets`.
  2. **Order**: each operator's `parameters` must follow `tdLabels[tdType].labels` key order, using a group's first member for its position.
  3. **Count**: every operator has at least 1 parameter.
  4. **Link**: every build-step setting resolves via `settingInfo(step.operator, setting.par).nodeId`, and every goal parameter step resolves to a node.
  5. **Filled**: every parameter's `visualEffect`, `oneLiner` and `whenToUse` (and `insteadOf` text) are at least 15 characters.
- [X] T005 Import `@/lib/contentChecks` for its side effect in `src/main.tsx`, and change the `build` script in `package.json` to `tsc -b && vite-node src/lib/contentChecks.ts && vite build`
- [X] T006 Run `npm run build` and confirm it fails. Record the reported dead links (expected: 63 settings on 22 operators) and the operators with no parameters (expected: 37) at the top of `selection-notes.md` as the work queue

**Checkpoint**: The build fails with the expected lists. Nothing else changed

---

## Phase 3: User Story 1 - Look up any setting a build uses (Priority: P1) 🎯 MVP

**Goal**: The 22 operators used by lessons and goals get their full key-parameter set, so all 63 settings link

**Independent Test**: quickstart checks 2–3. Every setting in the three Noise builds and the fabric goal links to a fully explained parameter

- [ ] T007 [US1] Re-export TouchDesigner names if the export is older than TouchDesigner's current build (`scripts/td/export_params.py`, then `node scripts/td/export_labels.mjs`), so `tdLabels.ts` order is current
- [ ] T008 [P] [US1] TOP operators: `levelTOP`, `constantTOP`, `compositeTOP`, `transformTOP`, `moviefileinTOP`, `renderTOP`, `rgbkeyTOP`, `rampTOP` in `src/content/operators/`. Level TOP is expected to need exactly its 8 lesson settings
- [ ] T009 [P] [US1] CHOP operators: `selectCHOP`, `analyzeCHOP`, `mathCHOP`, `resampleCHOP`, `renameCHOP`, `toptoCHOP` in `src/content/operators/`. Resample's Method, Unit Values, Start/End and Time Slice need checking in TouchDesigner, as the pilot found the docs alone misleading
- [ ] T010 [P] [US1] SOP operators: `gridSOP`, `attributecreateSOP`, `lineSOP` in `src/content/operators/`. Attribute Create has only 3 parameters, so record that exception
- [ ] T011 [P] [US1] MAT and COMP operators: `pbrMAT`, `geometryCOMP`, `environmentlightCOMP`, `lightCOMP`, `cameraCOMP` in `src/content/operators/`. PBR MAT is expected to need its 8 lesson settings. Geometry COMP's lesson settings `rx`/`rz` resolve to its Rotate group
- [ ] T012 [US1] Run `npm run build`. The link rule must pass (0 dead links), and the count rule lists only the 15 US2 operators
- [ ] T013 [US1] Browser check, quickstart 2–3: step through all three builds and the fabric goal, and follow `geo1`'s `rx` to the Rotate node

**Checkpoint**: All 63 settings link (SC-001)

---

## Phase 4: User Story 2 - Explore an operator's key parameters (Priority: P2)

**Goal**: The remaining 15 operators get their key parameters

**Independent Test**: quickstart checks 4–5 for these operators

- [ ] T014 [P] [US2] TOP operators: `normalmapTOP`, `ssaoTOP`, `choptoTOP`, `nullTOP`, `outTOP` in `src/content/operators/`. Null and Out are expected to be exceptions with fewer than 4
- [ ] T015 [P] [US2] CHOP operators: `mergeCHOP`, `noiseCHOP`, `soptoCHOP`, `nullCHOP` in `src/content/operators/`
- [ ] T016 [P] [US2] Audio CHOP operators: `audiofileinCHOP`, `audiodeviceinCHOP`, `audiospectrumCHOP`, `lagCHOP` in `src/content/operators/`. These are what feature 004's audio lesson will build on, so match the fabric goal's wording
- [ ] T017 [P] [US2] `choptoSOP` and `noisePOP` in `src/content/operators/`. Noise POP is the GPU geometry path, so check its parameters in TouchDesigner as well as the docs
- [ ] T018 [US2] Run `npm run build`. All five rules pass

**Checkpoint**: Every operator has parameters. All checks pass

---

## Phase 5: User Story 3 - The map stays easy to read (Priority: P3)

**Goal**: The start view is unchanged, and every operator's parameter list is readable

**Independent Test**: quickstart checks 1 and 4

- [ ] T019 [US3] Browser check: the start view matches the main branch (compare node labels with and without this feature). Then expand every operator in turn, checking for overlapping labels. Fix any layout issue in `src/constants/map.ts` only if one appears
- [ ] T020 [US3] Order check: for five operators from different families, compare the parameter order on the map with the order on their Derivative docs page and in TouchDesigner's parameter dialog (MCP screenshot of the dialog)

---

## Phase 6: Polish & Cross-Cutting

- [ ] T021 [P] Review `selection-notes.md`: all 37 rows filled, every exception to 4–8 explained
- [ ] T022 [P] Accessibility check: run axe (loaded temporarily from the scratchpad, as in the pilot) on an operator with its parameters expanded and its panel open. Remove the temporary file afterwards
- [ ] T023 Run `npm run build` and check the JS bundle is ≤ 200 KB gzipped. If it's over, report the size before changing anything
- [ ] T024 Update `README.md`'s "Run it" section: `npm run build` now runs the content checks first
- [ ] T025 Run all 8 checks in `specs/003-parameter-depth/quickstart.md`

---

## Dependencies & Execution Order

- **Setup (Phase 1)**: none. T002 and T003 run in parallel after T001
- **Foundational (Phase 2)**: T004 → T005 → T006. Blocks every content task, because its failure list is the work queue
- **US1 (Phase 3)**: after Phase 2. T007 first, then T008–T011 in parallel, then T012 and T013
- **US2 (Phase 4)**: after Phase 2. Independent of US1, since the files differ, so T014–T017 can run alongside T008–T011. T018 after all of them
- **US3 (Phase 5)**: after US1 and US2
- **Polish (Phase 6)**: last

## Parallel Example

```text
Task: "T008 TOP operators used by lessons"
Task: "T009 CHOP operators used by lessons"
Task: "T010 SOP operators used by lessons"
Task: "T011 MAT and COMP operators used by lessons"
```

## Implementation Strategy

1. Phases 1–2: the build fails with the 63-link work queue.
2. US1 (MVP): every existing lesson and goal setting links. Stop and check.
3. US2: the remaining operators.
4. US3 and polish.

## Notes

- T007 and the TouchDesigner checks in T009, T017 and T020 need TouchDesigner 2025 open with the MCP server.
- Docs text extracted in T003 stays in the scratchpad: Derivative's wording is never copied into the repo.
