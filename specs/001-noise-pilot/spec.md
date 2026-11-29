# Feature Specification: Noise Pilot

**Feature Branch**: `001-noise-pilot`

**Created**: 2026-11-29

**Status**: Draft

**Input**: User description: "Noise pilot for the TouchDesigner mind map: a goal-first learning web app for public TouchDesigner beginners (TD 2025+ with POPs). Grid-paper mind map of operator families with the Noise TOP expanded to parameter level and later topics as coming soon; a detail panel with progressive depth; the full five-part Noise lesson with a three-build ladder and swap cards; a step-through network view per build; a parameter playground approximating the Noise TOP; one goal, audio-reactive fabric with wrinkles. Out of scope: other full lessons, accounts, saving progress, free-text goal search, automated tests."

## User Scenarios & Testing *(mandatory)*

Acceptance scenarios are checked by hand. The constitution rules out automated tests for now.

### User Story 1 - Explore the map and understand any node (Priority: P1)

A beginner opens the site and sees a grid-paper mind map rooted at "TouchDesigner". They
expand the TOP family, then the Noise TOP, and click its parameters one by one. For each node
a detail panel tells them, in plain language, what it is, when to use it, what happens if they
use the obvious alternative instead, and offers more depth on demand.

**Why this priority**: The map and the detail panel are the backbone every other story hangs
on. On their own they already replace "clicking around in TouchDesigner" with a guided overview.

**Independent Test**: Open the site, navigate to Noise TOP → Period using only the map, and
read its details. Delivers value with no lesson, playground or goal present.

**Acceptance Scenarios**:

1. **Given** the site has just loaded, **When** the visitor looks at the map, **Then** they see
   the root "TouchDesigner" with one branch per operator family (TOP, CHOP, SOP, POP, DAT, MAT,
   COMP), drawn as curved branches ending in dots with labels above the lines on a grid
   background.
2. **Given** a collapsed branch, **When** the visitor activates it, **Then** its children appear;
   activating it again collapses them.
3. **Given** the Noise TOP is expanded, **When** the visitor views its children, **Then** they see
   Type, Seed, Period, Harmonics, Harmonic Spread, Harmonic Gain, Roughness, Exponent,
   Amplitude, Offset, Monochrome, Aspect Correct, Transform Order and Translate.
4. **Given** any node, **When** the visitor selects it, **Then** the map focuses it (other
   branches dim), a breadcrumb shows its path from the root, and the detail panel shows its
   one-liner, when to use it, and its "instead of…" entry; "go deeper" content opens only on
   request.
5. **Given** a large map, **When** the visitor pans or zooms, **Then** the map moves smoothly
   and a control returns it to the default view.
6. **Given** a "coming soon" node (audio reactivity, feedback loops, instancing, 3D scene
   basics), **When** the visitor selects it, **Then** the panel says it is coming and lists what
   the lesson will cover.

---

### User Story 2 - Follow a build step by step (Priority: P2)

From the Noise TOP, the beginner opens the Noise lesson: a short concept explanation, then a
ladder of three builds (2D colour texture → 3D displacement → procedural line animation). In
each build they step through the network one operator at a time: the operator appears in a
TouchDesigner-style diagram coloured by family, with why it is there and the parameter values
that matter. They finish with swap cards that show what goes wrong with common alternatives.

**Why this priority**: This is the core teaching: turning one source into a texture, a
surface and animation data, and learning the family conversions along the way.

**Independent Test**: Open the Noise lesson, step through all three builds from first to last
operator, then rebuild any one of them in TouchDesigner using only the app.

**Acceptance Scenarios**:

1. **Given** the Noise lesson, **When** the visitor opens it, **Then** it presents five parts in
   order: concept, anatomy (the parameter map), build ladder, swap cards, further links.
2. **Given** a build, **When** the visitor presses Next, **Then** exactly one more operator is
   added to the diagram, along with its reason and its key parameter values; Previous removes
   it again.
3. **Given** a step where the data changes family (e.g. TOP to CHOP), **When** that operator is
   shown, **Then** it is visibly marked as a converter.
4. **Given** the 2D texture build, **When** the visitor reaches the animation step, **Then** the
   step shows the time-based expression on the Noise Translate parameter and explains why
   Translate animates smoothly while Seed would jump.
5. **Given** the swap cards, **When** the visitor reads them, **Then** each one names the
   choice, the alternative and the visible consequence. All seven listed swaps are present.
6. **Given** an operator in a build, **When** the visitor selects it, **Then** they can jump to
   that operator's node on the map.

---

### User Story 3 - Start from an idea: audio-reactive fabric (Priority: P3)

A beginner arrives with an idea ("fabric that reacts to audio and wrinkles"). They pick it from
the goals list and see the path: which operator families are involved, in what order and why.
It leads into the displacement build and explains how audio drives the noise (Audio In →
Spectrum/Analyze → Lag → Math → Amplitude and Period).

