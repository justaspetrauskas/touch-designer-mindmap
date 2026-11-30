# Research: Noise Pilot

Phase 0 decisions for [plan.md](./plan.md). Library practices were checked in Context7 as the
constitution requires. Package versions are from `npm view` on 2026-11-29.

**Context7 library IDs checked**: `/reactjs/react.dev`, `/vitejs/vite`, `/websites/d3js`,
`/lucide-icons/lucide`. Cloudflare limits came from the Cloudflare docs search.

## 1. App framework and build

- **Decision**: React 19 (19.3.x) + TypeScript, built with Vite 8 (8.4.x) from the `react-ts`
  template. Node 24 locally (Vite needs ^20.19 or >=22.12).
- **Rationale**: The user chose React. Vite is the stack default for a static site with no
  backend.
- **Alternatives**: Next.js was rejected because there's no server, no SSR need, and it adds
  hosting coupling.

## 2. Import alias

- **Decision**: `@/` → `src/`, set in `tsconfig` `paths` and mirrored with Vite `resolve.alias`
  using an absolute path (`fileURLToPath(new URL('./src', import.meta.url))`).
- **Rationale**: The Vite docs note `resolve.tsconfigPaths` has a performance cost and is
  discouraged by the TypeScript team. An explicit alias is one line.
- **Alternatives**: `resolve.tsconfigPaths: true` was rejected for the reason above.

## 3. Routing and shareable state (FR-007)

- **Decision**: No router library. The view state lives in the query string and is read with a
  small `useUrlState` hook built on `useSyncExternalStore`, subscribing to `popstate` and to
  the app's own `pushState` calls. See [contracts/url-state.md](./contracts/url-state.md).
- **Rationale**: React docs recommend `useSyncExternalStore` for browser state that changes
  outside React, and recommend deriving values instead of mirroring them in state. The app is a
  single page, so query parameters cover sharing and back/forward with no router.
- **Alternatives**: React Router was rejected because it's a dependency for one page with four
  query parameters. Hash routing was rejected because query parameters read more clearly in
  shared links.

## 4. Mind map layout and drawing (FR-001, FR-005)

- **Decision**: `d3-hierarchy` (3.1.x) `tree()` with `nodeSize` computes positions for the
  expanded part of the tree. React renders it as SVG. Links are a one-line cubic Bézier path
  string (`M x0,y0 C mx,y0 mx,y1 x1,y1`), which gives the same S-curve as `d3.linkHorizontal`
  (curveBumpX) without adding `d3-shape`. Each node is a horizontal line with the label above
  it and a dot at the end, matching the reference image. The root dot is hollow and child dots
  are filled.
- **Rationale**: Tidy tree layout is the one non-trivial piece of maths, and `d3-hierarchy`
  does it with no DOM coupling. The link curve is simple enough to write.
- **Alternatives**: React Flow was rejected as a full graph editor, too heavy, and its look
  would need fighting. A hand-written tree layout was rejected because it's error-prone when
  sibling subtrees overlap.

## 5. Pan and zoom (FR-005, edge cases)

- **Decision**: `d3-zoom` (3.0.x) with `d3-selection`, attached in a `useMapZoom` hook through
  a ref. `scaleExtent` limits zoom. A reset control applies `zoomIdentity` fitted to the root.
  Transitions are skipped when `prefers-reduced-motion` is set. Keyboard zoom and pan are added
  in the hook (+, -, arrow keys, 0 to reset), because `d3-zoom` doesn't provide them.
- **Rationale**: `d3-zoom` handles wheel, drag, pinch and touch correctly. Doing that by hand is
  where bugs hide.
- **Alternatives**: `svg-pan-zoom` was considered but less flexible about focus transitions. A
  custom pointer-events implementation was rejected because pinch gestures are fiddly.

## 6. Build network view (FR-014, FR-015)

- **Decision**: The app draws its own SVG diagram. A pure `networkLayout` function places each
  step in a column by its longest input path and a row by order within that column. Nodes are
  coloured by family token, and converter steps get a split two-colour border. Stepping shows
  steps `0..n`.
- **Rationale**: Builds are small (≤ ~20 operators) and mostly linear with a few merges
  (Composite inputs). A layered layout takes about 20 lines.
- **Alternatives**: `d3-dag` or `elkjs` were rejected as unnecessary for this size.

## 7. Parameter playground (FR-021–FR-023)

