# Data Model: Noise Pilot

All content is typed TypeScript data in `src/content/` (constitution IV). There's no runtime
fetching and no storage. Types live in `src/content/types.ts`. Field types are shown in
TypeScript shorthand.

## Identifiers

Every map node has a stable id that doubles as its URL value
([contracts/url-state.md](./contracts/url-state.md)):

| Kind | Pattern | Example |
|------|---------|---------|
| Root | `root` | `root` |
| Family | `family:<family>` | `family:top` |
| Operator | `op:<tdType>` | `op:noiseTOP` |
| Parameter | `par:<tdType>.<tdName>` | `par:noiseTOP.period` |
| Concept | `concept:<slug>` | `concept:converters` |
| Coming soon | `soon:<slug>` | `soon:feedback` |

`tdType` and `tdName` are TouchDesigner's own internal names, typed against the generated
export (research §9).

## Entities

### Explainer (shared shape)

The fields every operator, parameter and concept node carries (FR-008, FR-009):

| Field | Type | Rule |
|-------|------|------|
| `oneLiner` | `string` | Required, one sentence, plain language |
| `whenToUse` | `string` | Required |
| `insteadOf` | `{ alternative: string; consequence: string } \| { none: string }` | Required. `none` states explicitly that there's no common alternative |
| `deeper` | `string?` | Optional, shown only on request |

### Family

| Field | Type | Rule |
|-------|------|------|
| `id` | `'top' \| 'chop' \| 'sop' \| 'pop' \| 'dat' \| 'mat' \| 'comp'` | All 7 present (FR-001) |
| `label` | `string` | e.g. "TOP" |
| `fullName` | `string` | e.g. "Texture Operators" |
| `oneLiner` | `string` | Required |

The colour is not a field. It comes from the `--color-family-<id>` token (constitution VII).

### Operator

`Explainer` plus:

| Field | Type | Rule |
|-------|------|------|
| `tdType` | `TdOperatorType` | From the generated export |
| `family` | `Family['id']` | |
| `label` | `string` | Display name, e.g. "Noise TOP" |
| `docsUrl` | `string` | Official Derivative docs page (FR-010) |
| `parameters` | `Parameter[]` | Only the Noise TOP lists parameters in the pilot (FR-003) |

### Parameter

`Explainer` plus:

| Field | Type | Rule |
|-------|------|------|
| `tdName` | `TdParName<tdType>` | Must exist in the export for its operator (FR-024) |
| `label` | `string` | As shown in TouchDesigner |
| `visualEffect` | `string` | What you see change |
| `playgroundControl` | `PlaygroundControlId?` | Present for the parameters the playground supports (FR-021, FR-023) |

### Concept

`Explainer` plus `id`, `label`, and `parent` (the node id it hangs under on the map).
Pilot concepts are pseudo-random noise and converters between families.

### ComingSoonTopic

| Field | Type | Rule |
|-------|------|------|
| `id` | `string` | `soon:audio-reactivity`, `soon:feedback`, `soon:instancing`, `soon:3d-scene` |
| `label` | `string` | |
| `willCover` | `string[]` | ≥ 2 items (FR-004, Story 1 scenario 6) |

### Lesson

The five-part shape (constitution II, FR-011) is enforced by required fields:

| Field | Type | Rule |
|-------|------|------|
| `id` | `string` | `noise` |
| `title` | `string` | |
| `operator` | `NodeId` | The anatomy part points at the operator's map branch |
| `concept` | `string[]` | Paragraphs, ≤ 4 (FR-012) |
| `builds` | `[Build, Build, ...Build[]]` | ≥ 2 by type. The pilot has 3 (FR-013) |
| `swaps` | `[SwapCard, ...SwapCard[]]` | ≥ 1 by type. The pilot has 7 (FR-016) |
| `further` | `Link[]` | Goals, lessons or coming-soon nodes |

### Build

| Field | Type | Rule |
|-------|------|------|
| `id` | `string` | `texture-2d`, `displacement-3d`, `line-animation` |
| `title` | `string` | |
| `result` | `string` | What the finished build produces |
| `resultImage` | `string` | Path under `/images/builds/` (research §10) |
| `steps` | `[BuildStep, ...BuildStep[]]` | Order = stepping order (FR-014) |

### BuildStep

| Field | Type | Rule |
|-------|------|------|
| `id` | `string` | Unique within the build |
| `operator` | `NodeId` | `op:*`. It must exist on the map (FR-002, FR-017) |
| `name` | `string` | Node name as typed in the TouchDesigner network, e.g. `level2` |
| `inputs` | `string[]` | Step ids within the same build. They must refer to earlier steps |
| `why` | `string` | Required |
| `settings` | `{ par: string; value: string }[]` | Key values only |
| `converts` | `{ from: Family['id']; to: Family['id'] }?` | Present when the data changes family (FR-015) |

### SwapCard

| Field | Type | Rule |
|-------|------|------|
| `choice` | `string` | e.g. "Animate Translate" |
| `alternative` | `string` | e.g. "Animate Seed" |
| `consequence` | `string` | The visible result, e.g. "the pattern jumps instead of flowing" |
| `related` | `NodeId[]` | Map nodes to jump to |

### Goal

| Field | Type | Rule |
|-------|------|------|
| `id` | `string` | `audio-fabric` |
| `title` | `string` | "Audio-reactive fabric with wrinkles" |
| `summary` | `string` | |
| `path` | `{ operator: NodeId; why: string }[]` | Highlighted on the map (FR-019) |
| `builds` | `{ lesson: string; build: string }[]` | Links instead of copied content (FR-020) |

## Derived data (computed in `src/lib/`, never stored)

- **Map tree**: built from families, operators, parameters, concepts and coming-soon topics in
  `contentIndex.ts`. Each node knows its parent, which gives the breadcrumb path (FR-006).
- **Node lookup**: a `Map<NodeId, Node>`. Unknown ids resolve to `root` plus a notice (edge
  case).
- **Network layout**: the column and row per build step, from `inputs` (research §6).

## Validation rules (all enforced by `tsc`, the existing gate)

- A missing lesson part, empty build list or missing explainer field fails to compile.
- `tdType` and `tdName` must be members of the generated TouchDesigner export unions.
- `NodeId` is a template-literal type (`` `op:${TdOperatorType}` `` and so on), so references
  to nodes that can't exist fail to compile.
- Rules `tsc` can't express are checked once in `contentIndex.ts` at module load with a thrown
  error, which the build surfaces: build step `inputs` must refer to earlier steps, and every
  `NodeId` referenced must resolve.

## State (runtime only, not persisted)

| State | Owner | Source |
|-------|-------|--------|
| Selected node, open lesson/build/step, goal, playground | URL | `useUrlState` |
| Expanded branches | `useState` in the map | Derived default: path to the selected node is expanded |
| Zoom transform | `d3-zoom` inside `useMapZoom` | Not in React state |
| Playground parameter values | `useState` in the playground | Defaults in `src/constants/playground.ts` |