**Why this priority**: Goal-first entry is the project's main differentiator, but this first
goal reuses Story 2's displacement build, so it comes after it.

**Independent Test**: From the landing view, open the goal and follow it to a clear list of
operators with reasons, without having used the map first.

**Acceptance Scenarios**:

1. **Given** the landing view, **When** the visitor looks for a starting point, **Then** a goals
   entry ("I want to…") is visible alongside the map.
2. **Given** the fabric goal, **When** the visitor opens it, **Then** its operator path is
   highlighted on the map and each step states why it is needed.
3. **Given** the goal's audio steps, **When** the visitor reads them, **Then** they learn to smooth
   the audio before driving a parameter and what happens if they don't (jitter).
4. **Given** the goal, **When** the visitor follows its link, **Then** they land on the
   displacement build in the Noise lesson.

---

### User Story 4 - See what a parameter does (Priority: P4)

On the Noise TOP's parameter nodes or in the lesson, the beginner opens a playground: a live
noise image with sliders named like TouchDesigner's parameters. Dragging Period, Harmonics or
Exponent changes the image immediately. A label says this is an approximation of
TouchDesigner's output.

**Why this priority**: It turns parameter descriptions into something felt rather than read,
but every other story works without it.

**Independent Test**: Open the playground, move each slider, and watch the image change in the
way the matching parameter's description promises.

**Acceptance Scenarios**:

1. **Given** the playground, **When** it opens, **Then** it shows a noise image, one control per
   supported parameter labelled with the TouchDesigner name, and a visible "approximation" note.
2. **Given** any control, **When** the visitor changes it, **Then** the image updates without a
   visible delay.
3. **Given** a parameter node on the map, **When** the visitor selects it, **Then** the detail
   panel offers to open the playground with that control highlighted.
4. **Given** the Seed and Translate controls, **When** the visitor animates each, **Then** Seed
   produces jumps and Translate produces smooth flow, matching the swap card.

### Edge Cases

- **Small screens**: on a phone, map and detail panel cannot sit side by side. The panel
  becomes an overlay that can be dismissed, and the map stays usable by touch (tap, drag,
  pinch).
- **No graphics support**: if the browser cannot run the playground, a static example image
  and a short message replace it. The rest of the site keeps working.
- **Reduced motion**: when the visitor's system asks for reduced motion, pan, zoom and focus
  changes happen without animation.
- **Keyboard only**: every node, branch toggle, step control and slider can be reached and
  operated by keyboard, with a visible focus indicator.
- **Lost in the map**: after heavy panning or zooming, a reset control always brings the root
  back into view.
- **Nodes with no real alternative**: the "instead of…" entry says so explicitly instead of
  being left empty.
- **Direct links**: opening a shared link to a node opens the map focused on that node with
  its details shown. An unknown node in the link falls back to the root with a short notice.

## Requirements *(mandatory)*

### Functional Requirements

**Map**

- **FR-001**: The site MUST show a mind map rooted at "TouchDesigner" with branches for the TOP,
  CHOP, SOP, POP, DAT, MAT and COMP families, drawn as curved branches ending in dots with
  labels above the lines on a grid-paper background.
- **FR-002**: Every operator used in the Noise lesson's builds and the fabric goal MUST appear
  as a node under its family.
- **FR-003**: The Noise TOP node MUST expand to its parameters: Type, Seed, Period, Harmonics,
  Harmonic Spread, Harmonic Gain, Roughness, Exponent, Amplitude, Offset, Monochrome, Aspect
  Correct, Transform Order and Translate (list confirmed against TouchDesigner 2025.33230).
- **FR-004**: The map MUST show "coming soon" nodes for audio reactivity, feedback loops,
  instancing and 3D scene basics, visually distinct from available content.
- **FR-005**: Visitors MUST be able to expand and collapse branches, pan, zoom, reset the view,
  and focus a node so that unrelated branches dim.
- **FR-006**: A breadcrumb MUST show the path from the root to the selected node, and each
  breadcrumb item MUST navigate to that node.
- **FR-007**: The selected node MUST be reflected in the page address so the view can be shared
  and restored from a link.

**Detail panel**

- **FR-008**: For every operator, parameter and concept node, the panel MUST show a one-liner,
  when to use it, and an "instead of…" entry (alternative plus consequence, or an explicit
  "no common alternative").
- **FR-009**: Longer "go deeper" content MUST be hidden until the visitor asks for it.
- **FR-010**: Operator nodes MUST link to the official TouchDesigner documentation page for that
  operator.

**Noise lesson**

- **FR-011**: The Noise lesson MUST contain, in order: concept, anatomy, build ladder, swap cards
  and further links.
- **FR-012**: The concept part MUST explain pseudo-randomness and determinism (same seed, same
  pattern) in no more than a few short paragraphs.
- **FR-013**: The build ladder MUST contain three builds: a 2D colour texture, a 3D surface
  displaced by the noise, and a procedural line animation driven by noise data.
