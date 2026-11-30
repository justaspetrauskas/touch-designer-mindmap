# Quickstart: Topic Lessons

## Gates

```bash
npm run typecheck
npm run build
```

`build` fails if two lessons share a key operator, a topic points at a missing lesson, or any
build setting has no parameter to link to.

## Rebuild the lessons in TouchDesigner

With TouchDesigner 2025 and the MCP server running, execute `scripts/td/build_topic_lessons.py`
with `SCRIPTS_DIR` set to the `scripts/td` folder. It builds all four in `/topic_lessons`.

## Manual checks

| # | Do | Expect |
|---|----|--------|
| 1 | Open `/` | The four topics sit where they were, with no "coming soon" styling |
| 2 | Select each topic | Its lesson opens: concept, parameters link, one build, ≥ 3 swap cards, further links (SC-001, SC-005) |
| 3 | Step through each build | Every setting links. The last step shows the result image, and says it moves where it does (SC-003, FR-012) |
| 4 | Open `/?node=soon:feedback` | The feedback lesson opens (SC-006) |
| 5 | Open the Noise lesson's "Where next" links | They open the new lessons |
| 6 | Rebuild one lesson in TouchDesigner from the app alone | Matches the result image (SC-004) |
| 7 | `npm run build` | Bundle ≤ 200 KB gzipped |
| 8 | Run axe on each lesson | No violations |
