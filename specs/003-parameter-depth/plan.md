# Implementation Plan: Parameter Depth for Every Operator

**Branch**: `003-parameter-depth` | **Date**: 2026-11-30 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `specs/003-parameter-depth/spec.md`

## Summary

Give the 37 operators other than the Noise TOP their key parameters (about 200 parameter
nodes), so all 63 settings that lessons and goals use link somewhere and every operator can
be explored at the Noise TOP's depth.

This is almost entirely content: each operator file gets a `parameters` array, which the
existing types, content index, map and setting links already support. The code changes are
small load-time checks that enforce TouchDesigner's grouping and order and the "every setting
links" rule, so the existing build gate keeps the content honest. Meanings are checked against
Derivative's documentation for every operator.

## Technical Context

**Language/Version**: TypeScript 7, React 19.3, Vite 8 (unchanged)

**Primary Dependencies**: None new at runtime. One dev-only tool, `vite-node`, runs the content checks during `npm run build` (see Structure Decision)

**Storage**: N/A. Content is compiled in.

**Testing**: None, by constitution. The gates are `npm run typecheck` and `npm run build`, which now runs the content checks in Node before bundling, and the manual checks in [quickstart.md](./quickstart.md).

**Target Platform**: Unchanged (evergreen browsers, desktop-first, phone-usable)

**Project Type**: Static single-page web app (unchanged)

**Performance Goals**: JS bundle ≤ 200 KB gzipped, raised from the pilot's 150 KB. Research §7 has the measurement and reasoning. The pilot's real goal (usable within 3 s on home broadband) is unaffected.

**Constraints**: Start view unchanged. No overlapping labels when any operator is expanded.

**Scale/Scope**:
- 37 operator files edited, about 200 parameters
- 63 lesson and goal settings to cover
- 1 new check module, 1 selection-notes document

## Constitution Check

*Gate before Phase 0, re-checked after Phase 1.*

| Principle | How the plan complies | Status |
|-----------|----------------------|--------|
| I. Goal-First Learning | Every parameter gets the full explainer (when to use, instead-of). Lesson and goal settings all become links | ✅ |
| II. One Lesson Shape | Untouched. No lesson changes | ✅ |
| III. Verified Against Real TD | Names and groups come from the export (type-checked). Order and grouping are checked at load. Meanings are checked against Derivative's docs per operator, and against TouchDesigner where the docs are thin. Writing is original, and docs text stays in the scratchpad | ✅ |
| IV. Content Is Data | Content goes in the existing operator files. Adding a parameter means adding an entry | ✅ |
| V. Show, Don't Tell | Setting links now always land on a real explanation. The start view is unchanged. The quickstart includes an axe check | ✅ |
| VI. Free, Static, Small | No new runtime dependencies. One dev-only tool (`vite-node`) makes the content checks a real build gate. The bundle target rises to 200 KB with recorded reasoning, and lazy loading is deferred until it's actually needed | ✅ (justified, research §7) |
| VII. Minimal Components, Separate Constants | No component changes. Checks live in `src/lib/` | ✅ |
| Workflow: Context7 | No new libraries or React patterns, so nothing new to look up | ✅ |
| Workflow: No tests | Load-time checks only, no test suite | ✅ |

**Post-design re-check**: unchanged.

## Project Structure

### Documentation (this feature)

```text
specs/003-parameter-depth/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── selection-notes.md   # filled during implementation, one row per operator
├── checklists/
│   └── requirements.md
└── tasks.md             # /speckit-tasks
```

### Source Code (repository root)

```text
src/
├── content/operators/*.ts       # 37 files gain a `parameters` array (noiseTOP.ts unchanged)
├── lib/contentChecks.ts         # NEW: group, order, count and link checks; throws on failure
└── main.tsx                     # imports contentChecks once, so checks also run in the dev server
package.json                     # build: tsc -b && vite-node src/lib/contentChecks.ts && vite build
```

**Structure Decision**: The checks go in a new `src/lib/contentChecks.ts`, not inside
`contentIndex.ts`. The link check needs `settingInfo` from `src/lib/settings.ts`, which already
imports `contentIndex`. Putting the checks in their own module avoids a circular import.
`main.tsx` imports it for its side effect, so a broken rule shows in the dev server.

`vite build` only bundles code, it doesn't run it, so load-time checks alone never fail a
build. That was also true of the pilot's content-index checks. To make the gate real,
`npm run build` first runs `contentChecks.ts` in Node with `vite-node` (a dev dependency, which
understands the `@/` alias and `import.meta.glob`). That covers the pilot's existing checks and
the new ones. `vite-node` is dev-only, adds nothing to the shipped bundle, and replaces what
would otherwise be a hand-rolled script runner.

## Delivery order

1. **Checks first**: write `contentChecks.ts`. With no new content, the link check is expected
   to fail and list all 63 dead links. That list is the work queue for step 2.
2. **US1, settings used by lessons**: add parameters for the 22 operators that lessons and
   goals use, family by family, until the link check passes.
3. **US2, key parameters everywhere**: fill each of the 37 operators up to its key set (4–8),
   recording each choice in `selection-notes.md`.
4. **US3, readability and polish**: expand every operator in the browser, check order against
   TouchDesigner for a sample, run axe, check bundle size.

## Complexity Tracking

| Deviation | Why needed | Simpler alternative rejected because |
|-----------|-----------|--------------------------------------|
| Bundle target 150 → 200 KB gzipped | About 200 explanations add an estimated 28–35 KB to a 129 KB bundle | Lazy-loading parameter text would make the content index, checks and panel asynchronous, which is real complexity for a few tenths of a second on 4G. Revisit if 004/005 pass 200 KB |
