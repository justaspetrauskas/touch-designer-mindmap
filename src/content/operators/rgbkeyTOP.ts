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
  parameters: [
    {
      tdName: 'redmin',
      label: 'Red Min',
      visualEffect: 'Raising it excludes pixels with little red from the key.',
      oneLiner: 'The lowest red value a pixel can have and still be kept.',
      whenToUse: 'Leave the mins at 0 when keying out black. Raise them to key out a coloured background.',
      insteadOf: {
        alternative: 'a Chroma Key TOP',
        consequence: 'picks colours by hue and saturation, which suits green screens better.',
      },
    },
    {
      tdName: 'redmax',
      label: 'Red Max',
      visualEffect: 'Lowering it excludes pixels with a lot of red from the key.',
      oneLiner: 'The highest red value a pixel can have and still be kept.',
      whenToUse: 'Set all three maxes near 0 (about 0.02) and turn on Invert New Alpha to remove a black background, as in the 3D build.',
      insteadOf: {
        alternative: 'leaving the maxes at 1',
        consequence: 'keeps every pixel, so nothing is removed.',
      },
    },
    {
      tdName: 'greenmin',
      label: 'Green Min',
      visualEffect: 'Raising it excludes pixels with little green.',
      oneLiner: 'The lowest green value a pixel can have and still be kept.',
      whenToUse: 'Works together with the red and blue ranges: a pixel is kept only if all three fall inside their ranges.',
      insteadOf: { none: 'It\'s one of three ranges that work together; there is no single-parameter shortcut.' },
    },
    {
      tdName: 'greenmax',
      label: 'Green Max',
      visualEffect: 'Lowering it excludes pixels with a lot of green.',
      oneLiner: 'The highest green value a pixel can have and still be kept.',
      whenToUse: 'Set it near 0 together with Red Max and Blue Max to isolate black.',
      insteadOf: { none: 'It\'s one of three ranges that work together; there is no single-parameter shortcut.' },
    },
    {
      tdName: 'bluemin',
      label: 'Blue Min',
      visualEffect: 'Raising it excludes pixels with little blue.',
      oneLiner: 'The lowest blue value a pixel can have and still be kept.',
      whenToUse: 'Leave it at 0 for black keys. Raise it to key out a blue background.',
      insteadOf: { none: 'It\'s one of three ranges that work together; there is no single-parameter shortcut.' },
    },
    {
      tdName: 'bluemax',
      label: 'Blue Max',
      visualEffect: 'Lowering it excludes pixels with a lot of blue.',
      oneLiner: 'The highest blue value a pixel can have and still be kept.',
      whenToUse: 'Set it near 0 together with Red Max and Green Max to isolate black.',
      insteadOf: { none: 'It\'s one of three ranges that work together; there is no single-parameter shortcut.' },
    },
    {
      tdName: 'invert',
      label: 'Invert New Alpha',
      visualEffect: 'Flips what is kept and what becomes transparent.',
      oneLiner: 'Turns the key inside out: the pixels inside the ranges become transparent instead.',
      whenToUse: 'Turn it on whenever you want to remove the colour you selected, like a black background, rather than keep it.',
      insteadOf: {
        alternative: 'leaving it off with black ranges',
        consequence: 'keeps only the black and makes everything else transparent, the opposite of what you usually want.',
      },
    },
  ],
}

export default rgbkeyTOP
