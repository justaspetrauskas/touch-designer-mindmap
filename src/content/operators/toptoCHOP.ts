import type { Operator } from '@/content/types'

const toptoCHOP: Operator<'toptoCHOP'> = {
  tdType: 'toptoCHOP',
  family: 'chop',
  label: 'TOP to CHOP',
  docsUrl: 'https://docs.derivative.ca/TOP_to_CHOP',
  oneLiner: 'Reads pixel values from an image and turns them into channels (numbers).',
  whenToUse: 'Use it when an image, such as a noise texture, should drive animation, geometry or parameters.',
  insteadOf: {
    alternative: 'a Noise CHOP',
    consequence: 'makes noise as channels directly, which is simpler, but the values won\'t match the noise image you are already looking at.',
  },
  deeper: 'Reading pixels back from the graphics card takes time. Keep the image small, or pick only the rows you need, when you only want a few values.',
}

export default toptoCHOP
