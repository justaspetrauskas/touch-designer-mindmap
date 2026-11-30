# Contract: URL State (002 delta)

The URL contract from [001](../../001-noise-pilot/contracts/url-state.md) is unchanged: no new
parameters, same precedence and history rules. Shared links from the pilot keep working.

## What changes is what the map shows

| URL | Map selection before | Map selection now |
|-----|----------------------|-------------------|
| `/?lesson=noise` | Noise TOP | Noise TOP |
| `/?lesson=noise&build=displacement-3d&step=4` | Noise TOP | Attribute Create SOP (the step's operator) |
| `/?node=par:noiseTOP.t` (from a `tz` setting link) | n/a | Translate, pushed as a new history entry |

- Following a setting link or a goal network box pushes `?node=…` (rule 5), so Back returns to
  the exact lesson step or goal.
- Stepping through a build still replaces the entry (rule 5); the map selection follows it
  without adding history.
