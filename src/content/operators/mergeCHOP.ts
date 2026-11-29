import type { Operator } from '@/content/types'

const mergeCHOP: Operator<'mergeCHOP'> = {
  tdType: 'mergeCHOP',
  family: 'chop',
  label: 'Merge CHOP',
  docsUrl: 'https://docs.derivative.ca/Merge_CHOP',
  oneLiner: 'Combines the channels of several CHOPs into one.',
  whenToUse: 'Use it to bring tx, ty and tz from separate chains together so they can become point positions.',
  insteadOf: {
    alternative: 'referencing each channel separately',
    consequence: 'works for parameters, but operators like CHOP to SOP need all the position channels in one CHOP.',
  },
}

export default mergeCHOP
