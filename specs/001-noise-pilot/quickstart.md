# Quickstart: Noise Pilot

How to run the pilot and check it works end to end. There are no automated tests
(constitution). The gates are type-check and build, plus the manual checks below.

## Prerequisites

- Node ^20.19 or >= 22.12 (developed on Node 24)
- TouchDesigner 2025+ with the TouchDesigner MCP web server running on port 9981, needed only
  to regenerate the parameter export or capture build images

## Run

```bash
npm install
npm run dev
```

## Gates

```bash
npm run typecheck
npm run build
```

`typecheck` failing means a lesson is missing a part, a node reference is broken, or a
parameter name doesn't match the TouchDesigner export ([data-model.md](./data-model.md)).

## Regenerate the TouchDesigner export

Run `scripts/td/export_params.py` inside TouchDesigner through the MCP `execute_python_script`
tool. It rewrites `src/content/generated/tdOperators.ts`. Then run `npm run typecheck`. Any
content using an old or misspelled name now fails.

## Manual checks

Each check maps to a user story in [spec.md](./spec.md).

| # | Do | Expect |
|---|----|--------|
| 1 | Open `/` | Grid-paper map, root "TouchDesigner", 7 family branches, goals entry visible |
| 2 | Reach Noise TOP → Period by clicking | ≤ 4 interactions. Breadcrumb shows the path. Panel shows one-liner, when to use, instead of (SC-001) |
| 3 | Select a "coming soon" node | Panel says it's coming and lists what it will cover |
| 4 | Pan, zoom, pinch on a phone, then Reset | Root returns to view |
| 5 | Copy the URL while on Period, open it in a new tab | Same node focused (FR-007) |
| 6 | Open `/?node=op:doesNotExist` | Root view plus notice |
| 7 | Open the Noise lesson, step every build with Next and Previous | One operator per step, converters marked, values shown |
| 8 | Rebuild each build in TouchDesigner from the app alone | Matches the build's result image (SC-003) |
| 9 | Open the fabric goal | Path highlighted on the map, link lands on the displacement build |
| 10 | Open the playground, move every control, toggle animate on Seed vs Translate | Instant updates. Seed jumps, Translate flows. "Approximation" label visible |
| 11 | Disable WebGL in the browser, open the playground | Static image plus message, rest of the app works |
| 12 | Do checks 1–10 with keyboard only | Everything reachable with a visible focus ring (SC-006) |
| 13 | Turn on reduced motion in the OS | No animated pan, zoom or focus |
| 14 | Throttle to "Fast 4G" and hard-reload | Usable in ≤ 3 s (SC-007) |
| 15 | Run an axe or Lighthouse accessibility pass | No contrast failures |
