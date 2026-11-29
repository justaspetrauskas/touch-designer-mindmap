import type { Operator } from '@/content/types'

const selectCHOP: Operator<'selectCHOP'> = {
  tdType: 'selectCHOP',
  family: 'chop',
  label: 'Select CHOP',
  docsUrl: 'https://docs.derivative.ca/Select_CHOP',
  oneLiner: 'Picks some channels out of another CHOP.',
  whenToUse: 'Use it to keep only what you need, like the red channel from a TOP to CHOP, or tx and tz from a line.',
  insteadOf: {
    alternative: 'a Delete CHOP',
    consequence: 'removes the channels you name instead of keeping them. Use whichever list is shorter.',
  },
}

export default selectCHOP
