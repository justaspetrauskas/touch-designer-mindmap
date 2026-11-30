---

description: "Task list for topic lessons"
---

# Tasks: Topic Lessons

**Input**: Design documents from `specs/004-topic-lessons/`

**Prerequisites**: [plan.md](./plan.md), [spec.md](./spec.md), [research.md](./research.md), [data-model.md](./data-model.md), [quickstart.md](./quickstart.md)

**Tests**: None, by constitution. The gates are `npm run typecheck` and `npm run build`, which runs the content checks.

## Format: `[ID] [P?] [Story] Description`

## How to write each lesson (US1–US4)

Use the prototype in `scripts/td/build_topic_lessons.py` as the source of truth for operators,
order and values. Each lesson file in `src/content/lessons/<name>.ts` has:

- `concept`: up to 4 short paragraphs, plain words, jargon defined
- `operator`: the key operator
- `builds`: one `Build`, with a `why` per step and `settings` using real parameter names (every
  setting must link)
- `swaps`: at least 3, including the mistakes found while prototyping (research §3)
- `further`

The build's `result` says the real thing moves, where it does.

---

## Phase 1: Foundation (Blocking)

- [X] T001 Amend `.specify/memory/constitution.md` principle II to allow 1–4 builds, with a Sync Impact Report and version 1.3.0
- [X] T002 In `src/content/types.ts`: change `Lesson.builds` to `[Build, ...Build[]]`, replace `ComingSoonTopic` with `Topic` (`id: topic:${string}`, `label`, `lesson`), and replace `ComingSoonNodeId` with `TopicNodeId` in `NodeId`
- [X] T003 Replace `src/content/comingSoon.ts` with `src/content/topics.ts` (4 topics, same labels and order, `lesson` ids `audio-reactivity`, `feedback-loops`, `instancing`, `scene-basics`)
- [X] T004 Update `src/lib/contentIndex.ts`: map node kind `soon` → `topic`, add `getTopicLesson(id)`, and update every `soon` reference (search `src/` for `'soon'` and `soon:`, including the MindMap modifier class, DetailPanel subtitle and body, and lesson content links)
- [X] T005 In `src/lib/urlState.ts`, rewrite an incoming `soon:<slug>` node value to `topic:<slug>` before validation
- [X] T006 In `src/App.tsx`, render `LessonView` for a node view whose node is a topic, using that topic's lesson
- [X] T007 Add `feedbackTOP`, `circleTOP`, `boxSOP` and `trimCHOP` to `OPERATOR_TYPES` in `scripts/td/export_params.py`, run it in TouchDesigner, then run `node scripts/td/export_labels.mjs`
- [X] T008 [P] Write operator files with key parameters (003 rules, docs via `scripts/docs/extract_params.mjs`): `src/content/operators/feedbackTOP.ts`, `circleTOP.ts`, `boxSOP.ts`, `trimCHOP.ts`, and record them in `specs/004-topic-lessons/selection-notes.md`
- [X] T009 Add to `src/lib/contentChecks.ts`: no two lessons share a key operator, and every topic's lesson exists
- [X] T010 Run `npm run build`. It's expected to fail only because the four topic lessons don't exist yet

**Checkpoint**: Foundation in place. The build reports the 4 missing lessons

---

## Phase 2: User Story 1 - Audio reactivity (P1) 🎯 MVP

- [X] T011 [US1] Write `src/content/lessons/audioReactivity.ts` (key operator `op:audiospectrumCHOP`, build `bass-noise` from the prototype, swaps including "bass bands 16–31 vs the first bands" and "no Lag → flicker")

## Phase 3: User Story 2 - Feedback loops (P2)

- [X] T012 [US2] Write `src/content/lessons/feedbackLoops.ts` (key operator `op:feedbackTOP`, build `trails`, swaps including "fade below 1 vs 1 or above (blows out to white)" and "Target TOP vs wiring a loop")

## Phase 4: User Story 3 - Instancing (P3)

- [X] T013 [US3] Write `src/content/lessons/instancing.ts` (key operator `op:geometryCOMP`, build `box-field`, swaps including "instancing vs Copy SOP" and "one OP for everything vs a separate Scale OP")

## Phase 5: User Story 4 - 3D scene basics (P4)

- [X] T014 [US4] Add Base Color (`basecolor`), Metallic and Roughness to `src/content/operators/pbrMAT.ts` in TouchDesigner's order, and note it in `selection-notes.md`
- [X] T015 [US4] Write `src/content/lessons/sceneBasics.ts` (key operator `op:renderTOP`, build `lit-box`, swaps including "Metallic 1 (default, renders black) vs 0" and "no light vs a light aimed with Look At")
- [X] T016 [US4] Run `npm run build`. All content checks pass

---

## Phase 6: Polish

- [X] T017 Re-run `scripts/td/build_topic_lessons.py` in TouchDesigner, and save each build's result as WebP to `public/images/builds/` (`audio-bass-noise`, `feedback-trails`, `instanced-field`, `lit-box`). Let moving builds run a few seconds first
- [X] T018 Update the Noise lesson's "Where next" links and any other `soon:` content links to `topic:` ids, and update `README.md` (the TD scripts now need `SCRIPTS_DIR`)
- [X] T019 Browser: quickstart checks 1–5, and step every build checking that all settings are links
- [X] T020 [P] axe on each lesson (temporary file from the scratchpad, removed afterwards)
- [X] T021 Bundle ≤ 200 KB gzipped, then run all quickstart checks

## Dependencies

- Phase 1 blocks everything. T002 → T003 → T004. T007 before T008.
- US1–US4 are independent (different lesson files). T014 before T015.
- Polish last.

## Notes

T007, T017 and quickstart check 6 need TouchDesigner open with the MCP server.
