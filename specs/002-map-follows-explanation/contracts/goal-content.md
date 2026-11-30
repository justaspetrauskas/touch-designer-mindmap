# Contract: Goal Content Wiring

Goal files in `src/content/goals/` are the content authors' interface. Shape in
[data-model.md](../data-model.md#goalstep-changed).

## Rules

1. Path order is the reading order of the explanation. The network keeps it: boxes appear in
   the order their operator first appears in the path.
2. `inputs` are real TouchDesigner wires and only go between operators of the same family or a
   converter (as in the network editor).
3. `references` are links made inside a parameter: a CHOP export or expression into a
   parameter, or a TOP picked in a material's map parameter. They draw as dashed lines.
4. A parameter step never has `inputs`. Its box is its operator's box; if that operator isn't a
   step, the network adds a box for it.
5. Every id in `inputs`/`references` belongs to the same goal (as a step, or as the operator of
   a parameter step). Load-time checks fail otherwise.
6. Wiring is checked against a real TouchDesigner network (via the MCP) before it ships
   (Principle III).

## Example (audio-reactive fabric, abridged)

```ts
{ node: 'op:audiospectrumCHOP', why: '…', inputs: ['op:audiofileinCHOP'] },
{ node: 'op:mathCHOP', why: '…', inputs: ['op:lagCHOP'] },
{ node: 'par:noiseTOP.amp', why: '…', references: ['op:mathCHOP'] },
{ node: 'op:pbrMAT', why: '…', references: ['op:noiseTOP'] },
```
