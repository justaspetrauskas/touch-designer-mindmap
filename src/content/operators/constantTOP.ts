import type { Operator } from '@/content/types'

const constantTOP: Operator<'constantTOP'> = {
  tdType: 'constantTOP',
  family: 'top',
  label: 'Constant TOP',
  docsUrl: 'https://docs.derivative.ca/Constant_TOP',
  oneLiner: 'Fills an image with one flat colour.',
  whenToUse: 'Use it for a solid background, a colour to tint with in a Composite, or a black frame behind a picture.',
  insteadOf: {
    alternative: 'a Ramp TOP',
    consequence: 'gives a gradient instead of a flat colour. Use it when the colour has to change across the image.',
  },
  parameters: [
    {
      tdName: 'color',
      label: 'Color',
      visualEffect: 'Fills the whole image with the chosen red, green and blue.',
      oneLiner: 'The colour the Constant TOP outputs, as red, green and blue values.',
      whenToUse: 'Use it for backgrounds, tints to multiply with, or the black frame in the 2D texture build.',
      insteadOf: {
        alternative: 'a Ramp TOP',
        consequence: 'gives a gradient between colours instead of one flat colour.',
      },
    },
    {
      tdName: 'alpha',
      label: 'Alpha',
      visualEffect: 'Lower values make the colour see-through when it is laid over something else.',
      oneLiner: 'How opaque the colour is, from 0 (invisible) to 1 (solid).',
      whenToUse: 'Use it when the Constant TOP sits on top in a Composite TOP and should only partly cover what is below.',
      insteadOf: {
        alternative: 'the Composite TOP\'s Over operation with a solid colour',
        consequence: 'covers the image below completely.',
      },
    },
    {
      tdName: 'outputresolution',
      label: 'Output Resolution',
      visualEffect: 'No visible change in the colour itself, but a mismatched size can make later operators stretch or crop.',
      oneLiner: 'Chooses where the image size comes from: the input, a preset, or a custom size.',
      whenToUse: 'Set it to Custom Resolution when the Constant TOP has no input and you need it to match another image exactly.',
      insteadOf: {
        alternative: 'leaving the default size',
        consequence: 'can leave a small default-sized image that other operators then scale up or down.',
      },
    },
    {
      tdName: 'resolution',
      label: 'Resolution',
      visualEffect: 'Changes the size of the image in pixels, not its colour.',
      oneLiner: 'The width and height in pixels, used when Output Resolution is set to Custom Resolution.',
      whenToUse: 'Match it to the image you will combine it with. It has no effect unless Output Resolution is Custom Resolution.',
      insteadOf: {
        alternative: 'a different size from the image it is combined with',
        consequence: 'makes the Composite TOP fit or stretch one image to the other, which can blur edges.',
      },
    },
  ],
}

export default constantTOP
