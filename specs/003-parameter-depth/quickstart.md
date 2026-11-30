# Quickstart: Parameter Depth for Every Operator

How to check the feature works. There are no automated tests (constitution). The gates are
type-check and build, and the new load-time checks run inside both.

## Gates

```bash
npm run typecheck
npm run build
```

- `typecheck` fails on a parameter name that isn't in the TouchDesigner export.
- `build` runs the content checks in Node first, and fails on a member used instead of its
  group, parameters out of TouchDesigner's order, an operator with no parameters, or any
  lesson or goal setting with no parameter node to link to.

## Manual checks

| # | Do | Expect |
|---|----|--------|
| 1 | Open `/` | Same start view as before this feature (SC-005) |
| 2 | Step through all three Noise builds and open the fabric goal | Every setting is a link. Each one lands on a parameter with a full explanation (SC-001) |
| 3 | Follow the `rx` setting on the displacement build's `geo1` | Lands on the Geometry COMP's single Rotate node |
| 4 | Expand each family, then every operator in it | Each shows 4–8 parameters or its recorded exception. No overlapping labels (SC-002, SC-006) |
| 5 | Open five parameters from different families | Every field is filled. "No effect when…" is stated where it applies |
| 6 | Compare five operators' parameter order with TouchDesigner's parameter dialog | Same order (FR-009) |
| 7 | `npm run build` | JS bundle ≤ 200 KB gzipped (research §7) |
| 8 | Run axe on an operator with its parameters expanded | No violations |
