# Quickstart: Map Follows the Explanation

Hand checks for this feature. Run with `npm run dev` (or `npm run build && npm run preview`).
Gates first: `npm run typecheck` and `npm run build` pass, JS bundle ≤ 150 KB gzip.

| # | Story | Steps | Expected |
|---|-------|-------|----------|
| 1 | 1 | Open `/?node=par:noiseTOP.period` in a new tab | Map opens on Period with no pan from the root view; Period marked as selected |
| 2 | 1 | Select Seed (visible next to Period) from the map | Map doesn't move; Seed marked selected |
| 3 | 1 | Select one node in each family (TOP, CHOP, SOP, POP, DAT, MAT, COMP) | Selected style is clear at a glance; label on the tinted fill passes WCAG AA (axe or contrast checker) |
| 4 | 1 | Pan Period off-screen by hand, then pick Period in the panel's breadcrumb or chips | Map brings Period back into view |
| 5 | 2 | `/?lesson=noise` | Map on Noise TOP |
| 6 | 2 | Choose "3D displacement", press Next to step 5 | Map selects Attribute Create SOP, revealed and in view; each Next moves the map to that step's operator. Repeat for every step of all three builds (SC-002) |
| 7 | 2 | Turn on reduced motion in the OS, repeat 6 | Map jumps, no animation |
| 8 | 3 | 2D colour texture build, step 1 | Settings read `Monochrome mono`, `Period period`, `Harmonics harmon`, `Translate tz` |
| 9 | 3 | Activate `tz` | Map selects Translate under Noise TOP; panel shows its explanation; Back returns to the same build and step |
| 10 | 3 | A step on another operator (e.g. Level TOP) | Settings show exported labels as plain text, not links |
| 11 | 4 | `/?goal=audio-fabric` | Panel shows the network: Audio File In → … → Math wires; dashed lines from Math to Amplitude and Period rows on a Noise TOP box; Noise TOP dashed to PBR MAT; Grid SOP and PBR MAT into Geometry COMP |
| 12 | 4 | Activate any network box | Map selects that node; Back returns to the goal |
| 13 | all | Keyboard only: tab to settings links and network boxes, activate with Enter/Space | All reachable with a visible focus ring |
| 14 | 4 | Temporarily point a goal `references` at an operator not in the goal | Page fails at load with an error naming the goal and step; revert |
| 15 | 4 | Compare the fabric wiring with a TouchDesigner network built via the MCP | Wires and references match |
