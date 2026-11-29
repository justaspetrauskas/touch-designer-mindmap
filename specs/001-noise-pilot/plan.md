# Implementation Plan: Noise Pilot

**Branch**: `001-noise-pilot` (no git branch: the Spec Kit git extension isn't installed, so work is on `main`) | **Date**: 2026-11-29 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `specs/001-noise-pilot/spec.md`

## Summary

A static single-page React app teaches TouchDesigner goal-first. It has four parts:

- **Mind map**: a grid-paper map of the operator families, laid out with `d3-hierarchy` and
  drawn as SVG, with pan and zoom from `d3-zoom`.
- **Detail panel**: shows any node with progressive depth.
- **Noise lesson**: the five-part lesson with three step-through builds, drawn as
  family-coloured SVG diagrams.
- **Playground and goal**: a WebGL2 playground that approximates the Noise TOP, and the
  audio-reactive fabric goal.

All content is typed TypeScript data. Parameter names are exported from TouchDesigner itself,
so the type-check gate catches naming mistakes. View state lives in the URL, so every view can
be shared.

## Technical Context

**Language/Version**: TypeScript 5.x, React 19.3, Node 24 for development (Vite 8 needs ^20.19 or >=22.12)

**Primary Dependencies**:
- Vite 8
- React 19
- `d3-hierarchy` 3.1 for tree layout
- `d3-zoom` 3.0 and `d3-selection` for pan and zoom
- `lucide-react` 1.84 for icons
- `clsx` 2.1 for class names

There are no other runtime dependencies.

**Storage**: N/A. Content is compiled in, and view state is in the URL.

**Testing**: None, by constitution. The gates are `tsc --noEmit` and `vite build`, plus the manual checks in [quickstart.md](./quickstart.md).

**Target Platform**: Evergreen desktop and mobile browsers. The playground needs WebGL2 and falls back to a static image without it.

**Project Type**: Static single-page web app.

**Performance Goals**: Playground redraw within one frame (60 fps while animating). Usable in ≤ 3 s on home broadband (SC-007). JS bundle target ≤ 150 KB gzip.

**Constraints**: Free static hosting, no backend. WCAG AA, keyboard-complete, reduced-motion aware. Phone-usable, desktop-first.

**Scale/Scope**:
- 1 lesson, 3 builds (~10–20 steps each), 7 swap cards, 1 goal
- ~30 operator nodes, 14 parameter nodes, 4 coming-soon nodes
- About 15 components

## Constitution Check

*Gate before Phase 0, re-checked after Phase 1.*

| Principle | How the plan complies | Status |
|-----------|----------------------|--------|
| I. Goal-First Learning | Goals entry on the landing view. `Explainer` makes `oneLiner`, `whenToUse` and `insteadOf` required on every node. `deeper` stays hidden until asked for. The goal links builds instead of copying them | ✅ |
| II. One Lesson Shape | The `Lesson` type requires all five parts, so a missing one fails `tsc` | ✅ |
| III. Verified Against Real TD | Names come from a TouchDesigner 2025 export, typed as unions (research §9). The playground has an approximation label. Writing is original. Result images are captured from TouchDesigner | ✅ (export pending TD session) |
| IV. Content Is Data | One file per lesson, goal and operator in `src/content/`. No CMS, no fetch | ✅ |
| V. Show, Don't Tell | The playground, step-through, map and panel are all in the plan. Keyboard, AA, reduced motion and mobile are covered by quickstart checks 4 and 11–15 | ✅ |
| VI. Free, Static, Small | 5 runtime dependencies, each justified in research. Free Cloudflare static hosting verified 2026-11-29 | ✅ |
| VII. Minimal Components, Separate Constants | Components only render. Logic is in `src/hooks/`, maths in `src/lib/`, constants in `src/constants/`, visual values in `tokens.css` | ✅ |
| Product Constraints: stack and icons | React + Vite + TS, SVG views, raw WebGL, Lucide only, `frontend-component-style` folders | ✅ |
| Product Constraints: hosting | Research §11 recommends Workers Static Assets, while the constitution names Pages. Deployment is outside this feature. Decide at deploy time (PATCH amendment, or keep Pages) | ⚠️ Noted, not a violation |
| Workflow: Context7 | IDs recorded in research.md | ✅ |
| Workflow: No tests | No test tasks. Gates are typecheck and build | ✅ |

**Post-design re-check**: unchanged. The data model enforces principles I, II and III in the type system, and no new dependencies came out of Phase 1.

## Project Structure

### Documentation (this feature)

```text
specs/001-noise-pilot/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── url-state.md
├── checklists/
│   └── requirements.md
└── tasks.md             # /speckit-tasks
```

### Source Code (repository root)

```text
index.html
vite.config.ts                   # @ alias
tsconfig.json                    # paths: @/* → src/*
public/
└── images/builds/               # result image per build, from TD (WebP)
scripts/
└── td/export_params.py          # runs inside TD via MCP → src/content/generated/
src/
├── main.tsx
├── App.tsx                      # layout: map + panel + goals entry
├── styles/
│   ├── tokens.css               # colours incl. --color-family-*, spacing, type, grid
│   └── global.css
├── constants/
│   ├── families.ts              # family order and labels
│   ├── map.ts                   # node size, zoom extent, dot radii
│   ├── network.ts               # column and row spacing
│   ├── playground.ts            # control ids, ranges, defaults
│   └── urlParams.ts             # query keys
├── content/
│   ├── types.ts                 # Explainer, Operator, Lesson… (data-model.md)
│   ├── generated/tdOperators.ts # TD export, as const
│   ├── families.ts
│   ├── operators/               # one file per operator (noiseTOP.ts, levelTOP.ts…)
│   ├── concepts.ts
│   ├── comingSoon.ts
│   ├── lessons/noise.ts
│   └── goals/audioFabric.ts
├── lib/
│   ├── contentIndex.ts          # node tree, lookup, breadcrumb path, load-time checks
│   ├── mapLayout.ts             # d3-hierarchy tree → positioned nodes
│   ├── linkPath.ts              # one-line Bézier path
│   ├── networkLayout.ts         # build steps → columns and rows
│   └── noiseShader.ts           # GLSL source strings
├── hooks/
│   ├── useUrlState.ts           # useSyncExternalStore over history
│   ├── useMapZoom.ts            # d3-zoom + keyboard pan and zoom + reset
│   ├── useReducedMotion.ts
│   └── useNoiseRenderer.ts      # WebGL2 setup, uniforms, draw on demand
└── components/
    ├── shared/
    │   ├── IconButton/          # Lucide icon + visually hidden label
    │   ├── VisuallyHidden/
    │   └── Notice/
    ├── MindMap/                 # MindMap, MindMapNode, MindMapLink
    ├── Breadcrumb/
    ├── DetailPanel/             # DetailPanel, DetailPanelExplainer
    ├── GoalsMenu/
    ├── GoalView/
    ├── LessonView/              # LessonView, LessonConcept, LessonSwaps, LessonFurther
    ├── BuildStepper/            # BuildStepper, BuildNetwork, BuildStepCard
    └── Playground/              # Playground, PlaygroundControls, PlaygroundFallback
```

**Structure Decision**: A single Vite project at the repo root, following the `frontend-component-style` folders. Each component folder holds `Name.tsx` and `Name.css` (and `Name.notes.md` when needed, gitignored). Sub-components that are only used inside their parent stay colocated in the parent's folder.

## Delivery order

Follows the spec priorities. Each slice can be shown on its own:

1. **Setup**: scaffold, alias, tokens, TouchDesigner export (needs TouchDesigner running), content types.
2. **P1 Map and panel**: content index, map layout, zoom, breadcrumb, detail panel, URL state, coming-soon nodes.
3. **P2 Lesson**: Noise lesson content, build stepper, network view, swap cards, result images (needs TouchDesigner running).
4. **P3 Goal**: goals menu, goal view, path highlight.
5. **P4 Playground**: shader, renderer hook, controls, fallback, links from parameter panels.
6. **Polish**: mobile overlay panel, keyboard and reduced-motion pass, accessibility pass, bundle check.

## Complexity Tracking

No constitution violations to justify.
