# Feature Specification: Topic Lessons

**Feature Branch**: `004-topic-lessons`

**Created**: 2026-12-01

**Status**: Draft

**Input**: User description: "The four coming-soon topics (audio reactivity, feedback loops, instancing, 3D scene basics) are missing information. Each gets a concept, the key operator's parameters, one step-through build checked in TouchDesigner with a result image, swap cards and further links." Scope agreed on 2026-11-30: concept plus one build per topic, as the second of three follow-up features (003 parameter depth, done; 004 topic lessons; 005 goal projects).

## Background

The map shows four topics as "coming soon": Audio reactivity, Feedback loops, Instancing and 3D
scene basics. Each lists what it will cover, but there is nothing to learn from yet. These are
the four things beginners most often try right after noise, and the fabric goal and Noise
lesson already point at them.

Feature 003 gave every operator on the map its key parameters, so these lessons can link every
setting they use. The Noise lesson shows the shape a lesson takes. These lessons use the same
shape with one build each instead of three.

## User Scenarios & Testing *(mandatory)*

Acceptance scenarios are checked by hand. The constitution rules out automated tests for now.

### User Story 1 - Learn audio reactivity (Priority: P1)

A beginner wants their visuals to move with music. They open Audio reactivity from the map and
read the idea in plain words: get sound in, split it into frequency bands, measure each band,
smooth it, then remap it to drive a parameter. They step through one build that does exactly
that, see what each operator is for, and finish with swap cards that show what goes wrong
without smoothing or remapping.

**Why this priority**: It's the most requested next step, the fabric goal already depends on
its ideas, and every audio operator it needs already has parameters from feature 003.

**Independent Test**: Open the topic, step through the build from first to last operator, and
rebuild it in TouchDesigner from the app alone.

**Acceptance Scenarios**:

1. **Given** the map, **When** the visitor selects Audio reactivity, **Then** it opens a full
   lesson instead of a "coming soon" note.
2. **Given** the lesson, **When** the visitor reads it, **Then** it has, in order: concept, the
   key operator's parameters, one step-through build, swap cards, and further links.
3. **Given** the build, **When** the visitor steps through it, **Then** each step shows the
   operator, why it is there, and its key settings, with every setting linking to its parameter.
4. **Given** the last step, **When** the visitor reaches it, **Then** they see a result image
   captured from TouchDesigner.

---

### User Story 2 - Learn feedback loops (Priority: P2)

A beginner has seen trails and echoes in other people's work. The Feedback loops lesson explains
that the previous frame is fed back in, nudged and faded, then shows a build that does it, with
swap cards for the classic mistakes (the image blowing out to white, or the loop not fading).

**Why this priority**: It's a signature TouchDesigner look and a common beginner mystery. It
needs one new operator on the map (the Feedback TOP).

**Independent Test**: Same as Story 1, for the feedback lesson.

**Acceptance Scenarios**:

1. **Given** the map, **When** the visitor selects Feedback loops, **Then** it opens the lesson,
   whose key operator is the Feedback TOP.
2. **Given** the build, **When** the visitor reaches the Feedback TOP step, **Then** the step
   explains the loop: which operator it reads from and why the image doesn't feed straight back
   into itself.

---

### User Story 3 - Learn instancing (Priority: P3)

A beginner wants thousands of copies of one shape. The Instancing lesson explains drawing one
piece of geometry many times from data, then builds a field of shapes whose positions come from
one operator and whose sizes come from another.

**Why this priority**: It builds on the line build's instancing and is the basis of the
instanced audio grid project in feature 005.

**Independent Test**: Same as Story 1, for the instancing lesson.

**Acceptance Scenarios**:

1. **Given** the lesson, **When** the visitor reads it, **Then** its key operator is the Geometry
   COMP and its parameters section points at the instancing parameters.
2. **Given** the build, **When** it finishes, **Then** the result shows many copies arranged and
   sized by data, not by hand.

---

### User Story 4 - Learn 3D scene basics (Priority: P4)

A beginner opens TouchDesigner's 3D side for the first time. The lesson explains the minimum
scene (geometry, material, camera, light and render) and builds one, so later 3D builds make
sense.

**Why this priority**: The 3D displacement build already uses these pieces without explaining
the whole scene, so this mostly gives context to existing content.

