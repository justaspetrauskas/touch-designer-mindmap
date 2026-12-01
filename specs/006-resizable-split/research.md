# Research: Resizable Split and Richer Operator Panel

## R1. Resizer semantics

- **Decision**: a `div` with `role="separator"`, `aria-orientation="vertical"`, `tabIndex=0`,
  `aria-controls="details"`, `aria-valuenow/min/max` in pixels, and a visually hidden label
  ("Resize details panel"). Arrow Left/Right change the width by a constant step, Home/End jump to
  min/max, and double-click resets to the default width.
- **Rationale**: the WAI-ARIA window splitter pattern; screen readers announce it as a separator
  with a value, and it's one tab stop.
- **Alternatives**: a range `<input>` (wrong affordance, harder to style as a border); a library
  such as react-resizable-panels (a dependency for about 60 lines of code).

## R2. Dragging

- **Decision**: pointer events with `setPointerCapture` on the separator (the pattern in React's
  own docs), width = right edge of `.App-main` minus `clientX`, clamped. `touch-action: none` on the
  handle. No effects: all state changes happen in event handlers.
- **Rationale**: pointer capture keeps move/up events even when the pointer leaves the thin handle
  or crosses the map's SVG zoom area, so d3-zoom never sees the drag.

## R3. Remembering the width

- **Decision**: `src/lib/panelWidth.ts` holds the width (number or `null` for "default") with
  `subscribe`/`getSnapshot`, read by `useSyncExternalStore`. Loaded once from `localStorage`;
  written on pointer up, on key resize, and on reset (removed). Every storage call is wrapped in
  try/catch; unparseable or out-of-range values become `null`.
- **Rationale**: same pattern as `useUrlState`; React's docs recommend it for browser state. Saving
  on pointer up, not every move, avoids hundreds of writes per drag.

## R4. Limits and window resizing

- **Decision**: CSS does the final clamp: `grid-template-columns: 1fr clamp(var(--size-panel-min-width), var(--panel-width), calc(100% - var(--size-map-min-width)))`.
  With no stored width, `--panel-width` is unset and falls back to today's token (wide for
  lessons). JS clamps the same way using the measured `.App-main` width for `aria-valuemax`.
- **Rationale**: if the window shrinks, CSS keeps the map usable without a resize listener, and the
  stored preference is untouched (spec edge case).
- **Values**: min 400px (today's default), map min 320px, step 32px.

## R5. Usage and neighbours

- **Decision**: `src/lib/operatorUsage.ts` builds two maps once at module load:
  - usage: operator → goals whose path includes it, and lesson builds whose steps include it
    (deduplicated per goal and per build);
  - neighbours: operator → inputs and outputs. Goal steps give `inputs` and `references`
    (reference counts as a connection, per spec). Build step `inputs` are step ids, mapped to that
    step's operator. Self-links are dropped.
- **Rationale**: pure functions over existing content; easy to spot-check against goals.

## R6. Neighbour network drawing

- **Decision**: reuse `layoutNetwork`, `NetworkCanvas` and `NetworkBox`: items are inputs (no
  inputs), the operator (inputs = its inputs), outputs (input = the operator). Edge kind `wire`.
  The current operator's box is marked as selected.
- **Rationale**: same look as goal and build networks, no new layout code.
- **Limit**: busy operators (Render TOP, Geometry COMP) may have 5–6 neighbours; the canvas already
  scrolls sideways inside its box, which is acceptable.

## R7. Parameter cards

- **Decision**: for operator nodes, the existing "Explore" chips become a card grid
  (`grid-template-columns: repeat(auto-fill, minmax(var(--size-param-card-min), 1fr))`), each card
  a button with the parameter label and its one-liner. Other node kinds keep the chips.
- **Rationale**: the grid reflows with the panel width without media queries.
