import type { Operator } from '@/content/types'

const transformTOP: Operator<'transformTOP'> = {
  tdType: 'transformTOP',
  family: 'top',
  label: 'Transform TOP',
  docsUrl: 'https://docs.derivative.ca/Transform_TOP',
  oneLiner: 'Moves, rotates and scales a finished image inside its frame.',
  whenToUse: 'Use it to shrink a picture so a border shows around it, to offset a layer, or to spin an image.',
  insteadOf: {
    alternative: 'the Translate parameter on the Noise TOP',
    consequence: 'moves through the noise pattern itself, so the pattern changes. Transform TOP only moves the finished picture.',
  },
}

export default transformTOP
