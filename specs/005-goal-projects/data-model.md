# Data Model: Goal Projects

## Goal (changed)

| Field | Type | Rule |
|-------|------|------|
| `result` | `string?` | What the finished effect looks like. Says "still frame" where it moves |
| `resultImage` | `string?` | Path under `/images/goals/`. Required whenever `result` is set |

Everything else is unchanged. `path` steps use the existing operator and parameter step shapes,
with `inputs` for wires and `references` for parameter references.

## New operators

`videodeviceinTOP`, `edgeTOP`, `mirrorTOP`, `pointgeneratorPOP`, `pointspriteMAT`: standard
`Operator` files with key parameters, noted in `selection-notes.md`.
