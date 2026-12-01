# Implementation Plan: Goal Projects

**Branch**: `005-goal-projects` | **Date**: 2026-12-01 | **Spec**: [spec.md](./spec.md)

## Summary

Four new goals, each a network of operators that was checked in TouchDesigner, with a result
image. Goals gain an optional result image. Five new operators are added with parameters. All
four projects were prototyped first ([research.md](./research.md)).

## Technical Context

- **Stack**: Unchanged (TypeScript 7, React 19, Vite 8). No new dependencies.
- **Testing**: None, by constitution. The gates are typecheck and build (with content checks).
- **Bundle**: ≤ 200 KB gzipped (today 159 KB).
- **Scale**: 4 goals, 5 operators, about 25 parameters.

## Constitution Check

| Principle | Status |
|-----------|--------|
| I. Goal-First Learning: this feature is goals | ✅ |
| II. One Lesson Shape: no lesson changes | ✅ |
| III. Verified Against Real TD: all four prototyped. Webcam uses a stand-in so nothing personal is captured | ✅ |
| IV. Content Is Data: one file per goal | ✅ |
| V. Show, Don't Tell: network plus result image per goal | ✅ |
| VI. Free, Static, Small: no new dependencies, bundle within target | ✅ |
| VII. Minimal Components: GoalView gains an optional figure, no new component | ✅ |

## Project Structure

```text
scripts/td/build_goal_projects.py   NEW (prototype, also used to capture images)
scripts/td/export_params.py         + 5 operator types
src/content/types.ts                Goal.result?, Goal.resultImage?
src/content/goals/                  + audioGrid.ts, webcamTrails.ts, kaleidoscope.ts, audioParticles.ts
src/content/operators/              + videodeviceinTOP.ts, edgeTOP.ts, mirrorTOP.ts, pointgeneratorPOP.ts, pointspriteMAT.ts
src/components/GoalView/            result figure; hide empty builds section
public/images/goals/                4 result images (.webp)
```

## Delivery order

Foundation (types, GoalView, operators) → US1 audio grid → US2 webcam trails → US3 kaleidoscope →
US4 particles → polish (images, browser, axe, bundle).
