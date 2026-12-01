# Research: Goal Projects

All four projects were prototyped in TouchDesigner 2025.33230 on 2026-12-01 with
`scripts/td/build_goal_projects.py`, and all four produced their effect.

## 1. Projects as prototyped

| Goal | Network | Finding |
|------|---------|---------|
| Instanced audio grid | Audio File In → Audio Spectrum → Resample (32 bands) → Math (gain 6, +0.05) → Geometry COMP (Scale OP, sy = chan1) ← Line SOP (32 points, positions) + Box SOP (bar, centred at y 0.5 so it grows upwards) → Camera, Light → Render | Bars form a live spectrum. Resample gives exactly 32 bands, because Audio Spectrum's Output Length had no effect in 004 |
| Webcam feedback trails | Video Device In → Edge → Feedback (Target comp1) → Transform (1.005) → Level (0.95) → Composite (Add) | Outlines trail and fade |
| Generative kaleidoscope | Noise (colour) → Feedback → Transform (rotate 1.5, scale 0.99) → Level (0.9) → Composite (Average) → Mirror (flip X and Y) | Four-way symmetry from a single Mirror TOP |
| Audio-reactive particles | Audio chain as in the audio lesson (Trim 16–31 → Analyze → Lag → Math) → Noise POP Amplitude; Point Generator POP (20,000 points on a sphere's surface) → Noise POP → Geometry COMP with Point Sprite MAT → Camera → Render (no lights needed) | A point cloud that roughens with the bass |

## 2. Webcam and privacy

TouchDesigner lists the Mac's built-in camera. The prototype and the result image **do not** use
it: they use the bundled `Samples/Map/Nature/Movie.1.mp4` as a stand-in (Movie File In), so no
image of the author is captured or committed. The goal names Video Device In as the real source
and says a movie file works as a stand-in.

## 3. One operator per type

Goal networks key boxes by operator type (feature 002), so each project uses each type once. All
four designs above already do. The stand-in Movie File In is mentioned in the step text, not as a
network box.

## 4. Result images on goals

Add optional `result` and `resultImage` to `Goal`. `GoalView` shows the image under the network
when present, and hides the "Build the core" section when `builds` is empty. The fabric goal is
unchanged.

## 5. New operators

`videodeviceinTOP`, `edgeTOP`, `mirrorTOP`, `pointgeneratorPOP`, `pointspriteMAT`. Each is
exported and added with key parameters by feature 003's rules. Expected extra parameters on
existing operators: `noisePOP.tz` is covered by its Translate group node, which already exists.
