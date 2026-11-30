# Research: Map Follows the Explanation

Context7 libraries checked: `/reactjs/react.dev` (useEffectEvent, observer-in-effect pattern),
`/d3/d3` (d3-zoom `zoomTransform`, `transform.apply`, `zoom.transform`).

## R1. Direct link: why the node looked off-screen

- **Finding**: on load, `useMapZoom` sets the root ("home") transform, then `MindMap`'s reveal
  effect calls `focus()`, which animates from home to the node. A screenshot taken during the
  animation shows the node off-screen. Measured after it settles, the node is in view
  (Period at y≈385 of a 701px map).
- **Decision**: the first reveal after mount jumps (no animation); later reveals animate as
  today, or jump under reduced motion.
- **Rationale**: fixes the visible symptom with one flag on `apply`. No new effect needed.
- **Alternatives**: a `ResizeObserver` to re-focus after layout settles. Rejected: the size is
  already correct when the effect runs, so it would fix nothing.

## R2. Don't move the map when the node is already in view (FR-002)

- **Decision**: add `reveal(box)` to `useMapZoom`. It maps the node's box (dot, line and label,
  from the layout) to screen space with `zoomTransform(svg).apply`, and calls `focus` only if
  any corner falls outside the SVG's size minus a margin constant (`mapZoom.revealMargin`).
- **Rationale**: d3's own `transform.apply` does the maths; one pure check in `src/lib/`.
- **Alternatives**: always centre (today, rejected by FR-002); `scrollIntoView` (doesn't apply
  to a d3-transformed SVG group).

## R3. Selected style (FR-003)

- **Decision**: the selected node's existing hit rectangle gets a tinted fill mixed from its
  family colour and an outline in the family colour, on top of today's bold label and thicker
  line. Each family class sets a `--map-node-family` custom property, and the selected rule uses
  `color-mix()` with a mix amount token. Selected wins over the goal highlight.
- **Rationale**: not colour-only (outline + weight + line), no new elements, tokens only.
  `color-mix()` is in all evergreen browsers.
- **Check**: label text on the tinted fill MUST meet WCAG AA for all seven families
  (quickstart check 3).

## R4. Which node the map selects in a lesson (FR-004, FR-005)

- **Decision**: a pure function `selectedNodeFor(view)` in `src/lib/selection.ts` replaces the
  inline expression in `App.tsx`. For a lesson view with `build` in the URL, it returns that
  step's operator; otherwise the lesson's operator; otherwise the node or root as today.
- **Interpretation**: the build stepper is always rendered, but the visitor has only "reached" a
  build once `build` is in the URL (chosen a build tab, pressed Next/Previous, or followed a
  link to a build). Before that the map stays on the lesson's operator (spec Story 2,
  scenario 3).
- **Rationale**: no new state; the URL contract is unchanged. Consecutive steps on the same
  operator give the same id, so the map stays put.

## R5. Setting names and links (FR-007 to FR-009)

- **Decision**: a pure function `settingInfo(operatorId, par)` in `src/lib/settings.ts` returns
  the readable label from the generated TouchDesigner export (`tdOperators[op].pars[par].label`)
  and the map node id if one exists: first `par:<op>.<par>`, then the tuplet that contains it,
  looked up in the export's own `tuplets` map (`tz` is in `t: [tx, ty, tz]` →
  `par:noiseTOP.t`). No guessing from letter suffixes.
- **Display**: label first, short name in code style next to it (`Translate` `tz`). Labels come
  as exported, so all three of `tx/ty/tz` read "Translate", as in TouchDesigner's own parameter
  dialog.
- **Link**: a button that calls the existing `onOpenNode`, which pushes `?node=`. Back returns to
  the same lesson, build and step (URL contract rule 5).
- **Alternatives**: hand-written labels in lesson content. Rejected by Principle III.

## R6. Goal wiring content (FR-010 to FR-012)

- **Decision**: `GoalStep` becomes a union:
  - operator step: `{ node: OperatorNodeId; why; inputs?: OperatorNodeId[]; references?: OperatorNodeId[] }`
  - parameter step: `{ node: ParameterNodeId; why; references?: OperatorNodeId[] }`

  `inputs` are wires (as in TouchDesigner's network). `references` are links made by a
  parameter (CHOP exports or expressions, a TOP picked in a material's map parameter).
- **Validation**: type-checking rejects unknown ids. At load, `contentIndex.ts` checks each
  `inputs`/`references` id is an operator step of the same goal, or the operator of one of its
  parameter steps (same pattern as the existing goal checks).
- **Fabric goal wiring** (to be confirmed in TouchDesigner via the MCP during implementation):
  Audio File In → Audio Spectrum → Analyze → Lag → Math (wires); Amplitude and Period
  reference Math; Translate has no link (it's a time expression); PBR MAT references Noise TOP
  (height map); Grid SOP stands alone.
- **Open content point**: Grid SOP and PBR MAT only meet inside a Geometry COMP, which the goal
  path doesn't list. Adding an `op:geometryCOMP` step ("puts the sheet and its material
  together"; `inputs: [gridSOP]`, `references: [pbrMAT]`) makes the network complete. Planned
  as a task; it changes an existing goal, it doesn't add one.
- **Side note, not in scope**: the Noise lesson's displacement build wires TOPs into the PBR MAT
  as `inputs`. In TouchDesigner those are parameter references. Logged for a later content pass.

## R7. One network layout for builds and goals

- **Decision**: generalise `layoutNetwork` to take items `{ id, inputs: { id, kind }[], height }`
  where `kind` is `'wire' | 'reference'`. Columns stay "one past the furthest input". Rows stack
  by cumulative height in each column, not a fixed row height. `BuildNetwork` maps steps to
  items (all wires, fixed height), so its output is unchanged.
- `src/lib/goalNetwork.ts` turns a goal into items: one box per operator step, plus one box for
  each operator that only appears through its parameter steps (Noise TOP), with the parameter
  labels as extra rows. A reference into a parameter ends at that parameter's row.
- **Alternatives**: a graph library (Principle VI rejects it); a second layout function
  (duplicate logic).

## R8. Components

- **Decision**: extract the box (family bar, name, type, optional parameter rows) into
  `src/components/shared/NetworkBox/` since builds and goals both use it. Add
  `src/components/GoalView/GoalNetwork.tsx` for the goal's SVG. Reference edges are dashed via a
  token. A box without parameter rows stays one `role="button"` with the existing keyboard
  handling. A box with rows becomes a `role="group"` holding sibling buttons (a header button for
  the operator, one per parameter row), because a button can't contain other buttons: screen
  readers would flatten the rows.
- **Rationale**: the frontend-component-style rule: anything used twice goes in `shared/`.
