import type { Operator } from '@/content/types'

const choptoTOP: Operator<'choptoTOP'> = {
  tdType: 'choptoTOP',
  family: 'top',
  label: 'CHOP to TOP',
  docsUrl: 'https://docs.derivative.ca/CHOP_to_TOP',
  oneLiner: 'Turns channel data (numbers) into an image, one pixel per sample.',
  whenToUse: 'Use it when you want to process numbers with image tools, such as multiplying them by a gradient with a Composite TOP.',
  insteadOf: {
    alternative: 'keeping the data in CHOPs and using a Math CHOP',
    consequence: 'is fine for simple scaling, but you can\'t use image tools like Ramp and Composite on it.',
  },
}

export default choptoTOP
