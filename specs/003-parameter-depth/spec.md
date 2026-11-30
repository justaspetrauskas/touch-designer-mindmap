# Feature Specification: Parameter Depth for Every Operator

**Feature Branch**: `003-parameter-depth`

**Created**: 2026-11-30

**Status**: Draft

**Input**: User description: "Parameter depth for every operator. Today only the Noise TOP is expanded to parameter level. The other 37 operators stop at operator level, so they feel thin and most build-step settings in the Noise lesson and the fabric goal have no parameter node to link to. Give every one of those operators its key parameters: the 4–8 a beginner actually touches, always including every parameter that a lesson build step or goal sets, with the same explainer depth as the Noise TOP's parameters. Names, labels and tuplets come from the TouchDesigner 2025 export, and meanings are checked against Derivative's documentation. Tuplets (Translate, Resolution, Color) show as one node. Selection rule and reasoning per operator are recorded. The map must stay readable with roughly 200 more parameter nodes. Out of scope: new operators, the four topic lessons (004), new goal projects (005), playground controls for non-Noise operators, automated tests."

This is the first of three follow-up features agreed on 2026-11-30: 003 parameter depth,
004 topic lessons (concept plus one build each), 005 goal projects (four new networks).
Later features reuse the parameter content added here.

## Background

The Noise TOP expands to 14 parameters, each explained in the same depth. The other 37
operators on the map (Level, Composite, Grid, PBR, Geometry, the audio CHOPs and so on) stop at
operator level.

Feature 002 made each build-step setting link to its parameter on the map, but a link only
appears when that parameter exists as a node. Today the Noise lesson and the fabric goal set
**63 distinct parameters on 22 operators** other than the Noise TOP, and none of them can link
anywhere. For example, the Level TOP's Stepping, the PBR MAT's Displace Vertices and the
Resample CHOP's Method are all central to a build, yet a reader can't look them up.

## User Scenarios & Testing *(mandatory)*

Acceptance scenarios are checked by hand. The constitution rules out automated tests for now.

### User Story 1 - Look up any setting a build uses (Priority: P1)

A beginner stepping through a build sees a setting such as "Apply Stepping" on the Level TOP
or "Method" on the Resample CHOP. They follow the setting's link and land on that parameter's
node, which explains what it does, when to use it and what goes wrong with the alternative.

**Why this priority**: These are the parameters a reader meets first, and their links are
currently dead ends. Covering them alone makes every existing lesson and goal fully linked.

**Independent Test**: Step through all three Noise builds and the fabric goal. Every setting
shown links to a parameter node with a full explanation.

**Acceptance Scenarios**:

1. **Given** any build step or goal step that shows a setting, **When** the visitor follows
   the setting's link, **Then** the map selects that parameter's node and the panel explains it.
2. **Given** a setting that belongs to a group of related values (such as Translate X/Y/Z or
   Resolution width/height), **When** the visitor follows it, **Then** they land on the group's
   single node, which explains the group as a whole.
3. **Given** the 63 settings that lessons and goals set today, **When** they are all checked,
   **Then** 63 of 63 link to a parameter node.

---

### User Story 2 - Explore an operator's key parameters (Priority: P2)

A beginner opens an operator they haven't used, such as the Analyze CHOP, and expands it on the
map. They see its handful of most useful parameters and can read each one the same way as the
Noise TOP's.

**Why this priority**: This gives every operator the depth the Noise TOP has, which is what
makes the map useful for exploring on its own, beyond the existing lessons.

**Independent Test**: Pick five operators from different families. Each expands to between 4
and 8 parameters (or the recorded exception), all fully explained.

**Acceptance Scenarios**:

1. **Given** any operator on the map, **When** the visitor expands it, **Then** it shows its
   key parameters in the order they appear in TouchDesigner.
2. **Given** any parameter node, **When** the visitor selects it, **Then** the panel shows what
   they will see, a one-liner, when to use it, and the alternative with its consequence (or an
   explicit "no common alternative"), with optional extra depth.
3. **Given** a parameter that only matters in certain modes (like the Noise TOP's Harmonic
   Spread, which only affects one noise type), **When** the visitor reads it, **Then** the
   explanation says when it has no effect.

---

### User Story 3 - The map stays easy to read (Priority: P3)

With roughly 200 more nodes in the content, the map still opens on the same calm overview, and
expanding an operator shows a manageable list.

**Why this priority**: More content must not make the main view harder to use.

**Independent Test**: Open the start view, then expand the TOP family and the Level TOP. The
start view looks the same as before, and the Level TOP's parameters fit without overlapping
other labels.

