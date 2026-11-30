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

| Operator | Parameters | Used by lessons | Reasoning |
|----------|------------|-----------------|-----------|
| Analyze CHOP (`analyzeCHOP`) | | | |
| Attribute Create SOP (`attributecreateSOP`) | | | |
| Audio Device In CHOP (`audiodeviceinCHOP`) | | | |
| Audio File In CHOP (`audiofileinCHOP`) | | | |
| Audio Spectrum CHOP (`audiospectrumCHOP`) | | | |
| Camera COMP (`cameraCOMP`) | | | |
| CHOP to SOP (`choptoSOP`) | | | |
| CHOP to TOP (`choptoTOP`) | | | |
| Composite TOP (`compositeTOP`) | | | |
| Constant TOP (`constantTOP`) | | | |
| Environment Light COMP (`environmentlightCOMP`) | | | |
| Geometry COMP (`geometryCOMP`) | | | |
| Grid SOP (`gridSOP`) | | | |
| Lag CHOP (`lagCHOP`) | | | |
| Level TOP (`levelTOP`) | | | |
| Light COMP (`lightCOMP`) | | | |
| Line SOP (`lineSOP`) | | | |
| Math CHOP (`mathCHOP`) | | | |
| Merge CHOP (`mergeCHOP`) | | | |
| Movie File In TOP (`moviefileinTOP`) | | | |
| Noise CHOP (`noiseCHOP`) | | | |
| Noise POP (`noisePOP`) | | | |
| Normal Map TOP (`normalmapTOP`) | | | |
| Null CHOP (`nullCHOP`) | | | |
| Null TOP (`nullTOP`) | | | |
| Out TOP (`outTOP`) | | | |
| PBR MAT (`pbrMAT`) | | | |
| Ramp TOP (`rampTOP`) | | | |
| Rename CHOP (`renameCHOP`) | | | |
| Render TOP (`renderTOP`) | | | |
| Resample CHOP (`resampleCHOP`) | | | |
| RGB Key TOP (`rgbkeyTOP`) | | | |
| Select CHOP (`selectCHOP`) | | | |
| SOP to CHOP (`soptoCHOP`) | | | |
| SSAO TOP (`ssaoTOP`) | | | |
| TOP to CHOP (`toptoCHOP`) | | | |
| Transform TOP (`transformTOP`) | | | |
