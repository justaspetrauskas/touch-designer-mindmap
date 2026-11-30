import type { Operator } from '@/content/types'

const analyzeCHOP: Operator<'analyzeCHOP'> = {
  tdType: 'analyzeCHOP',
  family: 'chop',
  label: 'Analyze CHOP',
  docsUrl: 'https://docs.derivative.ca/Analyze_CHOP',
  oneLiner: 'Reduces each channel to a single number, such as its maximum, minimum, average or RMS power (a steady measure of how loud a signal is).',
  whenToUse: 'Use it to find the range of your data for normalising, or to measure how loud audio is.',
  insteadOf: {
    alternative: 'reading the values by eye and typing them in',
    consequence: 'breaks as soon as the source changes. Analyze recalculates every frame.',
  },
}

export default analyzeCHOP
