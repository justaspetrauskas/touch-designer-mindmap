# Data Model: Parameter Depth for Every Operator

No new entities and no type changes. This feature fills an existing field and adds load-time
checks. See the pilot's [data model](../001-noise-pilot/data-model.md) for the full shapes.

## Parameter (existing, now on every operator)

Lives in `Operator.parameters` in each `src/content/operators/<tdType>.ts`.

| Field | Type | Rule |
|-------|------|------|
| `tdName` | `TdParName<T>` | A parameter or **group** name from the export. If the parameter belongs to a multi-member group, it MUST be the group name |
| `label` | `string` | TouchDesigner's exact label (the group label for groups) |
| `visualEffect` | `string` | Required. What changes on screen or in the output |
| `oneLiner` | `string` | Required. Plain words, including what TouchDesigner's label means if it's unclear |
| `whenToUse` | `string` | Required. Says when the parameter has no effect, where that applies |
| `insteadOf` | `{ alternative; consequence } \| { none }` | Required |
| `deeper` | `string?` | Optional |

Node id: `par:<tdType>.<tdName>`, unchanged.

## New load-time checks (in `src/lib/contentChecks.ts`, imported by `main.tsx`)

All of these throw at module load. `npm run build` runs the module in Node before bundling, so a failure stops the build. The dev server shows the error too:

1. **Group rule**: a parameter's `tdName` must not be a member of a multi-member group listed
   in `tdLabels[tdType].tuplets`.
2. **Order rule**: each operator's `parameters` must follow `tdLabels[tdType].labels` key order,
   using a group's first member for its position.
3. **Link rule**: every build-step setting (`settingInfo(step.operator, setting.par).nodeId`)
   and every goal step's parameter reference must resolve to a node.
4. **Count rule**: every operator must have at least 1 parameter. The 4–8 range and its
   recorded exceptions are a review check (`selection-notes.md`), because the exceptions are
   judgement calls.

## Selection notes (planning only, not shipped)

`specs/003-parameter-depth/selection-notes.md`: one row per operator.

| Column | Content |
|--------|---------|
| Operator | Label and `tdType` |
| Parameters | Chosen `tdName`s, in order |
| Used by lessons | Which of them lessons or goals set |
| Reasoning | One line, including any exception to 4–8 |
