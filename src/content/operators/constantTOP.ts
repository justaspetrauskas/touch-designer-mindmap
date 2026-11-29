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
}

export default constantTOP
