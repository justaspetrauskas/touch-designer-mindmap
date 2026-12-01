# Implementation Plan: Resizable Split and Richer Operator Panel

**Branch**: `006-resizable-split` | **Date**: 2026-12-01 | **Spec**: [spec.md](./spec.md)

## Summary

The border between map and panel becomes a focusable separator that resizes the panel by
pointer and keyboard, with the width kept in local storage. Operator pages gain three things built
only from existing content: parameter cards, a "Used in" list, and a small in/out network that
reuses the goal network's layout and boxes. Decisions are in [research.md](./research.md).

## Technical Context

- **Stack**: Unchanged (TypeScript 7, React 19, Vite 8). No new dependencies.
- **Testing**: None, by constitution. The gates are typecheck and build (with content checks).
- **Storage**: `localStorage`, one key, read and written defensively.
- **Bundle**: ≤ 200 KB gzipped (today 166 KB); expected growth a few KB.
- **Scale**: 47 operators, 5 goals, 5 lessons; usage is computed once at load.

## Constitution Check

| Principle | Status |
|-----------|--------|
| I. Goal-First Learning: "Used in" links every operator back to goals and lessons | ✅ |
| II. One Lesson Shape: lessons unchanged | ✅ |
| III. Verified Against Real TD: no new TD claims; wiring comes from already-verified content | ✅ |
| IV. Content Is Data: usage and neighbours derived in `src/lib`, no new content | ✅ |
| V. Show, Don't Tell: connections shown as a network, not prose | ✅ |
| VI. Free, Static, Small: no dependencies, static, bundle within target | ✅ |
| VII. Minimal Components: logic in `usePanelWidth` and `src/lib/operatorUsage.ts`; components render only; sizes as tokens | ✅ |

One justified exception to "nothing inline": the visitor's chosen width is a runtime value, so it
is set as a single CSS custom property (`--panel-width`) on `.App-main`. All defaults, limits and
steps stay tokens or constants.

## Project Structure

```text
src/constants/panel.ts                       NEW keyboard step, storage key
src/constants/uiText.ts                      + resizer label, used-in, connections, empty state
src/styles/tokens.css                        + panel min width, map min width, resizer width
src/lib/panelWidth.ts                        NEW parse/clamp/load/save, tiny external store
src/hooks/usePanelWidth.ts                   NEW useSyncExternalStore + drag and key handlers
src/components/PanelResizer/                 NEW separator (render only)
src/App.tsx, src/App.css                     resizer between map and panel; width via --panel-width
src/lib/operatorUsage.ts                     NEW usage (goals, builds) and neighbours per operator
src/components/DetailPanel/                  + DetailPanelParams, DetailPanelUsedIn, DetailPanelNeighbours
```

## Delivery order

Foundation (tokens, constants, uiText, `panelWidth`, `operatorUsage`) → US1 resizer → US2 Used in →
US3 connections → US4 parameter cards → polish (browser checks at 768/1024/1440 and mobile, axe,
bundle, reduced motion).
