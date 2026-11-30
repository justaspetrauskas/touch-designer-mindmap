# Feature Specification: Map Follows the Explanation

**Feature Branch**: `002-map-follows-explanation`

**Created**: 2026-11-30

**Status**: Draft

**Input**: User description: "Map follows the explanation. Keep the mind map as the browsing view, but make it clear which operator or parameter an explanation comes from. (1) In a lesson, the map selects and reveals the operator of the current build step, and moves as the user steps through. (2) In a build step card, each key setting name (e.g. mono, harmon, tz) links to its parameter node on the map, using the parameter's readable label. (3) A goal's path is shown as a connected boxes-and-wires network in the panel (reusing the lesson's build network view), in order, instead of relying on scattered highlights on the map. (4) The selected node on the map is easier to spot (stronger selected style), and is always brought into view, including when opened from a direct link. Out of scope: replacing the mind map with a network view, the draggable split between map and panel, new lessons or goals."

## Background

A review of the Noise pilot on 2026-11-30 found that the mind map works for browsing ("where
does this live?") but the link between an explanation and its source is weak:

- The selected node is marked only by a bold label and a slightly thicker line. Opened from a
  direct link, the map starts at the root view and then animates across to the node, so for
  the first moment the node is off-screen. (The review first read this as the node staying
  off-screen; a recheck during planning showed it does arrive.) The map also re-centres on
  every selection, even when the node was already in view.
- In a lesson, the map stays on the Noise TOP while the current build step is about another
  operator (for example the Attribute Create SOP in the 3D displacement build).
- Build step cards list settings by their short TouchDesigner names (`mono`, `harmon`, `tz`)
  with no link to the matching parameter on the map.
- The audio-reactive fabric goal is a chain of operators, but on the map it shows as
  highlights scattered across the CHOP, TOP, SOP and MAT branches, so order and connections
  are lost.

## User Scenarios & Testing *(mandatory)*

Acceptance scenarios are checked by hand. The constitution rules out automated tests for now.

### User Story 1 - Always see the selected node (Priority: P1)

A visitor selects a node by any route (clicking the map, a breadcrumb, a child chip in the
panel, a link in a lesson or goal, or opening a shared link). The node is clearly marked on
the map and is in view, so they can see where the explanation in the panel comes from.

**Why this priority**: Every other story relies on the map pointing at the right place. It is
also the smallest change and fixes a visible fault (a selected node off-screen).

**Independent Test**: Open a direct link to the Noise TOP's Period parameter in a fresh tab.
Period is in view and clearly marked without touching the map.

**Acceptance Scenarios**:

1. **Given** a fresh tab, **When** the visitor opens a link to any node, **Then** the map opens
   already showing that node (no animated pan from the root view), revealed and marked as
   selected.
2. **Given** a node selected from the panel (breadcrumb, child chip, lesson or goal link),
   **When** the map updates, **Then** the node is in view and marked as selected.
3. **Given** the map with one selected node, **When** the visitor scans it, **Then** the
   selected node stands out from its siblings at a glance by more than weight alone (for
   example a filled background behind the label in the node's family colour), and stays
   distinguishable without relying on colour.
4. **Given** the visitor has panned or zoomed the map by hand, **When** they select a node that
   is already fully in view, **Then** the map does not move.

---

### User Story 2 - The map follows the lesson step (Priority: P2)

A visitor steps through a build in a lesson. As each step comes up, the map selects and
reveals that step's operator, so the left side always matches what the step card is talking
about.

**Why this priority**: This is the clearest mismatch found in the review: the two halves of
the screen describe different things during most of a build.

**Independent Test**: Open the Noise lesson, pick the 3D displacement build and step to the
Attribute Create SOP step. The map shows the Attribute Create SOP selected and in view.

**Acceptance Scenarios**:

1. **Given** a lesson open on a build step, **When** the step's operator is shown in the card,
   **Then** the map selects and reveals that operator.
2. **Given** the visitor steps forward or back, **When** the step changes, **Then** the map
   moves to the new step's operator.
3. **Given** the lesson is open with no build step on screen (the concept, anatomy, swaps or
   further parts), **When** the visitor reads it, **Then** the map shows the lesson's own
   operator (the Noise TOP), as today.
4. **Given** reduced motion is on, **When** the map moves to a new step, **Then** it jumps
   without animation.

---

### User Story 3 - Settings link to their parameters (Priority: P3)

In a build step card, each key setting reads with the parameter's readable name (for example
"Monochrome" alongside `mono`), and, where that parameter exists on the map, activating it
selects the parameter on the map and opens its explanation.

**Why this priority**: It ties the numbers in a build to the parameter explanations the
visitor has already met, but it only adds value once the map follows the step (Story 2).

**Independent Test**: In the Noise lesson's 2D colour texture build, step 1, activate the
`tz` setting. The map selects Translate under the Noise TOP and the panel shows its explanation.

**Acceptance Scenarios**:

1. **Given** a step card with key settings, **When** the visitor reads a setting, **Then** they
   see the readable parameter name with the short TouchDesigner name kept next to it.
2. **Given** a setting whose parameter is a node on the map, **When** the visitor activates it,
   **Then** the map selects and reveals that parameter and the panel shows its explanation.
3. **Given** a setting whose parameter is not on the map, **When** the visitor reads it,
   **Then** it shows as plain text, not a link.
4. **Given** the visitor followed a setting link, **When** they go back, **Then** they return to
   the same lesson, build and step.

---

### User Story 4 - A goal reads as a network (Priority: P4)

A visitor opens the audio-reactive fabric goal. Alongside the numbered path, the panel shows
the goal as a boxes-and-wires network in the same style as the lesson's build network, so the
visitor sees the order of the chain and what feeds what. Each box links to its node on the map.

**Why this priority**: It replaces scattered highlights with the view that actually explains a
chain, but it needs more content and layout work than the other stories.

**Independent Test**: Open the fabric goal. The panel shows Audio File In → Audio Spectrum →
Analyze → Lag → Math feeding the Noise TOP's Amplitude, and the sheet and material steps,
readable without zooming the map.

**Acceptance Scenarios**:

1. **Given** the goal is open, **When** the visitor views the panel, **Then** they see the path
   as a network of boxes coloured by operator family, in path order, using the same visual
   language as lesson builds.
2. **Given** the network, **When** the visitor activates a box, **Then** the map selects and
   reveals that node and the panel shows its explanation.
3. **Given** the network, **When** the visitor reads the wiring, **Then** it reflects
   real TouchDesigner wiring recorded in the goal content: operator steps are boxes wired to
   what feeds them, parameter steps (Amplitude, Period, Translate) appear on the box of the
   operator they belong to, and a CHOP driving a parameter (Math CHOP → Amplitude) is drawn
   as a visibly different wire from an operator-to-operator connection. The goal gains a
   Geometry COMP step, the place where the Grid SOP sheet and the PBR MAT meet in
   TouchDesigner, so the network ends in one connected piece.
4. **Given** the goal is open, **When** the visitor looks at the map, **Then** the path is still
   highlighted on the map as today, but the panel's network is the main explanation of order.

---

### Edge Cases

- A lesson step's operator sits in a collapsed branch: its ancestors expand to reveal it.
- The same operator appears in two consecutive steps: the map stays put.
- A step's operator has no node on the map: the map keeps the lesson's operator selected
  and nothing breaks.
- A setting's parameter exists on the map but under a different operator than the step's:
  the link goes to the parameter of the step's own operator only.
- A direct link to an unknown node: the existing "couldn't find" notice and fallback to the
  start still apply.
- Narrow screens (panel as overlay): following a setting or network link closes nothing
  unexpectedly; the visitor can still return with back.
- Keyboard: every new link (settings, network boxes) is reachable and operable by keyboard
  with a visible focus ring.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The map MUST reveal (expand the ancestors of) and bring into view the selected
  node whenever the selection changes, by any route. On first load from a link the map MUST
  start on the node without animating from the root view.
- **FR-002**: The map MUST NOT move when the newly selected node is already fully in view.
- **FR-003**: The selected node MUST be marked by a style that stands out from siblings at a
  glance, is not colour-only, and meets WCAG AA contrast.
- **FR-004**: While a lesson build step is on screen, the map MUST select and reveal that
  step's operator, and update as the visitor steps forward or back.
- **FR-005**: When no build step is on screen, or the step's operator has no map node, the map
  MUST select the lesson's own operator.
- **FR-006**: Map movement MUST respect reduced motion (jump instead of animate).
- **FR-007**: Each key setting in a step card MUST show the parameter's readable name together
  with its TouchDesigner short name.
- **FR-008**: A key setting MUST be a link to its parameter node when that parameter of the
  step's operator is on the map, and plain text otherwise.
- **FR-009**: Following a setting link MUST be reversible with the browser's back action,
  returning to the same lesson, build and step.
- **FR-010**: The goal view MUST show the goal's path as a boxes-and-wires network in the same
  visual language as lesson builds (family colours, box with name and operator type).
- **FR-011**: Each box in the goal network MUST link to its node on the map.
- **FR-012**: The goal network MUST show real TouchDesigner wiring recorded in the goal
  content: each operator step states what feeds it, parameter steps are shown on their
  operator's box, and parameter-driving links are drawn differently from operator wires.
  Unknown node ids MUST fail type-checking; a link to an operator that isn't part of the goal
  MUST fail the content checks that run when the content loads, like the existing goal checks.
- **FR-013**: All new links and network boxes MUST be keyboard reachable and operable with a
  visible focus ring.
- **FR-014**: Operator and parameter names shown MUST match TouchDesigner, taken from the
  existing exported data, not typed by hand.

### Key Entities

- **Selection**: the one node the map and panel are about. Now driven by the lesson step as
  well as by direct selection.
- **Build step setting**: a parameter value in a step card. Gains a readable label and an
  optional link to a parameter node.
- **Goal path**: the ordered steps of a goal (operators and parameters). Shown as a network in
  the panel. Gains wiring: what each operator step is fed by, and which operator a parameter
  step belongs to and what drives it.

## Clarifications

### Session 2026-11-30

- Q: How is the goal network wired? → A: Real TouchDesigner wiring recorded in the goal
  content, parameter steps shown on their operator's box, parameter-driving links drawn
  differently (option A).

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: From a direct link to any node, the selected node is visible on the map without
  any pan, zoom or fit by the visitor, in 100% of the map's nodes.
- **SC-002**: In every step of all three Noise lesson builds, the map's selected node matches
  the operator named in the step card.
- **SC-003**: Every key setting in the Noise lesson shows a readable name, and every setting
  that belongs to the Noise TOP links to its parameter on the map.
- **SC-004**: A first-time visitor can say which node an open explanation belongs to within
  5 seconds of looking at the map, on a hand check of 5 random nodes.
- **SC-005**: The fabric goal's order (sound in → frequencies → levels → smoothing → remap →
  noise → surface) can be read from the panel alone, without the map.
- **SC-006**: Type-check and build pass, and the JS bundle stays within the pilot's 150 KB gzip
  budget.

## Assumptions

- The mind map stays the main browsing view; no other canvas replaces it.
- Only the Noise TOP has parameter nodes on the map today, so only its settings become links.
  Settings for other operators show a readable name where exported data has one, and the short
  name otherwise.
- The goal network reuses the lesson's build network view rather than a new graph component.
- The goal's existing map highlights stay; they are no longer the only explanation of order.
- No new lessons, goals or operators are added. The one content change is a Geometry COMP step
  (an existing map node) added to the fabric goal's path, which also adds it to the goal's map
  highlights. The draggable split between map and panel is a
  separate feature.
- Gates are type-check and build; acceptance is checked by hand, as in the pilot.
