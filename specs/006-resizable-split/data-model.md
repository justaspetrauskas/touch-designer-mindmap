# Data Model: Resizable Split and Richer Operator Panel

No content types change. Three derived or stored values are added.

## Panel width preference (stored)

| Field | Type | Rule |
|-------|------|------|
| width | `number \| null` | `null` = default (token width, wider for lessons). Stored as an integer string under one `localStorage` key. Values that don't parse, or fall below the panel minimum, load as `null`. |

Transitions: drag end or key press → set and save; double-click → `null` and remove the key.

## Operator usage (derived)

```ts
type OperatorUsage = {
  goals: Goal[]
  builds: { lesson: Lesson; build: Build }[]
}
```

- A goal is listed if any path step's operator (for parameter steps, the parameter's operator)
  is this operator. Each goal is listed once.
- A build is listed if any of its steps has `operator` equal to this operator. Each build is
  listed once.

## Operator neighbours (derived)

```ts
type OperatorNeighbours = {
  inputs: OperatorNodeId[]
  outputs: OperatorNodeId[]
}
```

- From goals: each step's `inputs` and `references` are edges into that step's operator.
- From builds: each step's `inputs` (step ids) are mapped to those steps' operators.
- Each neighbour is listed once, in first-seen order; self-edges are dropped.
- An operator with no inputs and no outputs gets no network.
