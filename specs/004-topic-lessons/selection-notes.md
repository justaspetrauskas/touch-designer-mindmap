# Selection Notes: Topic Lessons

Parameter choices for operators added or extended by this feature, following feature 003's rules
(lesson settings first, then main-page parameters that change what you see, then references; 4–8
unless explained).

| Operator | Parameters | Used by lessons | Reasoning |
|----------|------------|-----------------|-----------|
| Feedback TOP (`feedbackTOP`) | top, reset | top | Exception (2): Target TOP and Reset are its only parameters besides Reset Pulse and Common. |
| Circle TOP (`circleTOP`) | radius, rotate, center, fillcolor, fillalpha, border, bgcolor, borderwidth, outputresolution, resolution | radius, center, outputresolution, resolution | Over 8 because the trails build sets the Common-page resolution pair; the other eight are its main shape and colour controls. |
| Box SOP (`boxSOP`) | size, t, r, s, texture | size | Size, centre, rotate, uniform scale and texture coordinates. Divisions skipped: divided boxes don't render. |
| Trim CHOP (`trimCHOP`) | relative, start, end, discard | relative, start, end | Its main page. Shift Start to 0 skipped (no docs entry). |
| Light COMP (`lightCOMP`, extended) | + lookat | lookat | The 3D basics build aims its light with Look At. |
| Geometry COMP (`geometryCOMP`, extended) | + instancety, instancesop, instancesy | all three | The instancing build places copies from a grid (Translate X/Y/Z) and sizes them from a Noise TOP (Scale OP, Scale Y). That takes it to 11, which is allowed because lessons set them. |
| PBR MAT (`pbrMAT`, extended) | + basecolor, metallic, roughness | all three | The 3D basics build sets them. Metallic defaults to 1 and renders black under a single point light (found while prototyping). That takes it to 11, allowed because lessons set them; feature 003 had already flagged Roughness and Metallic as next in line. |

Checked against TouchDesigner 2025.33230: Trim CHOP menus (Unit Values: abs/rel/cur/slice; Discard:
exterior/interior), Feedback TOP Reset (0 = feedback on, 1 = pass input through).

## Final checks (T017–T021, 2026-12-01)

- All four builds rebuilt in TouchDesigner 2025.33230 from `scripts/td/build_topic_lessons.py`, and result
  images captured: audio on a beat (drive 0.48), feedback after trails had built up.
- Browser: 4 of 4 topics open their lesson. 73 of 73 build settings link. Every result image loads and
  says the real thing moves. `?node=soon:feedback` opens the feedback lesson. The Noise lesson's
  "Where next" points at the new lessons.
- Fixed in passing: result images were stretched (720 × 720 drawn at 527 × 360) since the pilot,
  because the flex layout stretched their width while their height was capped. They now keep their
  aspect ratio.
- axe 4.14.1: no violations on the four lessons and the Feedback TOP.
- Bundle: 159.5 KB gzipped (target 200 KB).
