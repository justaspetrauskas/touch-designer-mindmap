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
  parameters: [
    {
      tdName: 't',
      label: 'Translate',
      visualEffect: 'Moves the image within its frame. The uncovered area shows the Background Color, or repeats the image, depending on Extend.',
      oneLiner: 'Shifts the image in X and Y.',
      whenToUse: 'Use it to offset a layer or to scroll an image by animating it.',
      insteadOf: {
        alternative: 'the Translate on a Noise TOP',
        consequence: 'moves through the noise pattern itself, so the pattern changes instead of the picture sliding.',
      },
    },
    {
      tdName: 'rotate',
      label: 'Rotate',
      visualEffect: 'Turns the image around the pivot point, in degrees.',
      oneLiner: 'Rotates the image.',
      whenToUse: 'Use it to tilt or spin an image. Set Pivot first if it should not turn around the centre.',
      insteadOf: {
        alternative: 'rotating in a 3D scene',
        consequence: 'adds perspective and lighting, which is much heavier than a 2D turn.',
      },
    },
    {
      tdName: 's',
      label: 'Scale',
      visualEffect: 'Grows or shrinks the image. Below 1, the Background Color shows around it.',
      oneLiner: 'Scales the image in X and Y.',
      whenToUse: 'Use it to shrink a picture so a border shows around it, as the 2D texture build does with 0.95.',
      insteadOf: {
        alternative: 'changing the resolution',
        consequence: 'changes how many pixels the image has, not how big it appears in the frame.',
      },
    },
    {
      tdName: 'p',
      label: 'Pivot',
      visualEffect: 'Changes the point the image scales towards and rotates around.',
      oneLiner: 'The centre point for Scale and Rotate.',
      whenToUse: 'Use it to zoom into a corner or rotate around an edge instead of the middle.',
      insteadOf: { none: 'Leave it at the centre unless the image should turn or scale around another point.' },
    },
    {
      tdName: 'bgcolor',
      label: 'Background Color',
      visualEffect: 'The colour that fills the space the image no longer covers after moving or shrinking it.',
      oneLiner: 'The colour shown behind the image where it doesn\'t reach.',
      whenToUse: 'Use it to make the gap around a shrunken image black, transparent or any colour you like.',
      insteadOf: {
        alternative: 'a Composite TOP over a Constant TOP',
        consequence: 'gives the same result with more control, and is what the 2D texture build uses for its frame.',
      },
    },
    {
      tdName: 'extend',
      label: 'Extend',
      visualEffect: 'Decides what fills the edges: nothing, the stretched edge pixels, a repeat of the image, or a mirror of it.',
      oneLiner: 'What happens beyond the image\'s edges after moving or scaling it.',
      whenToUse: 'Use Repeat or Mirror to tile a texture, for example to scroll an endless pattern.',
      insteadOf: {
        alternative: 'the default',
        consequence: 'leaves empty space at the edges, filled by the Background Color.',
      },
    },
  ],
}

export default transformTOP
