# Feature Specification: Resizable Split and Richer Operator Panel

**Feature Branch**: `006-resizable-split`

**Created**: 2026-12-01

**Status**: Implemented

**Input**: User description: "The right sidebar should be draggable to extend the width… there's a lot of empty space. I like seeing the connectivity and a simple way of showing different parts when choosing I want to, but I feel like it's not optimal." Direction agreed on 2026-12-01: option 1, a resizable split with a richer detail panel (the network-first canvas and focus view were set aside as possible later view modes).

## Background

On a wide screen the map takes about 70% of the width, but only one branch is open at a time,
so most of it is empty grid. The detail panel is a fixed 400px (560px for lessons) and its
operator page ends after a few short sections. The visitor can't choose how much room the
explanation gets, and the panel doesn't show what the app already knows about an operator:
which goals and lessons use it, and what it's usually wired to.

## User Scenarios & Testing *(mandatory)*

Acceptance scenarios are checked by hand. The constitution rules out automated tests for now.

### User Story 1 - Drag the border to resize the panel (Priority: P1)

A visitor reading a lesson wants more room for the build images and steps, so they drag the
border between the map and the panel to the left. Later, exploring the map, they drag it back.
When they return to the app another day, the panel is the width they left it.

**Why this priority**: It's the change the visitor asked for directly, and it fixes the empty
space for every view (operators, lessons, goals, playground), not just one.

**Independent Test**: On a wide screen, drag the border both ways, resize with the keyboard,
reload the page, and check the width is kept and nothing overflows.

**Acceptance Scenarios**:

1. **Given** a wide screen, **When** the visitor drags the border, **Then** the panel widens or
   narrows with the pointer, and the map fills the rest of the width.
2. **Given** the border has keyboard focus, **When** the visitor presses the left or right arrow
   keys, **Then** the panel widens or narrows in steps, and Home/End jump to the minimum and
   maximum width.
3. **Given** the visitor resized the panel, **When** they reload or come back later, **Then** the
   panel opens at the width they chose.
4. **Given** the visitor drags past the limits, **Then** the panel stops at its minimum or
   maximum width; neither the map nor the panel becomes unusably narrow.
5. **Given** a narrow screen (phone), **Then** no drag handle shows, and the panel stays a sheet
   below the map as today.
6. **Given** the visitor double-clicks the border, **Then** the panel returns to its default width.

---

### User Story 2 - See where an operator is used (Priority: P2)

A beginner opens the Level TOP and wants to know where it matters. The panel lists the goals
and lessons that use it ("Generative kaleidoscope", "Feedback loops: trails"), each opening that
goal or lesson.

**Why this priority**: It turns a dictionary entry into a doorway to real projects, which is the
app's goal-first idea, using content that already exists.

**Independent Test**: Open several operators and check each listed goal or lesson really uses
the operator and opens when chosen.

**Acceptance Scenarios**:

1. **Given** an operator used in goals or lesson builds, **When** the visitor opens it, **Then**
   a "Used in" section lists each goal and lesson build by name, and selecting one opens it.
2. **Given** an operator used nowhere, **Then** the section shows a short empty state instead of
   being blank.

---

### User Story 3 - See what an operator connects to (Priority: P3)

A beginner looking at the Feedback TOP wants to know what usually feeds it and what it feeds.
The panel shows a small network: the operators wired into it on the left, the ones it feeds on
the right, each opening that operator.

**Why this priority**: The visitor said they like seeing connectivity; this shows it for a
single operator without leaving its page.

**Independent Test**: Open operators with known wiring in goals and lessons and check the
inputs and outputs shown match those networks.

**Acceptance Scenarios**:

1. **Given** an operator that appears wired in any goal or lesson build, **When** the visitor
   opens it, **Then** a small network shows its inputs and outputs, each operator appearing once.
2. **Given** the visitor selects an operator in that network, **Then** the map and panel open it.
3. **Given** an operator with no wiring in any goal or build, **Then** the network is left out
   (the "Used in" empty state already explains it).

---

### User Story 4 - Scan parameters at a glance (Priority: P4)

A beginner opens an operator with eight parameters. Instead of a long single column, the
parameters appear as compact cards (name and one-liner) that flow into more columns as the
panel gets wider. Selecting a card opens that parameter, as the list does today.

