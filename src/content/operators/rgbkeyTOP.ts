import type { Operator } from '@/content/types'

const rgbkeyTOP: Operator<'rgbkeyTOP'> = {
  tdType: 'rgbkeyTOP',
  family: 'top',
  label: 'RGB Key TOP',
  docsUrl: 'https://docs.derivative.ca/RGB_Key_TOP',
  oneLiner: 'Builds transparency from colour: pixels whose red, green and blue all fall inside the ranges you set are kept, and the rest become transparent. Invert New Alpha flips that.',
  whenToUse: 'Use it to remove a plain background colour. To remove black, set each range to near-black (max around 0.02) and turn on Invert New Alpha.',
  insteadOf: {
    alternative: 'a Chroma Key TOP',
    consequence: 'keys by hue and saturation, which suits green screens. RGB Key works on red, green and blue ranges directly, which suits pure black or white backgrounds.',
  },
}

export default rgbkeyTOP
