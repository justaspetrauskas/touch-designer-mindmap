import type { Operator } from '@/content/types'

const mirrorTOP: Operator<'mirrorTOP'> = {
  tdType: 'mirrorTOP',
  family: 'top',
  label: 'Mirror TOP',
  docsUrl: 'https://docs.derivative.ca/Mirror_TOP',
  oneLiner: 'Mirrors an image across a line, so one half reflects onto the other.',
  whenToUse: 'Use it for symmetry: flip X and Y together for four-way, kaleidoscope-like patterns from any image.',
  insteadOf: {
    alternative: 'a Flip TOP',
    consequence: 'turns the whole image over instead of reflecting one half onto the other.',
  },
  parameters: [
    {
      tdName: 'pivot',
      label: 'Pivot',
      visualEffect: 'Moves the mirror line, changing where the reflection starts.',
      oneLiner: 'The point the mirror is placed at.',
      whenToUse: 'Leave it at the centre for even symmetry. Move it for lopsided reflections.',
      insteadOf: {
        alternative: 'a Transform TOP before the mirror',
        consequence: 'moves the image instead, which shifts what gets reflected.',
      },
    },
    {
      tdName: 'rotate',
      label: 'Rotate',
      visualEffect: 'Turns the mirror line, so the reflection runs at an angle.',
      oneLiner: 'Rotates the mirror around the pivot.',
      whenToUse: 'Animate it slowly for a turning kaleidoscope.',
      insteadOf: {
        alternative: 'rotating the image before the mirror',
        consequence: 'spins the content while the symmetry stays fixed.',
      },
    },
    {
      tdName: 'extend',
      label: 'Extend',
      visualEffect: 'Decides what fills areas the reflection can\'t reach.',
      oneLiner: 'What happens at the image\'s edges.',
      whenToUse: 'Use Mirror or Repeat if edges look empty after rotating the mirror.',
      insteadOf: {
        alternative: 'the default',
        consequence: 'holds the edge pixels, which can leave stretched streaks.',
      },
    },
    {
      tdName: 'flipx',
      label: 'Flip X',
      visualEffect: 'Reflects the image left to right.',
      oneLiner: 'Mirrors across the vertical line.',
      whenToUse: 'Combine with Flip Y for four-way symmetry, like the kaleidoscope project.',
      insteadOf: {
        alternative: 'Flip X alone',
        consequence: 'gives two-way, left-right symmetry.',
      },
    },
    {
      tdName: 'flipy',
      label: 'Flip Y',
      visualEffect: 'Reflects the image top to bottom.',
      oneLiner: 'Mirrors across the horizontal line.',
      whenToUse: 'Combine with Flip X for four-way symmetry.',
      insteadOf: {
        alternative: 'Flip Y alone',
        consequence: 'gives two-way, top-bottom symmetry.',
      },
    },
  ],
}

export default mirrorTOP
