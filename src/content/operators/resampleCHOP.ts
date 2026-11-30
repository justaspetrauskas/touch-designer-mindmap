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
  parameters: [
    {
      tdName: 'method',
      label: 'Method',
      visualEffect: 'Decides whether samples are added or removed (changing the count) or whether the channel is just cropped or extended.',
      oneLiner: 'How the channel is resampled: keep the rate and change the interval, or change the rate.',
      whenToUse: 'Use New Rate, New Interval to squeeze or stretch data to an exact number of samples, as both resamples in the line build do. The default doesn\'t change the count.',
      insteadOf: {
        alternative: 'the default method',
        consequence: 'left the sample count unchanged when the line build was tested in TouchDesigner, so 1,000 copies appeared instead of 50.',
      },
    },
    {
      tdName: 'rate',
      label: 'Sample Rate',
      visualEffect: 'Changes how many samples there are per second of the channel.',
      oneLiner: 'The new sample rate, used by the methods that change the rate.',
      whenToUse: 'Use it when timing matters, like matching an audio rate. For fitting data to a point count, Start and End in samples are simpler.',
      insteadOf: {
        alternative: 'Start and End in samples',
        consequence: 'set an exact sample count directly instead of a rate.',
      },
    },
    {
      tdName: 'relative',
      label: 'Unit Values',
      visualEffect: 'Changes what Start and End mean: absolute positions, or offsets from the input\'s own start and end.',
      oneLiner: 'Whether Start and End are absolute or relative values.',
      whenToUse: 'Use Absolute with sample units for an exact count, like 0 to 999 for 1,000 samples.',
      insteadOf: {
        alternative: 'Relative to Start/End',
        consequence: 'treats the numbers as offsets, so 0 to 999 would add to the input\'s length rather than set it.',
      },
    },
    {
      tdName: 'start',
      label: 'Start',
      visualEffect: 'Moves the first sample of the output.',
      oneLiner: 'Where the resampled channel begins.',
      whenToUse: 'Set it to 0 samples, with End, for an exact count.',
      insteadOf: { none: 'Start and End work as a pair; there is no separate shortcut.' },
    },
    {
      tdName: 'end',
      label: 'End',
      visualEffect: 'Moves the last sample, which sets how many samples come out together with Start.',
      oneLiner: 'Where the resampled channel ends.',
      whenToUse: 'Set it to one less than the count you want, in samples: 999 for 1,000, or 49 for 50 copies.',
      insteadOf: {
        alternative: 'setting End to the count itself',
        consequence: 'gives one sample too many, since both ends are included.',
      },
    },
    {
      tdName: 'interp',
      label: 'Interpolation',
      visualEffect: 'Changes how new in-between samples are calculated: stepped, straight lines or smooth curves.',
      oneLiner: 'How values between the original samples are filled in.',
      whenToUse: 'Use Linear or Cubic for smooth shapes like lines and curves, No Interpolation for stepped data.',
      insteadOf: {
        alternative: 'No Interpolation on smooth data',
        consequence: 'gives a staircase where you expected a curve.',
      },
    },
    {
      tdName: 'timeslice',
      label: 'Time Slice',
      visualEffect: 'Off, the whole channel is resampled at once, so the sample count you set is kept.',
      oneLiner: 'Whether the CHOP works only on the latest slice of time.',
      whenToUse: 'Turn it off when resampling fixed data like a row of pixels, as the line build does.',
      insteadOf: {
        alternative: 'leaving it on for fixed data',
        consequence: 'can make the output follow frames instead of the sample count you asked for.',
      },
    },
  ],
}

export default resampleCHOP
