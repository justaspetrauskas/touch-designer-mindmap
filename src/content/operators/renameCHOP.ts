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
}

export default renameCHOP