**Why this priority**: It uses the extra width from Story 1 well, but the list already works.

**Independent Test**: Open an operator, widen and narrow the panel, and check the cards reflow
and each opens its parameter.

**Acceptance Scenarios**:

1. **Given** an operator with parameters, **When** the panel is wide, **Then** the parameter
   cards show in two or more columns; when narrow, in one.
2. **Given** a parameter card, **When** the visitor selects it, **Then** the map and panel open
   that parameter.

### Edge Cases

- **Window resized after choosing a width**: the panel width is clamped so the map keeps its
  minimum width; the saved preference is kept for when the window is wide again.
- **Saved width unreadable or out of range** (corrupt or from an older version): the default
  width is used.
- **Storage unavailable** (private browsing): resizing still works for the visit; it's just not
  remembered.
- **Lessons default wider today**: one remembered width applies to every view; a visitor who
  never resizes keeps today's defaults (wider for lessons).
- **Same operator twice in one goal or build**: listed once in "Used in" per goal or build, and
  once in the network.
- **Reduced motion**: resizing follows the pointer directly with no animation.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: On wide screens, the border between the map and the panel MUST be draggable with a
  pointer, resizing the panel while the map fills the remaining width.
- **FR-002**: The border MUST be a focusable control with an accessible name that resizes with
  arrow keys, jumps to minimum and maximum with Home and End, and announces its current size.
- **FR-003**: The panel width MUST stay between a minimum (no narrower than today's default) and
  a maximum that leaves the map a usable width.
- **FR-004**: The chosen width MUST be remembered on the visitor's device between visits; a
  double-click on the border MUST restore the default.
- **FR-005**: On narrow screens there MUST be no drag handle, and the panel MUST keep its current
  sheet layout.
- **FR-006**: An operator's panel MUST show a "Used in" section listing every goal and lesson
  build that includes the operator, each opening that goal or lesson, with a short empty state
  when there are none.
- **FR-007**: An operator's panel MUST show a small network of the operators wired into and out
  of it across all goals and lesson builds, each opening that operator; it MUST be left out when
  there's no wiring.
- **FR-008**: An operator's parameters MUST show as compact cards (name and one-liner) that
  reflow into more columns as the panel widens, each opening its parameter.
- **FR-009**: "Used in" and the network MUST be derived from existing goal and lesson content;
  no new written content is required.
- **FR-010**: The map, "I want to…", lessons, goals, playground, URL sharing and the mobile layout
  MUST keep working as today, and the page MUST NOT scroll sideways at any panel width.

### Key Entities

- **Panel width preference**: the visitor's chosen width, stored on their device; absent means
  default.
- **Operator usage**: for one operator, the goals and lesson builds that include it, derived from
  content.
- **Operator neighbourhood**: for one operator, the operators feeding it and fed by it, merged
  across all goals and builds.

## Success Criteria *(mandatory)*

- **SC-001**: On a 1440px-wide screen, a visitor can widen the panel to at least half the screen
  and narrow it back to the default in a single drag each.
- **SC-002**: 100% of resizing is possible by keyboard alone.
- **SC-003**: A chosen width survives a reload in 100% of checks where the device allows storage.
- **SC-004**: Every operator used in a goal or lesson build lists 100% of those goals and builds
  in "Used in" (checked against the content for all operators).
- **SC-005**: No accessibility violations reported by the automated audit on operator, lesson
  and goal views, at default and widened panel sizes.
- **SC-006**: The site stays within its download budget (200 KB compressed).

## Assumptions

- "Wide screen" means the existing tablet breakpoint and up (768px); the phone layout is untouched.
- The default widths stay as today (400px, 560px for lessons); the maximum leaves the map at
  least about a third of the screen.
- One remembered width applies to all views rather than one per view; simpler, and the visitor
  asked for one draggable border.
- Wiring in "connects to" comes from goal inputs and references and lesson build inputs; a
  reference (such as a Render TOP naming its camera) counts as a connection.
- The new sections apply to operator pages; parameter, concept, topic, lesson and goal pages keep
  their current content and just gain the resizable width.
- Out of scope: a network-first canvas or focus view (possible later view modes), new written
  content, automated tests.
