# Data Model: Map Follows the Explanation

Builds on [001 data model](../001-noise-pilot/data-model.md). Only changes are listed.

## GoalStep (changed)

A union keyed on the kind of node:

| Kind | Fields | Notes |
|------|--------|-------|
| Operator step | `node: OperatorNodeId`, `why: string`, `inputs?: OperatorNodeId[]`, `references?: OperatorNodeId[]` | `inputs` = wires into this operator; `references` = operators this one reads through a parameter |
| Parameter step | `node: ParameterNodeId`, `why: string`, `references?: OperatorNodeId[]` | Drawn as a row on its operator's box; `references` = what drives it (e.g. Math CHOP) |

Validation:
- Type-check: every id is a real `OperatorNodeId` / `ParameterNodeId`.
- Load time (`contentIndex.ts`): every `inputs`/`references` id is an operator step of the same
  goal, or the operator of one of its parameter steps. No step lists itself. Errors name the
  goal and step, like the existing goal checks.

## Network item (new, derived, not stored)

Produced by `layoutNetwork` input builders for both builds and goals.

| Field | Meaning |
|-------|---------|
| `id` | Build step id, or operator node id for goals |
| `operator` | `OperatorNodeId` the box shows |
| `name` | Box title: build step name (`noise1`), or operator label for goals |
| `params` | Goal only: parameter steps shown as rows (`label`, `nodeId`) |
| `inputs` | `{ id, kind: 'wire' \| 'reference', toParam?: ParameterNodeId }[]` |
| `height` | Box height: base height plus one row per param |

Layout output adds `x`, `y` per item and an edge path per input, with the edge `kind` for styling.

## Setting info (new, derived)

`settingInfo(operatorId, par)` → `{ label: string; shortName: string; nodeId?: ParameterNodeId }`.
`label` from the generated TouchDesigner export; `nodeId` only when that parameter (or the
tuplet that contains it, per the export's `tuplets` map) is a map node.

## Selection (changed derivation)

`selectedNodeFor(view)`:

| View | Selected node |
|------|---------------|
| `node` | that node |
| `lesson` with `build` in URL | operator of `build.steps[step]` |
| `lesson` without `build` | lesson's operator |
| `goal` | root (map shows the route highlight, as today) |
| none | root |
