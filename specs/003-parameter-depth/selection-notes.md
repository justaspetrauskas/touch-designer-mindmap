# Selection Notes: Parameter Depth

One row per operator: which parameters were chosen and why (research §2). Exceptions to the 4–8 range are explained in the reasoning.

## Work queue (from T006)

First run of the content checks (T006, 2026-11-30): **37 operators with no parameters**, and
**65 distinct settings with no parameter node** across 23 operators. That's the 63
expected, plus 2 the planning missed: the line build sets the Noise TOP's Output Resolution and
Resolution. FR-002 covers every setting, so the Noise TOP gains those 2 nodes (14 → 16).

- `analyzeCHOP`: function
- `attributecreateSOP`: compnml, comptang
- `cameraCOMP`: tz, ty, rx
- `compositeTOP`: operand
- `constantTOP`: color
- `environmentlightCOMP`: envlightmap
- `geometryCOMP`: material, rx, rz, instancing, instanceop, instancetz
- `gridSOP`: rows, cols
- `levelTOP`: highr, highg, lowb, format, contrast, brightness1, stepping, stepsize
- `lightCOMP`: dimmer, shadowtype
- `lineSOP`: points, pa, pb
- `mathCHOP`: fromrange1, fromrange2, torange, fromrange
- `moviefileinTOP`: file
- `noiseTOP`: outputresolution, resolution
- `pbrMAT`: basecolormap, emitmap, emit, normalmap, heightmapenable, heightmap, displaceverts, displacescale
- `rampTOP`: type
- `renameCHOP`: renamefrom, renameto
- `renderTOP`: resolution, camera, lights
- `resampleCHOP`: timeslice, method, relative, start, end
- `rgbkeyTOP`: redmax, greenmax, bluemax, invert
- `selectCHOP`: channames
- `toptoCHOP`: g, b, a
- `transformTOP`: s

## Operators

The Noise TOP keeps its 14 parameters from the pilot and gains Output Resolution and Resolution (16 in total), because the line build sets them.

