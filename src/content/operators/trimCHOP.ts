import type { Operator } from '@/content/types'

const trimCHOP: Operator<'trimCHOP'> = {
  tdType: 'trimCHOP',
  family: 'chop',
  label: 'Trim CHOP',
  docsUrl: 'https://docs.derivative.ca/Trim_CHOP',
  oneLiner: 'Keeps only a range of samples from each channel and drops the rest.',
  whenToUse: 'Use it to cut out the part of a channel you care about, like the bass bands of an audio spectrum.',
  insteadOf: {
    alternative: 'an Analyze CHOP on the whole spectrum',
    consequence: 'measures every frequency at once, so the bass is lost in everything else.',
  },
  parameters: [
    {
      tdName: 'relative',
      label: 'Unit Values',
      visualEffect: 'Changes what Start and End mean: absolute positions, or offsets from the channel\'s own ends.',
      oneLiner: 'Whether Start and End are absolute or relative.',
      whenToUse: 'Use Absolute with samples to pick fixed bands from a spectrum, as the audio build does.',
      insteadOf: {
        alternative: 'Relative to Start/End',
        consequence: 'treats the numbers as offsets, so the same values pick a different range.',
      },
    },
    {
      tdName: 'start',
      label: 'Start',
      visualEffect: 'Moves where the kept range begins.',
      oneLiner: 'The first sample (or frame, or second) to keep.',
      whenToUse: 'Set it to the start of the range you want, like sample 16 for the bass of a 128-band spectrum.',
      insteadOf: {
        alternative: 'starting at 0 on a log-scaled spectrum',
        consequence: 'keeps the lowest bands, which are nearly silent sub-bass, so the visuals barely move.',
      },
    },
    {
      tdName: 'end',
      label: 'End',
      visualEffect: 'Moves where the kept range ends.',
      oneLiner: 'The last sample (or frame, or second) to keep.',
      whenToUse: 'Set it to the end of the range, like 31 for the bass bands in the audio build.',
      insteadOf: { none: 'Start and End work as a pair.' },
    },
    {
      tdName: 'discard',
      label: 'Discard',
      visualEffect: 'Flips which part is thrown away: inside the range or outside it.',
      oneLiner: 'Which part of the channel to drop.',
      whenToUse: 'Leave it on Exterior to keep the range. Use Interior to cut a range out instead.',
      insteadOf: {
        alternative: 'Interior',
        consequence: 'removes the range you picked and keeps everything else.',
      },
    },
  ],
}

export default trimCHOP
