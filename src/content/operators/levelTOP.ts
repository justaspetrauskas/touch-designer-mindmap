import type { Operator } from '@/content/types'

const levelTOP: Operator<'levelTOP'> = {
  tdType: 'levelTOP',
  family: 'top',
  label: 'Level TOP',
  docsUrl: 'https://docs.derivative.ca/Level_TOP',
  oneLiner: 'Adjusts the brightness, contrast, gamma and black and white points of an image.',
  whenToUse: 'Use it to shape an image before you use it: boost contrast, remap the darkest and brightest values, or cut smooth values into steps for a topographic look.',
  insteadOf: {
    alternative: 'an HSV Adjust TOP',
    consequence: 'changes hue and saturation instead. It can\'t remap black and white points or cut values into steps.',
  },
}

export default levelTOP
