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
  parameters: [
    {
      tdName: 'align',
      label: 'Align',
      visualEffect: 'Decides how inputs with different lengths or start times are lined up before merging.',
      oneLiner: 'How inputs with different time ranges are matched up.',
      whenToUse: 'Leave the default when inputs have the same length, like the line build\'s tx/tz and ty. Change it when merging streams of different lengths.',
      insteadOf: {
        alternative: 'resampling the inputs to the same length first',
        consequence: 'avoids surprises entirely, which is why the line build resamples to 1,000 before merging.',
      },
    },
    {
      tdName: 'duplicate',
      label: 'Duplicate Names',
      visualEffect: 'Decides what happens when two inputs have a channel with the same name: keep the first, the last, or rename.',
      oneLiner: 'How clashing channel names are handled.',
      whenToUse: 'Check it whenever two inputs might both have, say, a ty channel.',
      insteadOf: {
        alternative: 'renaming channels beforehand',
        consequence: 'avoids the clash, which is clearer than relying on this setting.',
      },
    },
  ],
}

export default mergeCHOP
