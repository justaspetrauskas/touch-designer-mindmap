import type { Operator } from '@/content/types'

const rgbkeyTOP: Operator<'rgbkeyTOP'> = {
  tdType: 'rgbkeyTOP',
  family: 'top',
  label: 'RGB Key TOP',
  docsUrl: 'https://docs.derivative.ca/RGB_Key_TOP',
  oneLiner: 'Makes pixels inside a colour range transparent.',
  whenToUse: 'Use it to remove a plain background colour, for example to turn a render\'s black background into transparency.',
  insteadOf: {
    alternative: 'a Chroma Key TOP',
    consequence: 'keys by hue and saturation, which suits green screens. RGB Key works on red, green and blue ranges directly, which suits pure black or white backgrounds.',
  },
}

export default rgbkeyTOP
