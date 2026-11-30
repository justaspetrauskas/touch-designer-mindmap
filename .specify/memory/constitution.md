<!--
Sync Impact Report
- Version change: 1.2.0 → 1.3.0 (MINOR: principle II relaxed)
- Modified principles: II. One Lesson Shape. The build ladder may have 1–4 builds (was 2–4),
  so a topic lesson can ship with one checked build and grow later (feature 004, scope agreed
  with the user on 2026-11-30)
- Added or removed sections: none
- Deferred TODOs: none
- History: 1.0.0 (2026-11-29) initial ratification; 1.1.0 Context7 + Lucide; 1.2.0 minimal
  components, constants, no tests
-->

# TouchDesigner Mind Map Constitution

## Core Principles

### I. Goal-First Learning

The app exists so a beginner can go from an idea ("audio-reactive fabric with wrinkles") to a
working TouchDesigner network without clicking around at random.

- Every operator, parameter and concept node MUST state, in plain language: what it is, when
  to use it, and what happens if you use the obvious alternative instead.
- Goals ("I want to…") MUST link to the lesson builds and map nodes they depend on, rather
  than duplicating their content.
- Depth is progressive: one-liner first, detail on demand. No node may open with a wall of text.

### II. One Lesson Shape

Every topic lesson MUST follow the same five parts, modelled on the Noise lesson:

1. **Concept**: 2–3 sentences on what it is and why you would reach for it.
2. **Anatomy**: the operator's parameters as a mind map branch, one line each.
3. **Build ladder**: 1–4 builds. With more than one, each reuses the previous output in a new way or a new
   operator family (e.g. 2D texture → 3D displacement → CHOP data/animation). Each step names
   the operator, why it is there, and the parameter values that matter.
4. **Swaps**: "instead of X → consequence" cards.
5. **Further**: links to goals and related lessons.

A lesson missing any part is not done.

### III. Verified Against Real TouchDesigner

- The target is TouchDesigner 2025+ (POPs available). POPs are taught as the modern GPU
  geometry path; SOPs as the simple CPU path.
- Operator names, parameter names and parameter lists MUST match TouchDesigner. They are
  exported from a running TouchDesigner instance (via the TouchDesigner MCP) where possible,
  not typed from memory.
- Anything that approximates TouchDesigner (e.g. a browser WebGL noise preview) MUST be
  labelled as an approximation in the UI.
- All explanations are written in this project's own words. Third-party tutorials may inform
  structure, never supply copied text, diagrams or project files.

### IV. Content Is Data

- Lessons, map nodes and goals live as typed TypeScript data files, one file per lesson or
  goal. Adding a topic means adding a file, not changing components.
- The type definitions enforce Principle II: a lesson that omits a part MUST fail type-checking.
- No CMS, no runtime content fetching, no backend.

### V. Show, Don't Tell

Interactivity exists to make cause and effect visible, not for decoration.

- Priority order: parameter playground (move a slider, see the effect) → step-through build
  network coloured by operator family → navigable mind map → detail panel → live swaps.
- The public site MUST be usable by keyboard (map navigation and focus included), meet WCAG AA
  contrast, respect `prefers-reduced-motion`, and work on mobile (desktop-first layout).

### VI. Free, Static, Small

- The app is a static site on a free host. Any recurring cost MUST be flagged for approval
  before it is introduced.
- Every runtime dependency MUST justify itself against writing the few lines it replaces
  (e.g. `d3-hierarchy` for tree layout is justified; a full graph-editor library is not,
  until shown otherwise).
- No feature ships "for later": out-of-scope ideas go to the spec backlog.

### VII. Minimal Components, Separate Constants

- Components are minimal: one responsibility each, rendering only. State logic lives in hooks
  (`src/hooks/`), calculations such as map layout or noise maths live in pure functions
  (`src/lib/`). A component past ~150 lines or with two distinct sections MUST be split into
  colocated sub-components.
- Props are the minimum the component needs; no pass-through prop bags or unused options.
- Constants live in their own files under `src/constants/` (e.g. `families.ts`, `map.ts`,
  `playground.ts`), never inline in components: no magic numbers or strings in JSX or hooks.
- Visual values (colours, spacing, sizes, durations) are CSS tokens in `src/styles/tokens.css`,
  not TS constants. A value needed in both CSS and TS is defined once in `tokens.css` and
  mirrored in a constants file kept in sync.
- Lesson and goal content (`src/content/`) is separate from both constants and components.

## Product Constraints

- **Audience**: public beginners to TouchDesigner. Writing assumes no prior TD knowledge and
  defines jargon on first use.
- **Stack**: TypeScript, Vite + React, SVG for the map and network views, raw WebGL for the
  parameter playground (three.js only if a 3D preview is approved in a spec).
- **Component style**: follows the `frontend-component-style` convention: one folder per
  component with a matching plain CSS file, component-name-prefixed classes, `shared/` for
  primitives or anything used twice, token-only styling, `@/` import aliases, no barrel files,
  and no code comments (explanations go in gitignored `*.notes.md` files).
- **Icons**: Lucide (`lucide-react`) only, imported per icon. No other icon library or
  hand-drawn icon SVGs unless Lucide has no fitting glyph. Icon-only controls MUST carry their
  accessible name on the button (visually hidden text preferred over `aria-label`), never on
  the icon itself.
- **Hosting**: Cloudflare Pages free tier (GitHub Pages as fallback); free-tier limits verified
  at plan time.
- **Pilot scope**: the Noise lesson complete, the top-level family map with later topics shown as
  "coming soon", and the audio-reactive fabric goal. Next topics in order: audio reactivity,
  feedback loops, instancing, 3D scene basics.

## Development Workflow

- Work follows Spec Kit: constitution → `/speckit-specify` → `/speckit-clarify` (when ambiguous)
  → `/speckit-plan` → `/speckit-tasks` → `/speckit-implement`.
- **Library practices come from Context7**: before planning or writing code that uses React or
  any other library (Vite, d3-hierarchy, Lucide, …), look up current docs and
  recommended practices through the Context7 MCP rather than relying on memory. Plans record
  which Context7 library IDs were checked.
- Specs, plans and tasks live in this repository under `specs/`. This project is an explicit
  exception to the "planning docs live in the vault" rule; the vault holds a pointer note only.
- Quality gates before merge: type-check passes (which enforces lesson shape), production build
  passes, and the accessibility checklist is reviewed for any new UI.
- No automated tests for now: specs and tasks MUST NOT generate test tasks. Adding a test suite
  later is a constitution amendment.

## Governance

- This constitution overrides conflicting conventions in specs, plans and tasks. A plan that
  violates a principle MUST say so in its complexity/justification section and get approval.
- Amendments are made by editing this file with an updated Sync Impact Report and version.
- Versioning: MAJOR for removing or redefining a principle, MINOR for adding a principle or
  section, PATCH for wording fixes.
- `/speckit-analyze` is run before `/speckit-implement` on each feature to check compliance.

**Version**: 1.3.0 | **Ratified**: 2026-11-29 | **Last Amended**: 2026-12-01
