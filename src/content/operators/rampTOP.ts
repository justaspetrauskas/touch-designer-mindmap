import type { Operator } from '@/content/types'

const rampTOP: Operator<'rampTOP'> = {
  tdType: 'rampTOP',
  family: 'top',
  label: 'Ramp TOP',
  docsUrl: 'https://docs.derivative.ca/Ramp_TOP',
  oneLiner: 'Draws a gradient between colours you choose.',
  whenToUse: 'Use it for backgrounds and masks. In the line build, a black-white-black ramp keeps the two ends of the line pinned in place.',
  insteadOf: {
    alternative: 'a Constant TOP',
    consequence: 'gives one flat colour, so it can\'t fade an effect in from the edges.',
  },
  parameters: [
    {
      tdName: 'dat',
      label: 'DAT',
      visualEffect: 'Changes the ramp\'s colours and where they sit, by editing the table of colour keys.',
      oneLiner: 'The table (a DAT) that lists the ramp\'s colour keys and their positions.',
      whenToUse: 'Edit the keys in the Ramp editor, or in the table directly, for example black at 0, white at 0.5 and black at 1 for the line build\'s mask.',
      insteadOf: {
        alternative: 'a Constant TOP',
        consequence: 'gives one flat colour with no keys at all.',
      },
    },
    {
      tdName: 'type',
      label: 'Type',
      visualEffect: 'Changes the gradient\'s direction: left to right, bottom to top, outwards from the centre, or around a circle.',
      oneLiner: 'The shape of the gradient.',
      whenToUse: 'Use Horizontal for masks along a line, Radial for vignettes and spotlights.',
      insteadOf: {
        alternative: 'rotating a horizontal ramp with a Transform TOP',
        consequence: 'works for angled gradients, but leaves gaps at the corners that the right Type avoids.',
      },
    },
    {
      tdName: 'phase',
      label: 'Phase',
      visualEffect: 'Slides the whole gradient along its direction.',
      oneLiner: 'Offsets where the ramp starts.',
      whenToUse: 'Animate it to make bands of colour scroll across the image.',
      insteadOf: {
        alternative: 'editing the key positions',
        consequence: 'moves the colours too, but you\'d have to change every key instead of one value.',
      },
    },
    {
      tdName: 'period',
      label: 'Period',
      visualEffect: 'Stretches or squeezes the gradient. Smaller values repeat it more often when it extends past the edge.',
      oneLiner: 'The length of one pass of the ramp.',
      whenToUse: 'Use it with Extend set to Repeat to make stripes.',
      insteadOf: {
        alternative: 'editing the key positions',
        consequence: 'can squeeze the gradient too, but can\'t make it repeat.',
      },
    },
    {
      tdName: 'resolution',
      label: 'Resolution',
      visualEffect: 'Sets the image size in pixels. For a mask over 1,000 values, 1000 × 1 gives one pixel per value.',
      oneLiner: 'The width and height of the ramp image, used when Output Resolution is Custom Resolution.',
      whenToUse: 'Match it to the image the ramp will be combined with, as the line build does at 1000 × 1.',
      insteadOf: {
        alternative: 'a mismatched size',
        consequence: 'makes the Composite TOP stretch one image to fit the other.',
      },
    },
  ],
}

export default rampTOP
