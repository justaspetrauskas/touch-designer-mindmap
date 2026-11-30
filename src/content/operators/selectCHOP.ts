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
  parameters: [
    {
      tdName: 'chops',
      label: 'CHOPs',
      visualEffect: 'Lets the Select CHOP pull channels from CHOPs anywhere in the project, without a wire.',
      oneLiner: 'Other CHOPs to select channels from, by path, instead of the wired input.',
      whenToUse: 'Use it to grab channels from another network, for example an audio analysis inside a different component. Leave it empty to use the wired input.',
      insteadOf: {
        alternative: 'wiring the CHOP in directly',
        consequence: 'is clearer when both are in the same network, but wires can\'t cross into another component.',
      },
    },
    {
      tdName: 'channames',
      label: 'Channel Names',
      visualEffect: 'Only the named channels come out; everything else is dropped.',
      oneLiner: 'Which channels to keep, by name or pattern (r, tx tz, chan*).',
      whenToUse: 'Use it to keep just what the next step needs, like the red channel of a TOP to CHOP, or tx and tz from a line.',
      insteadOf: {
        alternative: 'a Delete CHOP',
        consequence: 'lists the channels to remove instead. Pick whichever list is shorter.',
      },
    },
    {
      tdName: 'renamefrom',
      label: 'Rename from',
      visualEffect: 'No change to the values, only to the channel names.',
      oneLiner: 'The channel name pattern to rename while selecting.',
      whenToUse: 'Use it with Rename to when the next operator expects a specific name. It does nothing while Rename to is empty.',
      insteadOf: {
        alternative: 'a separate Rename CHOP',
        consequence: 'does the same job in its own step, which is clearer when several channels are renamed.',
      },
    },
    {
      tdName: 'renameto',
      label: 'Rename to',
      visualEffect: 'The selected channels come out under the new names.',
      oneLiner: 'The new name, or pattern, for the channels matched by Rename from.',
      whenToUse: 'Use it, for example, to turn r into ty so a CHOP to SOP uses it as height.',
      insteadOf: {
        alternative: 'a separate Rename CHOP',
        consequence: 'does the same job in its own step, which is clearer when several channels are renamed.',
      },
    },
  ],
}

export default selectCHOP