| Operator | Parameters | Used by lessons | Reasoning |
|----------|------------|-----------------|-----------|
| Analyze CHOP (`analyzeCHOP`) | function, timeslice | function | Exception (2): Function is the only main-page control. Time Slice added because it changes results for live audio, which feature 004 needs. |
| Attribute Create SOP (`attributecreateSOP`) | compnml, comptang, mikktspace | compnml, comptang | Exception (3): it has only three parameters, all included. |
| Audio Device In CHOP (`audiodeviceinCHOP`) | active, driver, device, rate, bufferlength, numchan | — | Active, driver, device, rate, buffer length and channel count cover getting live audio in. |
| Audio File In CHOP (`audiofileinCHOP`) | file, play, playmode, speed, cue, repeat, mono | — | File, play, play mode, speed, cue, repeat and mono cover playing a track for testing. Wording matches the fabric goal for feature 004. |
| Audio Spectrum CHOP (`audiospectrumCHOP`) | mode, fftsize, frequencylog, highfreqboost, outputmenu, outlength | — | All six main-page parameters: mode, FFT size, log scaling, high boost and output length, which feature 004 will rely on. |
| Camera COMP (`cameraCOMP`) | t, r, lookat, projection, fov, near, far | tz, ty, rx | Translate and rotate are lesson settings (tz, ty, rx resolve to them); Look At, projection, FOV and near/far are the rest of framing a shot. |
| CHOP to SOP (`choptoSOP`) | chop, chanscope, attscope, mapping, compnml | — | CHOP reference, channel and attribute scope, mapping and compute normals. Start/End Position skipped (only used without a template input). |
| CHOP to TOP (`choptoTOP`) | chop, dataformat, clamp, layout | — | CHOP reference, data format, clamp and layout decide how numbers become pixels. |
| Composite TOP (`compositeTOP`) | operand, swaporder, size, prefit, t, s | operand | Operation is what lessons use; swap order, fixed layer, pre-fit and the overlay transform cover every first-week question about combining images. |
| Constant TOP (`constantTOP`) | color, alpha, outputresolution, resolution | color | Colour and alpha are the whole point; resolution pair added because a generator with no input needs its size set. Combine with Input skipped (no docs entry, rarely needed). |
| Environment Light COMP (`environmentlightCOMP`) | c, dimmer, envlightmap, envlightmapquality, envlightmaprotate | envlightmap | Environment map is the lesson setting; colour, dimmer, quality and rotation are its other main controls. |
| Geometry COMP (`geometryCOMP`) | t, r, s, instancing, instanceop, instancetx, instancetz, material | material, rx, rz, instancing, instanceop, instancetz | Material, rotate and three instancing settings are lesson settings; translate, scale and Translate X round out placing and instancing objects. |
| Grid SOP (`gridSOP`) | orient, size, t, rows, cols, texture | rows, cols | Rows and columns are lesson settings; orientation, size, centre and texture coordinates cover building a displaceable surface. |
| Lag CHOP (`lagCHOP`) | lagmethod, lag, overshoot, clamp, slope | — | Method, lag, overshoot and the slope clamp pair are its main page. Acceleration clamp skipped as advanced. |
| Level TOP (`levelTOP`) | brightness1, contrast, highr, highg, lowb, stepping, stepsize, format | highr, highg, lowb, format, contrast, brightness1, stepping, stepsize | Exactly the 8 settings the lessons use; together they cover the main controls (brightness, contrast, per-channel range, stepping) plus the Pixel Format the height maps need. |
| Light COMP (`lightCOMP`) | t, r, c, dimmer, lighttype, coneangle, shadowtype | dimmer, shadowtype | Dimmer and shadow type are lesson settings; position, aim, colour, type and cone angle are the rest of placing a light. |
| Line SOP (`lineSOP`) | pa, pb, points | points, pa, pb | Exception (3): the line has only four parameters and texture coordinates are rarely needed. |
| Math CHOP (`mathCHOP`) | preop, chanop, chopop, postop, gain, postoff, fromrange, torange | fromrange1, fromrange2, torange, fromrange | Range pair is the lesson setting; pre/post operations, combine modes, multiply and post-add are the main page. Pre-Add skipped (Post-Add covers the same need). |
| Merge CHOP (`mergeCHOP`) | align, duplicate | — | Exception (2): Align and Duplicate Names are its only non-Common parameters. |
| Movie File In TOP (`moviefileinTOP`) | file, playmode, play, speed, cue, index | file | File is the lesson setting; play mode, play, speed, cue and index are what beginners reach for when the file is a video. |
| Noise CHOP (`noiseCHOP`) | type, seed, period, harmon, rough, amp, offset, t | — | Mirrors the Noise TOP core set (type, seed, period, harmonics, roughness, amplitude, offset, translate) so the two can be compared directly. |
| Noise POP (`noisePOP`) | noiselookupattr, type, period, harmon, amp0, offset0, t, combineop | — | Checked in TouchDesigner: by default it adds noise to P (position). Lookup attribute, type, period, harmonics, amplitude, offset, translate, plus the Combine Operation that makes it displace. |
| Normal Map TOP (`normalmapTOP`) | source, method, offset, heightmap | — | Source, method, sample step and height-in-alpha are its main controls. Z-Scale skipped: no docs entry to check it against. |
| Null CHOP (`nullCHOP`) | cooktype | — | Exception (1): Cook Type is its only parameter of its own; the rest are cooking checks or Common. |
| Null TOP (`nullTOP`) | format | — | Exception (1): the Null TOP has no parameters of its own. Pixel Format (Common page) is included because a Null is a sensible place to set it for everything downstream. |
| Out TOP (`outTOP`) | label | — | Exception (1): Label is the only documented parameter of its own. Select TOP and Connect Order have no docs entries. |
| PBR MAT (`pbrMAT`) | emit, basecolormap, normalmap, heightmapenable, heightmap, displaceverts, displacescale, emitmap | basecolormap, emitmap, emit, normalmap, heightmapenable, heightmap, displaceverts, displacescale | Exactly the 8 settings the 3D build uses, which reaches the cap; Roughness and Metallic would be next but are left for a later lesson. |
| Ramp TOP (`rampTOP`) | dat, type, phase, period, resolution | type | Type is the lesson setting; the key table, phase, period and resolution (the line build uses 1000 × 1) complete it. |
| Rename CHOP (`renameCHOP`) | renamefrom, renameto | renamefrom, renameto | Exception (2): Rename from and to are its only non-Common parameters. |
| Render TOP (`renderTOP`) | camera, geometry, lights, antialias, bgcolor, cullface, resolution | resolution, camera, lights | Camera, lights and resolution are lesson settings; geometry, anti-alias, background and cull face are the first things to fix in a render. Resolution notes the Non-Commercial 1280 cap found in testing. |
| Resample CHOP (`resampleCHOP`) | method, rate, relative, start, end, interp, timeslice | timeslice, method, relative, start, end | Five lesson settings (method, unit values, start, end, time slice) plus rate and interpolation. Method behaviour checked in TouchDesigner during the pilot. |
| RGB Key TOP (`rgbkeyTOP`) | redmin, redmax, greenmin, greenmax, bluemin, bluemax, invert | redmax, greenmax, bluemax, invert | Seven parameters: min/max for each colour plus invert. The lesson sets the three maxes and invert, and the mins only make sense alongside them. Soft edges skipped. |
| Select CHOP (`selectCHOP`) | chops, channames, renamefrom, renameto | channames | Channel names is the lesson setting; the CHOPs reference and the rename pair are its whole main page. |
| SOP to CHOP (`soptoCHOP`) | sop, position, colorrgb, normal, custom | — | SOP reference plus the attribute toggles beginners use: position, colour, normal and custom. |
| SSAO TOP (`ssaoTOP`) | quality, ssaoradius, contrast, attenuation, blurradius, combinewithcolor | — | Quality, radius, contrast, attenuation, blur and combine-with-colour are what you tune for crease shadows. Sample directions/steps skipped as fine-tuning covered by Quality. |
| TOP to CHOP (`toptoCHOP`) | top, downloadtype, r, g, b, a, crop | g, b, a | Green/Blue/Alpha are lesson settings (cleared); TOP reference, download type, red and crop complete what matters for reading pixels. |
| Transform TOP (`transformTOP`) | t, rotate, s, p, bgcolor, extend | s | Scale is the lesson setting; translate, rotate, pivot, background and extend are the rest of its main page. |

## Readability and order checks (T019–T020, 2026-12-01)

- Start view: 13 nodes, identical to `main` (root, 7 families, Converters, 4 coming-soon topics).
- Every one of the 38 operators expanded in turn: no overlapping labels. The longest list is
  the Noise TOP (16 parameters plus its concept).
- Order: Level TOP, Math CHOP, Grid SOP, PBR MAT and Light COMP match the order on Derivative's
  docs pages as well as the export. The build's order rule covers all operators against the
  export.

## Final checks (T021–T025, 2026-12-01)

- Selection notes: all 37 rows filled; every operator outside 4–8 says why (Analyze, Rename,
  Line, Attribute Create, Null TOP, Out TOP, Merge, Null CHOP).
- Totals: 195 new parameter nodes on 37 operators, plus 2 on the Noise TOP.
- Links: 88 of 88 settings shown across the three Noise builds are links (65 distinct).
- Accessibility: axe 4.14.1 reports no violations on Level TOP, PBR MAT Displace Vertices,
  Audio Spectrum CHOP and RGB Key Green Max.
- Bundle: 151.2 KB gzipped (target 200 KB; the estimate was 160–165 KB).
