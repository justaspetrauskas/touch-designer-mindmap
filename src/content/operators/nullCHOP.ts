import type { Operator } from '@/content/types'

const nullCHOP: Operator<'nullCHOP'> = {
  tdType: 'nullCHOP',
  family: 'chop',
  label: 'Null CHOP',
  docsUrl: 'https://docs.derivative.ca/Null_CHOP',
  oneLiner: 'Passes channels through unchanged, giving you a stable, named point to reference.',
  whenToUse: 'Put one at the end of any chain you will reference from elsewhere, so you can change what comes before it without breaking references.',
  insteadOf: {
    alternative: 'referencing the last operator in the chain directly',
    consequence: 'works until you add a step after it. Then every reference has to be found and changed by hand.',
  },
}

export default nullCHOP
