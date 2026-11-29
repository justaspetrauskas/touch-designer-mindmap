# Contract: URL State

The page address is the app's only public interface: shared links must keep working
(FR-007). This is a single page (`/`). All state is in the query string.

## Parameters

| Param | Values | Meaning |
|-------|--------|---------|
| `node` | A `NodeId` ([data-model.md](../data-model.md#identifiers)) | Map focused on this node, detail panel shows it |
| `lesson` | Lesson id (`noise`) | Lesson view open in the panel |
| `build` | Build id within `lesson` | Lesson scrolled to this build's step-through |
| `step` | Integer ≥ 0 | Steps `0..step` of `build` are shown |
| `goal` | Goal id (`audio-fabric`) | Goal view open, its path highlighted on the map |
| `play` | `1` | Playground open |
| `par` | Playground control id | Highlighted control when `play=1` |

## Rules

1. Exactly one panel view applies, in this order of precedence: `goal` > `lesson` > `node`.
   `play` opens on top of any of them.
2. With no parameters, the map shows the root and the panel shows the welcome and goals entry.
3. `build` without `lesson` is ignored. `step` without `build` is ignored. `step` is clamped to
   `0..steps.length-1`.
4. An unknown `node`, `lesson`, `build`, `goal` or `par` value falls back to the root view and
   shows a one-line notice. The notice is dismissable and isn't added to history.
5. Selecting a node, opening a lesson, build or goal, or opening the playground pushes a
   history entry. Next and Previous in a build, and dragging playground sliders, replace the
   current entry so Back isn't flooded.
6. Map pan and zoom, and expanded branches, are not in the URL.

## Examples

- `/?node=par:noiseTOP.period`: Period parameter, map focused on it.
- `/?lesson=noise&build=displacement-3d&step=4`: the 5th operator of the displacement build.
- `/?goal=audio-fabric`: the fabric goal with its path highlighted.
- `/?node=par:noiseTOP.period&play=1&par=period`: Period's panel with the playground open on its
  control.

`par:noiseTOP.period` is illustrative. The real `tdName` comes from the TouchDesigner export
(research §9).