- **Decision**: Raw WebGL2. A fragment shader runs 3D simplex noise (Stefan Gustavson /
  Ashima Arts implementation, MIT) inside a fractal sum. The parameters map as follows:
  - Period → frequency scale
  - Harmonics → octave count
  - Roughness → per-harmonic strength, with a fixed 2× size step between harmonics. In TouchDesigner, Harmonic Spread and Harmonic Gain only apply to the Harmonic Summation type, so they aren't in the Simplex approximation (confirmed in the Noise TOP docs on 2026-11-29)
  - Exponent → `pow` on the normalised value
  - Amplitude and Offset → final scale and bias
  - Monochrome → one channel vs three decorrelated channels
  - Seed → offset into noise space
  - Translate X/Y/Z → sampling offset, with an optional "animate" toggle driving Z over time

  Rendering is on demand: a redraw happens on control change, and runs every frame only while
  animating. If WebGL2 is unavailable, a static image and a message replace the canvas.
- **Rationale**: One full-screen quad and one shader is the smallest thing that feels instant
  (SC-005). three.js is excluded by the constitution unless a 3D preview is approved.
- **Alternatives**: Canvas 2D on the CPU was rejected as too slow at a useful resolution with
  several harmonics.

## 8. Icons and class names

- **Decision**: `lucide-react` (1.84.x), imported per icon. Icon-only buttons put visually
  hidden text inside the button, as Lucide's accessibility guide prefers. `clsx` (2.1.x) is
  used for conditional class names, as the `frontend-component-style` convention requires.
- **Rationale**: These are constitution requirements.

## 9. TouchDesigner name accuracy (FR-024, SC-002)

- **Decision**: A Python script (`scripts/td/export_params.py`) runs inside TouchDesigner 2025
  through the TouchDesigner MCP `execute_python_script` tool. For each operator type used in
  the pilot, it creates a temporary operator, reads `op.pars()` (`name`, `label`, `page`,
  `style`, `default`, slider range, `menuNames`, tuplets), deletes the operator, and writes
  `src/content/generated/tdOperators.ts` with one `as const` export per operator type, so the
  bundle only includes operators that runtime code imports. Content files reference parameters
  by `tdName`, typed as a union of the exported parameter and tuplet names. A misspelled or
  missing name then fails `tsc`, so the existing type-check gate enforces accuracy with no
  test suite.
- **Rationale**: This uses the type-check gate the constitution already requires. Names come
  from TouchDesigner, not memory.
- **Export result (2026-11-29, TouchDesigner 2025.33230)**: 38 operator types, 1,606
  parameters. Findings that changed the spec:
  - The Noise TOP has a **Roughness** parameter (`rough`) as well as Harmonic Gain (`gain`).
    It's now in FR-003.
  - "Transform" is a parameter page, not a parameter. The map shows **Transform Order**
    (`xord`) and **Translate** (tuplet `t` = `tx`, `ty`, `tz`), the one the builds animate.
  - Internal names: `type`, `seed`, `period`, `harmon`, `spread`, `gain`, `rough`, `exp`,
    `amp`, `offset`, `mono`, `aspectcorrect`, `xord`, `t`.
  - Operator type names that differ from a naive guess: `attributecreateSOP`,
    `environmentlightCOMP`, `toptoCHOP`, `choptoTOP`, `soptoCHOP`, `choptoSOP`.
- **Family colours** are captured from TouchDesigner separately (T065), then tuned in
  `tokens.css` for AA contrast.

## 10. Build result images

- **Decision**: One result image per build, captured from TouchDesigner with the MCP
  `get_top_image` tool after the build is recreated there. Images are stored as WebP in
  `public/images/builds/`. Recreating each build in TouchDesigner also doubles as the SC-003
  check.
- **Alternatives**: Per-step screenshots are out of scope per the spec's Assumptions.

## 11. Hosting

- **Decision (2026-11-30)**: Cloudflare Pages free plan, connected to the GitHub repo, with the
  React (Vite) preset (`npm run build` → `dist`). This keeps to the constitution. Setup steps
  are in the repo README.
- **Verified 2026-11-29** (Cloudflare docs):
  - Static asset requests are free and unlimited on all plans.
  - 20,000 files per version on Free, and 25 MiB per file.
  - Pages Free has the same file limits plus 500 builds a month.
  - Cloudflare's Workers best-practices page recommends Workers Static Assets over Pages for
    new projects ("Pages continues to work").
- **Why Pages anyway**: the site is purely static, so Workers' extra flexibility buys nothing;
  Pages gives automatic preview URLs per branch with no setup, and it needs no constitution
  amendment. The site has no Cloudflare-specific code, so moving to Workers Static Assets later
  is one config file.
- **Node version**: the Pages build image defaults to an older Node 22, below Vite 8's 22.12
  minimum, so the repo pins Node in `.node-version` (24.10.0, the version used to build and test).

## 12. Styling

- **Decision**: Plain CSS per component with name-prefixed classes, and token-only values in
  `src/styles/tokens.css`. The grid-paper background is a CSS `background-image` built from two
  `linear-gradient`s using tokens, with no image asset. Font is system-ui.
- **Rationale**: These are constitution and `frontend-component-style` requirements.
