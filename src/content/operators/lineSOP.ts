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
}

export default lineSOP
