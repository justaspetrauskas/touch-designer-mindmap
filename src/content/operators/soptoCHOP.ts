import type { Operator } from '@/content/types'

const soptoCHOP: Operator<'soptoCHOP'> = {
  tdType: 'soptoCHOP',
  family: 'chop',
  label: 'SOP to CHOP',
  docsUrl: 'https://docs.derivative.ca/SOP_to_CHOP',
  oneLiner: 'Turns the positions of geometry points into channels (tx, ty, tz).',
  whenToUse: 'Use it to change a shape\'s points with CHOP tools, then turn the result back into geometry with CHOP to SOP.',
  insteadOf: { none: 'It is the bridge from geometry to channels; there is no more direct route.' },
  parameters: [
    {
      tdName: 'sop',
      label: 'SOP',
      visualEffect: 'Chooses which geometry\'s points become channels.',
      oneLiner: 'The SOP whose points are read.',
      whenToUse: 'Point it at your geometry, like line1 in the line build.',
      insteadOf: {
        alternative: 'wiring the SOP in',
        consequence: 'does the same, but a reference also works across components.',
      },
    },
    {
      tdName: 'position',
      label: 'Position XYZ',
      visualEffect: 'Outputs each point\'s position as tx, ty and tz channels.',
      oneLiner: 'Whether to read point positions.',
      whenToUse: 'Leave it on to reshape geometry with CHOPs, as the line build does.',
      insteadOf: { none: 'Positions are the main reason to use this operator.' },
    },
    {
      tdName: 'colorrgb',
      label: 'Color RGB',
      visualEffect: 'Outputs each point\'s colour as cr, cg and cb channels.',
      oneLiner: 'Whether to read point colours.',
      whenToUse: 'Turn it on to animate or analyse point colours with CHOPs.',
      insteadOf: {
        alternative: 'leaving it off',
        consequence: 'skips colours, which keeps the output small when you only need positions.',
      },
    },
    {
      tdName: 'normal',
      label: 'Normal',
      visualEffect: 'Outputs each point\'s facing direction as nx, ny and nz channels.',
      oneLiner: 'Whether to read point normals.',
      whenToUse: 'Turn it on to push points outward along their normals with CHOP maths.',
      insteadOf: {
        alternative: 'leaving it off',
        consequence: 'skips normals, so only positions can be changed.',
      },
    },
    {
      tdName: 'custom',
      label: 'Custom',
      visualEffect: 'Outputs any other attribute stored on the points.',
      oneLiner: 'Whether to read other point attributes, chosen by name.',
      whenToUse: 'Turn it on when the geometry carries extra data, like a per-point size or age.',
      insteadOf: {
        alternative: 'the standard toggles',
        consequence: 'cover position, colour, normal and UVs, which is usually enough.',
      },
    },
  ],
}

export default soptoCHOP
