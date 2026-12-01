# Selection Notes: Goal Projects

Parameter choices for operators added by this feature (feature 003's rules).

| Operator | Parameters | Used by goals | Reasoning |
|----------|------------|---------------|-----------|
| Video Device In TOP (`videodeviceinTOP`) | active, driver, device | — | Exception (3): its other parameters are capture-card specific (deinterlace, signal format, bit depth). |
| Edge TOP (`edgeTOP`) | select, blacklevel, strength, offset, edgecolor, combineinput | strength | Its main page: what to detect, how strongly, how thick, what colour, and edges-only vs combined. |
| Mirror TOP (`mirrorTOP`) | pivot, rotate, extend, flipx, flipy | flipx, flipy | All of its parameters except Pivot Unit. |
| Point Generator POP (`pointgeneratorPOP`) | shape, numpoints, distribution, seed, size, radius | numpoints, distribution | Shape, count, fill and scale cover making a cloud. |
| Point Sprite MAT (`pointspriteMAT`) | color, alpha, colormap, pointsize, sizingmodel | pointsize | Colour, opacity, sprite image and size are what you change for particles. |

## Privacy fix in the TouchDesigner export

`scripts/td/export_params.py` no longer exports menu entries for `device` parameters
(`MACHINE_SPECIFIC_MENUS`). Those menus list the hardware on the machine running the export: the
Video Device In's list named the author's camera with a hardware ID. That was caught before it was
committed. The Audio Device In's list (`BlackHole2ch_UID`, `BuiltInMicrophoneDevice`) was already
committed in feature 003. It's removed going forward, but it remains in git history.

## Final checks (T010–T011, 2026-12-01)

- Browser: "I want to…" lists 5 goals. Each new goal shows its network, steps, lesson links and a
  result image at its true aspect ratio, labelled as a still frame. The fabric goal still works
  without an image. Network boxes open their operator. No console errors.
- axe 4.14.1: no violations on the four new goals and the Point Generator POP.
- Bundle: 166 KB gzipped (target 200 KB).
- All four goals were rebuilt in TouchDesigner 2025.33230 by `scripts/td/build_goal_projects.py`.
  The webcam project used the bundled stand-in video; no camera was switched on.
