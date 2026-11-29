import type { Operator } from '@/content/types'

const noiseCHOP: Operator<'noiseCHOP'> = {
  tdType: 'noiseCHOP',
  family: 'chop',
  label: 'Noise CHOP',
  docsUrl: 'https://docs.derivative.ca/Noise_CHOP',
  oneLiner: 'Makes smooth random channels that change over time.',
  whenToUse: 'Use it to wobble a few values naturally, like camera shake or slow drift, without any images involved.',
  insteadOf: {
    alternative: 'a Noise TOP converted with TOP to CHOP',
    consequence: 'lets one noise image drive both the picture and the motion, at the cost of reading pixels back from the graphics card.',
  },
}

export default noiseCHOP