- **FR-014**: Each build MUST be shown as a family-coloured operator diagram that the visitor
  steps through one operator at a time (Next/Previous), with each step showing the operator,
  why it is there, and the parameter values that matter.
- **FR-015**: Operators where data changes family MUST be marked as converters in the diagram.
- **FR-016**: The lesson MUST include these swap cards: Seed vs Translate for animation; simplex
  vs other noise types (performance); Noise CHOP vs converting the Noise TOP to channels; missing
  normals and tangents (no displacement); normal map vs height map; skipping Resample (broken
  line); a Ramp without black ends (line ends drift).
- **FR-017**: Selecting an operator in a build diagram MUST offer navigation to its map node.

**Goal**

- **FR-018**: The site MUST offer a goals entry point alongside the map, containing the goal
  "Audio-reactive fabric with wrinkles".
- **FR-019**: Opening the goal MUST highlight its operator path on the map and list each step
  with its reason, including smoothing audio before it drives a parameter.
- **FR-020**: The goal MUST link to the displacement build instead of repeating its content.

**Playground**

- **FR-021**: The playground MUST render a live noise image controlled by sliders and toggles
  named after the Noise TOP parameters it supports (at least Seed, Period, Harmonics, Roughness,
  Exponent, Amplitude, Offset, Monochrome and a Translate/time control). Harmonic Spread and
  Harmonic Gain are left out because they only apply to the Harmonic Summation type, and the
  playground approximates Simplex.
- **FR-022**: The playground MUST be labelled as an approximation of TouchDesigner's output.
- **FR-023**: The playground MUST be reachable from the Noise lesson and from each supported
  parameter's detail panel, highlighting that parameter's control.

**Content and quality**

- **FR-024**: Operator and parameter names MUST match TouchDesigner 2025 exactly, checked against
  a running TouchDesigner instance before release.
- **FR-025**: All explanatory text MUST be original writing for this project and MUST define
  TouchDesigner jargon on first use.
- **FR-026**: All features MUST be usable by keyboard, meet WCAG AA contrast, respect the
  visitor's reduced-motion setting, and work on phone-sized screens.

### Key Entities

- **Family**: an operator family (TOP, CHOP, SOP, POP, DAT, MAT, COMP) with its name, short
  description and identifying colour.
- **Operator**: a TouchDesigner operator belonging to one family, with one-liner, when to use,
  instead-of entry, optional go-deeper text and a documentation link.
- **Parameter**: a named setting of an operator, with one-liner, visual effect, instead-of entry
  and an optional playground control.
- **Concept**: an idea that isn't a single operator (e.g. pseudo-randomness, converters), with the
  same descriptive fields.
- **Lesson**: a topic in the five-part shape: concept, anatomy, builds, swap cards, further links.
- **Build**: an ordered list of build steps within a lesson, with a title and the result it
  produces.
- **Build Step**: one operator in a build, with its reason, key parameter values, and whether
  it converts between families.
- **Swap Card**: a choice, its alternative and the visible consequence.
- **Goal**: an "I want to…" entry with an ordered operator path, reasons per step, and links
  into lesson builds.
- **Coming-soon Topic**: a placeholder node with a title and a short list of what it will cover.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: From the landing view, a first-time visitor can reach the Period parameter's
  details in 4 interactions or fewer.
- **SC-002**: 100% of operator and parameter names in the pilot match TouchDesigner 2025 when
  checked against a running instance.
- **SC-003**: Using only the step-through, the author can rebuild each of the three builds in
  TouchDesigner and get the described result, without referring to the source video.
- **SC-004**: Every operator, parameter and concept node in the pilot has a one-liner, a
  when-to-use entry and an instead-of entry (0 empty fields).
- **SC-005**: Playground image changes appear to follow slider movement continuously, with no
  visible lag on a mid-range laptop.
- **SC-006**: Every interactive element can be reached and operated with the keyboard alone, and
  all text meets WCAG AA contrast.
- **SC-007**: The site is usable within 3 seconds of opening on a typical home broadband
  connection.

## Assumptions

- Visitors are TouchDesigner beginners with TouchDesigner 2025 or later installed. Older
  versions are not considered.
- The site is English-only and needs no accounts, saving or server-side features.
- The playground approximates the Noise TOP's look and parameter behaviour and does not attempt
  to match TouchDesigner pixel for pixel. Only the simplex-style noise type is approximated.
- The playground is 2D only. A 3D displacement preview is out of scope for the pilot.
- Family colours follow TouchDesigner's own family colours as closely as contrast rules allow.
- The step-through diagrams are drawn by the app. They do not show screenshots of
  TouchDesigner's output. Each build has a single result image captured from TouchDesigner.
- The fabric goal teaches the audio chain in text and step lists. It does not include a working
  audio demo in the browser.
- Non-Noise operator nodes needed by the builds get full detail-panel content. Other operators
  in their families are not listed in the pilot.
- Out of scope: other full lessons, accounts, progress saving, free-text search over goals,
  automated tests.
