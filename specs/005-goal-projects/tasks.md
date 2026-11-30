---

description: "Task list for goal projects"
---

# Tasks: Goal Projects

**Tests**: None, by constitution. The gates are typecheck and build.

Write each goal from `scripts/td/build_goal_projects.py` (the checked prototype). Use operator
steps with `inputs` for wires, and parameter steps with `references` for values read by
expression. Each operator type appears once per goal.

## Phase 1: Foundation

- [X] T001 Add `result?` and `resultImage?` to `Goal` in `src/content/types.ts`. In `src/components/GoalView/GoalView.tsx`, show the image and result text under the network when present, and hide the builds section when `builds` is empty. Add any copy to `src/constants/uiText.ts`
- [X] T002 Add `videodeviceinTOP`, `edgeTOP`, `mirrorTOP`, `pointgeneratorPOP` and `pointspriteMAT` to `scripts/td/export_params.py`, export in TouchDesigner, and run `node scripts/td/export_labels.mjs`
- [X] T003 Write the five operator files with key parameters (003 rules) in `src/content/operators/`, and record them in `specs/005-goal-projects/selection-notes.md`
- [X] T004 Run `npm run build` (passes: goals are added one at a time)

## Phase 2: US1 - Instanced audio grid (P1) 🎯 MVP

- [X] T005 [US1] Write `src/content/goals/audioGrid.ts` (links: instancing box-field, audio bass-noise)

## Phase 3: US2 - Webcam feedback trails (P2)

- [X] T006 [US2] Write `src/content/goals/webcamTrails.ts` (Video Device In as the source, the movie stand-in named in its step; links: feedback trails)

## Phase 4: US3 - Generative kaleidoscope (P3)

- [X] T007 [US3] Write `src/content/goals/kaleidoscope.ts` (links: feedback trails, noise texture-2d)

## Phase 5: US4 - Audio-reactive particles (P4)

- [X] T008 [US4] Write `src/content/goals/audioParticles.ts` (links: audio bass-noise)

## Phase 6: Polish

- [X] T009 Capture the four result images from TouchDesigner as WebP into `public/images/goals/` (audio and moving effects after a few seconds; never from a camera), and set each goal's `result` and `resultImage`
- [ ] T010 Browser: quickstart checks 1–3, and update `README.md` to mention `build_goal_projects.py`
- [ ] T011 axe on each goal (temporary file, removed afterwards), bundle ≤ 200 KB, run all quickstart checks
