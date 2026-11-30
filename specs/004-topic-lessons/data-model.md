# Data Model: Topic Lessons

Changes relative to the pilot's [data model](../001-noise-pilot/data-model.md).

## Lesson (changed)

| Field | Change |
|-------|--------|
| `builds` | `[Build, ...Build[]]`: at least 1 (was at least 2) |
| `operator` | Unchanged. It's now also checked to be unique across lessons |

## Topic (replaces ComingSoonTopic)

| Field | Type | Rule |
|-------|------|------|
| `id` | `` `topic:${string}` `` | `topic:audio-reactivity`, `topic:feedback`, `topic:instancing`, `topic:3d-scene` |
| `label` | `string` | Same labels as before |
| `lesson` | `string` | Id of an existing lesson |

`willCover` is removed: the lesson itself replaces the promise.

## Map node (changed)

The `soon` kind becomes `topic`, holding the `Topic`. Topic nodes have no children. Selecting one
opens `topic.lesson`.

## Ids and links

- `NodeId` gains `` `topic:${string}` `` and loses `` `soon:${string}` ``.
- `urlState` rewrites an incoming `soon:<slug>` value to `topic:<slug>` before validation, so old
  links work. It's a read-only alias; the app never writes `soon:`.
- Existing content links to `soon:*` (the Noise lesson's "Where next") change to `topic:*`.

## New content checks (`src/lib/contentChecks.ts`)

1. **Unique key operator**: no two lessons share `operator`.
2. **Topic lessons exist**: every topic's `lesson` resolves to a lesson.

## New operators

`feedbackTOP`, `circleTOP`, `boxSOP`, `trimCHOP`. These are standard `Operator` files with
parameters by feature 003's rules, with notes in this feature's `selection-notes.md`.
