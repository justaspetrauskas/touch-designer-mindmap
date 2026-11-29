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
}

export default rampTOP