**Acceptance Scenarios**:

1. **Given** the start view, **When** it opens, **Then** the same nodes are visible as before
   this feature (parameters stay hidden until their operator is expanded).
2. **Given** any operator expanded, **When** the visitor looks at its parameters, **Then** no
   labels overlap and the list fits within roughly one screen height at default zoom.

### Edge Cases

- **Parameters with no plain-language alternative**: the instead-of entry says so explicitly
  instead of inventing one.
- **Settings that refer to other operators** (such as a material or camera name): the parameter
  explains what kind of operator it expects.
- **Operators with very few useful parameters** (Null, Out): they show only the ones worth
  teaching, rather than filler, and the selection note records why.
- **Operators needing more than 8 parameters** because lessons set more (Level TOP, PBR MAT):
  they show all the parameters lessons need, and no extras beyond that.
- **TouchDesigner labels that are unclear to beginners** (such as "Brightness 1" or "Unit
  Values"): the node keeps TouchDesigner's exact label so it matches the software, and the
  one-liner explains it in plain words.
- **A parameter name that changes in a future TouchDesigner version**: the name check from the
  pilot catches it before release.

## Requirements *(mandatory)*

### Functional Requirements

**Coverage**

- **FR-001**: Every operator on the map other than the Noise TOP (37 operators) MUST have
  parameter nodes.
- **FR-002**: Every parameter that a lesson build step or goal sets (63 today) MUST have a
  parameter node, either its own or its group's.
- **FR-003**: Each operator MUST show between 4 and 8 parameters. It MAY show more only when
  lessons and goals set more than 8 of its parameters. It MAY show fewer (at least 1) only when
  it has fewer than 4 parameters a beginner would change (such as Null or Out), and the
  selection note MUST say so.
- **FR-004**: Parameters that TouchDesigner groups together (such as Translate, Rotate, Scale,
  Resolution, Color) MUST appear as one node for the group.

**Explanation depth**

- **FR-005**: Every parameter node MUST have what the visitor will see, a one-liner, when to use
  it, and an instead-of entry (alternative and consequence, or an explicit "no common
  alternative"), at the same depth as the Noise TOP's parameters.
- **FR-006**: Explanations MUST say when a parameter has no effect in some modes.
- **FR-007**: Explanations MUST be original writing, define jargon on first use, and be checked
  against Derivative's documentation for that operator, not written from memory.

**Accuracy and consistency**

- **FR-008**: Parameter names, labels and groupings MUST match TouchDesigner 2025 exactly, and
  MUST be checked automatically against the TouchDesigner export before release.
- **FR-009**: Parameters MUST appear in the same order as in TouchDesigner's parameter dialog.
- **FR-010**: For each operator, the reason its parameters were chosen MUST be recorded in the
  project's planning notes, so later additions follow the same rule.

**Navigation**

- **FR-011**: Every setting shown in a build step or goal step MUST link to its parameter node.
- **FR-012**: The start view MUST show the same nodes as before this feature.

### Key Entities

- **Parameter**: one TouchDesigner setting of an operator, or one group of settings, with what
  you see, one-liner, when to use, instead-of and optional extra depth. Existing entity, now on
  every operator.
- **Selection note**: per operator, which parameters were chosen and why. Kept in planning notes,
  not shown in the app.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% of the 63 settings used in lessons and goals link to a parameter node (today
  0%).
- **SC-002**: All 37 operators other than the Noise TOP have parameter nodes: 4 to 8 each,
  except where a recorded selection note explains more or fewer. That's roughly 200 new
  parameter nodes.
- **SC-003**: 100% of parameter names and groupings match the TouchDesigner 2025 export, checked
  automatically.
- **SC-004**: 0 parameter nodes have an empty or placeholder explanation field.
- **SC-005**: The start view shows exactly the same nodes as before this feature.
- **SC-006**: Every operator, when expanded, shows its parameters with no overlapping labels at
  default zoom.

## Assumptions

- "Key parameters" means the ones a beginner changes in their first projects, judged from the
  operator's main parameter page and Derivative's documentation, plus every parameter the
  lessons and goals use.
- Group nodes use TouchDesigner's own group label (for example "Translate"), with the members
  named in the explanation.
- Operators whose main use is pointing at another operator (Select CHOP's channel names, Render
  TOP's camera) count those reference parameters as key parameters.
- The playground stays Noise TOP only. Non-Noise parameter nodes have no "try it" button.
- Selection notes live in this feature's planning notes, not in the app.
- Out of scope: new operators, topic lessons (004), goal projects (005), automated tests.
