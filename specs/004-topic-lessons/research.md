# Research: Topic Lessons

Phase 0 decisions for [plan.md](./plan.md). All four builds were prototyped in TouchDesigner
2025.33230 on 2026-12-01 with `scripts/td/build_topic_lessons.py` before planning, so every
decision below is based on a build that ran.

No new libraries, so no Context7 lookups were needed.

## 1. Topic nodes become lesson entry points (FR-001–FR-003)

- **Decision**: Replace `src/content/comingSoon.ts` with `src/content/topics.ts`. Each topic has
  an id, a label and the id of its lesson. The map node kind `soon` becomes `topic`, with ids
  `topic:<slug>`. Selecting a topic node opens its lesson in the panel directly. The URL stays
  `?node=topic:<slug>` until the visitor picks a build, then moves to the lesson URL.
- **Old links (FR-003)**: `urlState` maps a `soon:<slug>` value to `topic:<slug>` before lookup,
  so shared links from before this feature keep working. The four slugs are unchanged.
- **Rationale**: Topics stay where they are on the map (FR-002), and opening the lesson needs
  no extra click.
- **Alternatives**: Keeping `soon:` ids forever was rejected, because the name would be wrong
  for every future reader. A redirect to `?lesson=` was rejected, because the map would lose
  the topic selection.

## 2. One build per lesson (FR-004, FR-008)

- **Decision**: Change `Lesson.builds` from "at least 2" to "at least 1"
  (`[Build, ...Build[]]`), and amend constitution principle II from "2–4 builds" to "1–4
  builds" (version 1.3.0).
- **Rationale**: Follows the scope the user chose. The type keeps "at least one", so a lesson
  can't ship with no build.

## 3. Builds (FR-005), as prototyped

| Lesson | Build | Operators | Prototype finding |
|--------|-------|-----------|-------------------|
| Audio reactivity | Music → bass → noise | Audio File In → Audio Spectrum → **Trim** → Analyze (Average) → Lag → Math → Noise TOP (Amplitude by expression) → Out | Bass lives in log-scaled bands **16–31** of 128, not 0–3 (those are nearly empty). Measured bass average ≈0.22 → Math 0–0.4 → 0.1–0.9 drives Amplitude ≈0.54 |
| Feedback loops | Swirling trails | **Circle** → **Feedback** (Target TOP = comp1) → Transform (scale 1.01, rotate 0.6) → Level (brightness 0.97) → Composite (Add, circle + faded feedback) → Out | Trails build up over a few seconds. The Feedback TOP's *input* is only the reset image; the loop comes from its Target TOP, so the step list has no backwards wire |
| Instancing | Field of boxes | Grid SOP (24 × 24) → Geometry COMP instancing (positions from the grid's P) + Noise TOP 24 × 24 as the **Scale OP** (sy = r) + **Box** SOP inside | 576 instances. Each instance attribute can come from a different operator (Translate OP, Scale OP) |
| 3D scene basics | Lit box | **Box** SOP → PBR MAT → Geometry COMP → Camera → Light (aimed with Look At) → Render → Out | **PBR MAT's Metallic defaults to 1**, which renders almost black with only a point light. Metallic 0 fixes it. A clear swap card |

- **Audio source**: TouchDesigner's bundled `Samples/Audio/JeremyCaulfield_www.dumb-unit.com.mp3`,
  referenced by expression (`app.samplesFolder + ...`) so it works on any install. The other
  bundled file (`SonarBlackie666.wav`) was tried first and rejected: it peaks at about 0.002 and
  is too quiet to drive anything.
- **Audio Spectrum Output Length**: setting 32 had no effect in testing (the output stayed at 128),
  so the build keeps 128 and selects the bass by sample range.

## 4. New operators (FR-010)

`feedbackTOP`, `circleTOP`, `boxSOP` and `trimCHOP` are added to the TouchDesigner export list and
to the map, each with key parameters by feature 003's rules (research §2 of 003). Feedback TOP has
only Target TOP and Reset, so it's an expected exception with fewer than 4.

The PBR MAT gains Base Color, Metallic and Roughness because the 3D build sets them. That takes
it past 8, which 003's rule allows when lessons set the parameters.

## 5. Key operators (FR-009)

Audio Spectrum CHOP, Feedback TOP, Geometry COMP and Render TOP, as in the spec. A new content
check rejects two lessons sharing one key operator.

## 6. Result images (FR-012)

Captured from TouchDesigner as WebP, like the Noise builds. Audio, feedback and instancing move,
so each build's `result` text says so next to the still image.

## 7. Bundle

Four lessons and about 25 parameters add an estimated 10–15 KB gzipped to today's 151 KB, which
stays under the 200 KB target from feature 003.
