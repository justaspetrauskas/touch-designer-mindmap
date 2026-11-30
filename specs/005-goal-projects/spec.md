# Feature Specification: Goal Projects

**Feature Branch**: `005-goal-projects`

**Created**: 2026-12-01

**Status**: Draft

**Input**: User description: "A couple more projects that help visualise how nodes interconnect with each other, so the user has an idea how to achieve particular effects." Projects agreed on 2026-11-30: audio-reactive particles, webcam feedback trails, instanced audio grid, generative kaleidoscope. This is the third of three follow-up features (003 parameter depth and 004 topic lessons are done).

## Background

Goals answer "I want to make X: which operators, in what order, and why?". Feature 002 made a
goal read as a connected network of boxes and wires. There is only one goal so far (audio-reactive
fabric). Beginners learn most from seeing a whole effect laid out as a network, so this feature
adds four, each combining ideas from the lessons in a new way.

## User Scenarios & Testing *(mandatory)*

Acceptance scenarios are checked by hand. The constitution rules out automated tests for now.

### User Story 1 - Instanced audio grid (Priority: P1)

A beginner wants a row of bars that dance to the music, like a classic spectrum display. They
open the goal and see the network: audio in, split into bands, one box per band, each box's
height from its band. Every box is explained and links to its operator.

**Why this priority**: It combines the audio and instancing lessons directly, and it uses
operators that are all on the map already, so it's the quickest to deliver.

**Independent Test**: Open the goal from "I want to…", read the network and steps, and rebuild it
in TouchDesigner from the app alone.

**Acceptance Scenarios**:

1. **Given** the goals list, **When** the visitor opens this goal, **Then** they see a summary, a
   connected network, the steps with a reason each, a result image, and links to related lessons.
2. **Given** the network, **When** the visitor selects a box, **Then** the map opens that operator.

---

### User Story 2 - Webcam feedback trails (Priority: P2)

A beginner wants their own movement to leave ghostly trails. The goal shows a camera feeding a
feedback loop, with an edge effect so only outlines trail.

**Why this priority**: It's the most personal, immediate effect, and it reuses the feedback lesson.

**Independent Test**: Same as Story 1.

**Acceptance Scenarios**:

1. **Given** the goal, **When** the visitor reads it, **Then** it says how to use a webcam, and
   what to use instead if there's no camera.

---

### User Story 3 - Generative kaleidoscope (Priority: P3)

A beginner wants a hypnotic, symmetrical pattern without any 3D. The goal shows noise feeding a
feedback loop, mirrored into a kaleidoscope, all in TOPs.

**Why this priority**: It shows how far 2D image operators alone can go.

**Independent Test**: Same as Story 1.

---

### User Story 4 - Audio-reactive particles (Priority: P4)

A beginner wants a cloud of points that bursts with the bass. The goal shows audio analysis
driving POP-based geometry on the graphics card.

**Why this priority**: POPs are the newest and least familiar part of TouchDesigner, so this goal
needs the most new content.

**Independent Test**: Same as Story 1.

### Edge Cases

- **An effect that needs two of the same operator**: a goal's network shows each operator once.
  Projects are designed so each operator appears once, or the steps say where a second copy goes.
- **No webcam**: the webcam goal names a stand-in (a movie file) so the effect can still be built.
- **Moving results**: result images are still frames, and say so.
- **Operators not yet on the map**: added with key parameters, following feature 003's rules.

## Requirements *(mandatory)*

- **FR-001**: Four new goals MUST appear in "I want to…" and the start panel: Instanced audio grid,
  Webcam feedback trails, Generative kaleidoscope, Audio-reactive particles.
- **FR-002**: Each goal MUST show a summary, its network (connected boxes and wires), its steps
  with a reason each, and links to the lesson builds it builds on.
- **FR-003**: Each goal MUST be built in TouchDesigner 2025 and checked to produce its described
  effect, and MUST show a result image captured from it, labelled as a still frame where the
  effect moves.
- **FR-004**: Every operator and parameter a goal names MUST exist on the map. Operators that
  don't yet MUST be added with key parameters following feature 003's rules.
- **FR-005**: Goals MAY show a result image. Existing goals without one keep working.
- **FR-006**: Writing MUST be original, define jargon on first use, and match what was checked in
  TouchDesigner.

### Key Entities

- **Goal**: existing entity. It gains an optional result description and result image.
- **Operator**: existing entity. A few new ones (expected: Video Device In TOP, Edge TOP, Mirror
  TOP, and one or two POPs).

## Success Criteria *(mandatory)*

- **SC-001**: 5 goals available (the existing one plus 4 new).
- **SC-002**: 4 of 4 new goals built in TouchDesigner with a captured result image.
- **SC-003**: 100% of operators and parameters in the new goals link to map nodes (the build check
  enforces this).
- **SC-004**: Using a goal's network and steps alone, the author can rebuild it in TouchDesigner.

## Assumptions

- A goal stays an overview of how operators connect. Exact values live in the lesson builds it
  links to and in its step reasons, as with the fabric goal.
- The webcam goal is prototyped with a movie file standing in for the camera, because the
  TouchDesigner instance used for checking may have no camera access. The goal says so.
- Out of scope: new lessons, live demos in the browser, automated tests.
