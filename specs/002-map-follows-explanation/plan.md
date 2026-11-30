# Implementation Plan: Map Follows the Explanation

**Branch**: `002-map-follows-explanation` | **Date**: 2026-11-30 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `specs/002-map-follows-explanation/spec.md`

## Summary

Keep the mind map as the browsing view and make it point at whatever the panel explains. The
selected node gets a tinted, outlined style and only moves the map when it's out of view (with
no animated pan on first load). In a lesson, the selection follows the current build step. Step
card settings show their exported TouchDesigner label and link to Noise TOP parameter nodes. Goals
gain real wiring in their content and render as a boxes-and-wires network that shares its
layout and box component with lesson builds. See [research.md](research.md).

## Technical Context

**Language/Version**: TypeScript ~7.0, React 19.3

**Primary Dependencies**: Vite 8, d3-zoom/d3-selection (map pan and zoom), d3-hierarchy (map
layout), lucide-react, clsx. No new dependencies.

**Storage**: N/A (content is typed data in `src/content/`)

**Testing**: none automated (constitution). Gates: `npm run typecheck`, `npm run build`, plus
the hand checks in [quickstart.md](quickstart.md).

**Target Platform**: evergreen desktop and mobile browsers, static site on Cloudflare Pages

**Project Type**: single-page web app

**Performance Goals**: map moves within one animation (existing duration); no visible delay
stepping through a build

**Constraints**: JS bundle ≤ 150 KB gzip; WCAG AA; keyboard operable; reduced motion respected

**Scale/Scope**: 1 lesson (3 builds, ~40 steps), 1 goal (10–11 steps), ~110 map nodes

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Check | Status |
|-----------|-------|--------|
| I. Goal-First Learning | Goals still link to nodes and builds; the network links each box to its map node rather than repeating content | Pass |
| II. One Lesson Shape | Lesson parts unchanged | Pass |
| III. Verified Against Real TD | Setting labels come from the generated export; goal wiring is checked in TouchDesigner via the MCP before it ships | Pass |
| IV. Content Is Data | Wiring lives in the goal file; types reject unknown ids; load-time checks reject links outside the goal | Pass |
| V. Show, Don't Tell | Goal gets the build-network view (priority 2 in the principle); keyboard, AA and reduced motion covered in quickstart | Pass |
| VI. Free, Static, Small | No new dependency or service; layout generalised, not duplicated | Pass |
| VII. Minimal Components | Logic in `src/lib/` (selection, settings, goal network, reveal check); shared `NetworkBox`; constants and tokens, no inline values | Pass |

Post-design re-check: still passes. No violations, so Complexity Tracking is empty.

## Project Structure

### Documentation (this feature)

```text
specs/002-map-follows-explanation/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   ├── url-state.md        # unchanged URL contract, plus how lesson selection derives
│   └── goal-content.md     # goal step wiring shape and validation
├── checklists/requirements.md
└── tasks.md                # /speckit-tasks
```

### Source Code (repository root)

```text
src/
├── App.tsx                                  # selectedId from selectedNodeFor()
├── lib/
│   ├── selection.ts                         # NEW selectedNodeFor(view)
│   ├── settings.ts                          # NEW settingInfo(operatorId, par)
│   ├── goalNetwork.ts                       # NEW goal → network items
│   ├── mapReveal.ts                         # NEW isBoxInView(box, transform, size, margin)
│   ├── networkLayout.ts                     # generalised: items with edge kinds and heights
│   └── contentIndex.ts                      # goal wiring load-time checks
├── hooks/useMapZoom.ts                      # reveal(box); first apply without animation
├── components/
│   ├── MindMap/MindMap.tsx, MindMapNode.css # reveal on select; selected style
│   ├── BuildStepper/BuildNetwork.tsx        # uses NetworkBox + generic layout
│   ├── BuildStepper/BuildStepCard.tsx       # setting labels and links
│   ├── BuildStepper/BuildStepper.tsx        # passes onOpenNode to the card
│   ├── GoalView/GoalView.tsx                # renders GoalNetwork above the path list
│   ├── GoalView/GoalNetwork.tsx (+ .css)    # NEW goal SVG
│   └── shared/NetworkBox/NetworkBox.tsx (+ .css)  # NEW box shared by builds and goals
├── content/types.ts                         # GoalStep union with inputs/references
├── content/goals/audioFabric.ts             # wiring (+ Geometry COMP step, research R6)
├── constants/map.ts, constants/network.ts   # revealMargin, paramRowHeight
└── styles/tokens.css                        # selected mix, reference dash
```

**Structure Decision**: single Vite + React app as in 001. New maths goes in `src/lib/`, new
visuals in colocated component folders; the box moves to `shared/` because two views use it.

## Complexity Tracking

None.
