import type { Operator } from '@/content/types'

const renameCHOP: Operator<'renameCHOP'> = {
  tdType: 'renameCHOP',
  family: 'chop',
  label: 'Rename CHOP',
  docsUrl: 'https://docs.derivative.ca/Rename_CHOP',
  oneLiner: 'Renames channels.',
  whenToUse: 'Use it to give data the name another operator expects, such as ty so a CHOP to SOP uses it as the Y position.',
  insteadOf: {
    alternative: 'the rename fields on a Select CHOP',
    consequence: 'rename while picking channels. Use a Rename CHOP when you want to keep every channel.',
  },
  parameters: [
    {
      tdName: 'renamefrom',
      label: 'Rename from',
      visualEffect: 'No change to the values, only to which channels get new names.',
      oneLiner: 'The channel name pattern to rename, such as r or chan*.',
      whenToUse: 'Use it to pick the channel the next operator needs under a different name.',
      insteadOf: {
        alternative: 'Select CHOP\'s own Rename fields',
        consequence: 'rename while selecting, which saves a step when you\'re selecting anyway.',
      },
    },
    {
      tdName: 'renameto',
      label: 'Rename to',
      visualEffect: 'The matched channels come out with the new names.',
      oneLiner: 'The new name, or pattern, for the matched channels.',
      whenToUse: 'Use it to give data the name another operator looks for, such as ty for a CHOP to SOP\'s height.',
      insteadOf: {
        alternative: 'leaving the original name',
        consequence: 'means CHOP to SOP doesn\'t recognise the channel as a position, so the line stays flat.',
      },
    },
  ],
}

export default renameCHOP
