import type { Operator } from '@/content/types'

const choptoSOP: Operator<'choptoSOP'> = {
  tdType: 'choptoSOP',
  family: 'sop',
  label: 'CHOP to SOP',
  docsUrl: 'https://docs.derivative.ca/CHOP_to_SOP',
  oneLiner: 'Turns channels (tx, ty, tz) back into geometry points.',
  whenToUse: 'Use it after shaping positions with CHOPs, to get a visible line or surface again.',
  insteadOf: { none: 'It is the bridge from channels back to geometry; there is no more direct route.' },
  parameters: [
    {
      tdName: 'chop',
      label: 'CHOP',
      visualEffect: 'Chooses which channels become point positions.',
      oneLiner: 'The CHOP whose channels move the points.',
      whenToUse: 'Point it at merged positions, like merge1 in the line build.',
      insteadOf: {
        alternative: 'wiring the CHOP in',
        consequence: 'isn\'t how this operator takes data: its wired input is the geometry template, and the CHOP is set here.',
      },
    },
    {
      tdName: 'chanscope',
      label: 'Channel Scope',
      visualEffect: 'Decides which channels are used.',
      oneLiner: 'The channel names to read, like tx ty tz.',
      whenToUse: 'Leave the default to use position channels. Change it when your channels have other names.',
      insteadOf: {
        alternative: 'renaming channels upstream',
        consequence: 'keeps the defaults working, which is what the line build does with its ty channel.',
      },
    },
    {
      tdName: 'attscope',
      label: 'Attribute Scope',
      visualEffect: 'Decides which point attributes the channels are written into.',
      oneLiner: 'The point attributes to set, like P for position.',
      whenToUse: 'Leave P to move points. Use other attributes to colour or resize points from data.',
      insteadOf: { none: 'Leave it on position unless you\'re writing other attributes.' },
    },
    {
      tdName: 'mapping',
      label: 'Mapping',
      visualEffect: 'Decides how samples line up with points when their counts differ.',
      oneLiner: 'How CHOP samples are matched to points.',
      whenToUse: 'Matters when the sample count and point count differ. The line build avoids that by resampling to exactly 1,000.',
      insteadOf: {
        alternative: 'matching counts with a Resample CHOP',
        consequence: 'avoids the question entirely, which is the clearer approach.',
      },
    },
    {
      tdName: 'compnml',
      label: 'Compute Normals',
      visualEffect: 'Gives the reshaped geometry correct facing directions, so lighting looks right.',
      oneLiner: 'Recalculates normals after the points move.',
      whenToUse: 'Turn it on when the result is a lit surface. Lines don\'t need it.',
      insteadOf: {
        alternative: 'an Attribute Create SOP afterwards',
        consequence: 'does the same and can add tangents too.',
      },
    },
  ],
}

export default choptoSOP
