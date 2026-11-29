import type { Operator } from '@/content/types'

const resampleCHOP: Operator<'resampleCHOP'> = {
  tdType: 'resampleCHOP',
  family: 'chop',
  label: 'Resample CHOP',
  docsUrl: 'https://docs.derivative.ca/Resample_CHOP',
  oneLiner: 'Changes how many samples a channel has, stretching or squeezing it to fit.',
  whenToUse: 'Use it to make two sets of data line up one to one, such as 1,000 noise values for a line with 1,000 points.',
  insteadOf: {
    alternative: 'skipping it',
    consequence: 'leaves the sample counts mismatched, so the data and the line\'s points no longer line up and the shape breaks.',
  },
}

export default resampleCHOP
