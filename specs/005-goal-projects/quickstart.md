# Quickstart: Goal Projects

Gates: `npm run typecheck`, `npm run build`.

Rebuild in TouchDesigner: execute `scripts/td/build_goal_projects.py` with `SCRIPTS_DIR` set. It
builds into `/goal_projects`. It never turns on a camera.

| # | Do | Expect |
|---|----|--------|
| 1 | Open "I want to…" | 5 goals listed |
| 2 | Open each new goal | Summary, connected network, steps, result image labelled as a still frame, lesson links |
| 3 | Select boxes in each network | The map opens that operator |
| 4 | Rebuild one goal in TouchDesigner from the app | Matches its image |
| 5 | Bundle | ≤ 200 KB gzipped |
| 6 | axe on each goal | No violations |
