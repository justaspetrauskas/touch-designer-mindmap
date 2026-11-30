import type { Operator } from '@/content/types'

const lineSOP: Operator<'lineSOP'> = {
  tdType: 'lineSOP',
  family: 'sop',
  label: 'Line SOP',
  docsUrl: 'https://docs.derivative.ca/Line_SOP',
  oneLiner: 'Creates a straight line with as many points as you ask for.',
  whenToUse: 'Use it as the base for animated lines, waveforms and strokes.',
  insteadOf: {
    alternative: 'keeping the default of 2 points',
    consequence: 'gives a line with only two ends, so there is nothing in between for noise to move.',
  },
  parameters: [
    {
      tdName: 'pa',
      label: 'Point A',
      visualEffect: 'Moves where the line starts.',
      oneLiner: 'The X, Y and Z position of the line\'s first point.',
      whenToUse: 'Set the two ends to span the space you need. The line build uses -2 to 2 along X.',
      insteadOf: {
        alternative: 'scaling the Geometry COMP',
        consequence: 'stretches the line visually, but its point positions (which the build reads) stay the same.',
      },
    },
    {
      tdName: 'pb',
      label: 'Point B',
      visualEffect: 'Moves where the line ends.',
      oneLiner: 'The X, Y and Z position of the line\'s last point.',
      whenToUse: 'Set it with Point A. Points in between are spaced evenly.',
      insteadOf: {
        alternative: 'scaling the Geometry COMP',
        consequence: 'stretches the line visually, but its point positions stay the same.',
      },
    },
    {
      tdName: 'points',
      label: 'Number of Points',
      visualEffect: 'More points make a smoother line when it\'s bent.',
      oneLiner: 'How many points the line is made of (at least 2).',
      whenToUse: 'Match it to the number of samples you\'ll use to move it, like 1,000 in the line build.',
      insteadOf: {
        alternative: 'keeping the default 2 points',
        consequence: 'leaves nothing between the ends for noise to bend.',
      },
    },
  ],
}

export default lineSOP