**Independent Test**: Same as Story 1, for the 3D basics lesson.

**Acceptance Scenarios**:

1. **Given** the lesson, **When** the visitor reads it, **Then** its key operator is the Render TOP.
2. **Given** the build, **When** the visitor steps through it, **Then** they meet each of the five
   pieces (geometry, material, camera, light, render) in a sensible order, each with why it's needed.

### Edge Cases

- **A lesson needs an operator that isn't on the map yet** (such as the Feedback TOP): it is
  added with its key parameters, following feature 003's rules.
- **Two lessons would have the same key operator**: each operator opens at most one lesson. 3D
  basics uses the Render TOP so that Instancing can use the Geometry COMP.
- **Links to a topic** from existing content (the Noise lesson's "Where next", the fabric goal)
  open the lesson instead of the old "coming soon" note.
- **Old shared links** to a "coming soon" topic open its lesson instead.
- **A build that can't be shown as a still image** (feedback trails, audio motion): the result
  image is a still frame, and the lesson says the real result moves.

## Requirements *(mandatory)*

### Functional Requirements

**Topics**

- **FR-001**: The four "coming soon" topics MUST become full lessons. No "coming soon" topics
  remain on the map.
- **FR-002**: Each topic MUST stay in the same place on the map, and selecting it MUST open its
  lesson.
- **FR-003**: Existing links and shared links to the old topics MUST open the new lessons.

**Lesson shape**

- **FR-004**: Each lesson MUST have, in order: a concept (no more than four short paragraphs),
  its key operator's parameters, exactly one step-through build, swap cards, and further links.
- **FR-005**: Each build MUST be checked by rebuilding it in TouchDesigner 2025, and MUST end with
  a result image captured from TouchDesigner.
- **FR-006**: Every setting in every build MUST link to a parameter node (feature 003's build
  check enforces this).
- **FR-007**: Each lesson MUST have at least three swap cards, each naming the choice, the
  alternative and the visible consequence.
- **FR-008**: The constitution MUST be amended so a lesson's build ladder may have 1–4 builds
  instead of 2–4, since this feature deliberately ships one build per topic.

**Key operators**

| Lesson | Key operator |
|--------|--------------|
| Audio reactivity | Audio Spectrum CHOP |
| Feedback loops | Feedback TOP |
| Instancing | Geometry COMP |
| 3D scene basics | Render TOP |

- **FR-009**: Each operator MUST open at most one lesson.
- **FR-010**: Any operator a build uses that isn't on the map yet MUST be added with its key
  parameters, following feature 003's rules (names from the TouchDesigner export, meanings from
  Derivative's docs, recorded selection notes).

**Content and quality**

- **FR-011**: All writing MUST be original, define jargon on first use, and be checked against
  Derivative's documentation and TouchDesigner itself.
- **FR-012**: Lessons whose real result moves MUST say so next to the still result image.

### Key Entities

- **Lesson**: existing entity. Four new lessons, each with one build.
- **Topic node**: the map node for each topic. It changes from a "coming soon" placeholder to an
  entry point that opens its lesson.
- **Operator**: existing entity. A small number of new operators (at least the Feedback TOP),
  each with parameters.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 4 of 4 topics open a full lesson; 0 "coming soon" notes remain.
- **SC-002**: 4 of 4 builds have been rebuilt in TouchDesigner and produce their described
  result, with a captured result image.
- **SC-003**: 100% of the settings in the new builds link to a parameter node.
- **SC-004**: Using only a lesson's step-through, the author can rebuild that lesson's build in
  TouchDesigner and get the described result.
- **SC-005**: Every lesson has at least 3 swap cards.
- **SC-006**: Old links to the four topics still work.

## Assumptions

- One build per lesson, as agreed. More builds can be added later without changing the shape.
- Audio for the audio build comes from a file that ships with TouchDesigner or is clearly
  replaceable, so the lesson works without the author's own music.
- The instancing and 3D builds reuse operators already on the map where they can, so new
  operators stay few (expected: Feedback TOP, plus a simple shape SOP for instancing and 3D).
- No new interface components: lessons reuse the Noise lesson's views.
- Out of scope: goal projects (005), live audio demos in the browser, playground controls for
  these topics, automated tests.
