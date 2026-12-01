# Quickstart: Resizable Split and Richer Operator Panel

## Gates

```bash
npm run typecheck && npm run build
```

Both must pass; the build also runs the content checks.

## Manual checks (dev server, `npm run dev`)

1. **Drag** (1440×900): open `?node=op:levelTOP`, drag the border left to about half the screen
   and back. The map fills the rest; nothing scrolls sideways.
2. **Limits**: drag far left and far right. The panel stops at 400px and the map keeps at least
   320px.
3. **Keyboard**: Tab to the border; Left/Right resize in steps, Home/End jump to min/max; a screen
   reader announces "Resize details panel" and the value.
4. **Remember and reset**: resize, reload, and check the width is kept. Double-click the border:
   the default returns, and reloading keeps the default.
5. **Window shrink**: with a wide panel, narrow the window to 1024px. The map stays usable; widen
   the window again and the chosen width comes back.
6. **Mobile** (375×812): no handle; the panel is the bottom sheet as before.
7. **Used in**: `?node=op:levelTOP` lists the kaleidoscope and webcam trails goals plus any lesson
   builds using it; each opens. An operator in no goal or build shows the empty state.
8. **Connections**: `?node=op:feedbackTOP` shows its inputs and outputs from the goals and the
   feedback lesson; selecting a box opens that operator.
9. **Parameter cards**: on an operator with 6+ parameters, cards show in one column at 400px and
   two or more when widened; each opens its parameter.
10. **Regression**: lessons, goals, playground, "I want to…", shared URLs and Back work as before.
11. **Audit**: axe shows no violations on operator, lesson and goal views at default and widened
    sizes.
12. **Bundle**: gzipped JS stays under 200 KB.
