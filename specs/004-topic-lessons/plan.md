# Implementation Plan: Topic Lessons

**Branch**: `004-topic-lessons` | **Date**: 2026-12-01 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `specs/004-topic-lessons/spec.md`

## Summary

Turn the four "coming soon" topics into lessons with one TouchDesigner-checked build each. All
four builds were prototyped in TouchDesigner before planning ([research.md](./research.md) §3).

The work is mostly content:
- 4 lesson files
- 4 new operators with parameters
- 3 extra PBR MAT parameters

There are small code changes: topic nodes replace coming-soon nodes and open their lesson, old
`soon:` links map to the new `topic:` ids, lessons may have one build, and a new content check
ensures no two lessons share a key operator.

## Technical Context

**Language/Version**: TypeScript 7, React 19.3, Vite 8 (unchanged)

**Primary Dependencies**: None new

**Storage**: N/A

**Testing**: None, by constitution. The gates are `npm run typecheck` and `npm run build` (with content checks).

**Target Platform / Project Type**: Unchanged

**Performance Goals**: Bundle ≤ 200 KB gzipped (today 151 KB, estimated +10–15 KB)

**Constraints**: Every build setting links (enforced by 003's check). Old topic links keep working.

**Scale/Scope**: 4 lessons, 4 builds (6–8 steps each), 12+ swap cards, 4 new operators, about 25 new parameters

## Constitution Check

| Principle | How the plan complies | Status |
|-----------|----------------------|--------|
| I. Goal-First Learning | Each lesson explains when and why, with swap cards from real mistakes found while prototyping | ✅ |
| II. One Lesson Shape | All five parts kept. The build ladder becomes **1–4** builds: an amendment (1.3.0) following the user's agreed scope | ⚠️ Amended, see Complexity Tracking |
| III. Verified Against Real TD | All builds prototyped and re-checked in TouchDesigner. New operators come from the export, with meanings from Derivative's docs | ✅ |
| IV. Content Is Data | One file per lesson, topics in one content file | ✅ |
| V. Show, Don't Tell | Reuses the step-through views. Moving results are labelled as moving | ✅ |
| VI. Free, Static, Small | No new dependencies. Bundle within target | ✅ |
| VII. Minimal Components | Changes are in `contentIndex`, `urlState`, `contentChecks` and the panel switch. No new components | ✅ |

## Project Structure

```text
specs/004-topic-lessons/        spec, plan, research, data-model, quickstart, tasks, checklists/
.specify/memory/constitution.md principle II: 1–4 builds (1.3.0)
scripts/td/
├── lesson_helpers.py           shared build helpers (moved out of build_noise_lesson.py)
├── build_noise_lesson.py       now uses lesson_helpers.py
├── build_topic_lessons.py      NEW: builds the four topic builds in TD
└── export_params.py            + feedbackTOP, circleTOP, boxSOP, trimCHOP
public/images/builds/           + audio-bass-noise, feedback-trails, instanced-field, lit-box (.webp)
src/
├── content/
│   ├── comingSoon.ts           → replaced by topics.ts
│   ├── topics.ts               NEW: 4 topics → lesson ids
│   ├── types.ts                Lesson.builds ≥ 1; Topic type; topic node ids
│   ├── lessons/                + audioReactivity.ts, feedbackLoops.ts, instancing.ts, sceneBasics.ts
│   └── operators/              + feedbackTOP.ts, circleTOP.ts, boxSOP.ts, trimCHOP.ts; pbrMAT.ts +3 params
├── lib/
│   ├── contentIndex.ts         topic nodes; getLessonForTopic
│   ├── urlState.ts             soon:<slug> → topic:<slug>
│   └── contentChecks.ts        + key operator used by at most one lesson; every topic's lesson exists
├── components/DetailPanel/     topic node → lesson (the panel switch lives in App.tsx)
└── App.tsx                     node view of kind topic renders LessonView
```

## Delivery order

1. **Foundation**: types, constitution amendment, topics replace coming-soon, the `soon:` alias, new checks, and the new operators exported with their parameters.
2. **US1**: audio lesson.
3. **US2**: feedback lesson.
4. **US3**: instancing lesson.
5. **US4**: 3D basics lesson, plus the PBR MAT's extra parameters.
6. **Polish**: images, browser checks, accessibility, bundle, README.

## Complexity Tracking

| Deviation | Why needed | Simpler alternative rejected because |
|-----------|-----------|--------------------------------------|
| Constitution II amended: build ladder 1–4 (was 2–4) | The user chose one build per topic for this feature | Inventing a second build per topic would double the TouchDesigner verification work for content the user deferred |
