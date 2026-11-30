import type { Operator } from '@/content/types'

const analyzeCHOP: Operator<'analyzeCHOP'> = {
  tdType: 'analyzeCHOP',
  family: 'chop',
  label: 'Analyze CHOP',
  docsUrl: 'https://docs.derivative.ca/Analyze_CHOP',
  oneLiner: 'Reduces each channel to a single number, such as its maximum, minimum, average or RMS power (a steady measure of how loud a signal is).',
  whenToUse: 'Use it to find the range of your data for normalising, or to measure how loud audio is.',
  insteadOf: {
    alternative: 'reading the values by eye and typing them in',
    consequence: 'breaks as soon as the source changes. Analyze recalculates every frame.',
  },
  parameters: [
    {
      tdName: 'function',
      label: 'Function',
      visualEffect: 'Each channel becomes a single number: its maximum, minimum, average, RMS power and so on.',
      oneLiner: 'Which measurement to take of each channel.',
      whenToUse: 'Use Maximum and Minimum to find a range for normalising (as the line build does), or RMS Power to measure loudness from audio.',
      insteadOf: {
        alternative: 'reading values by eye',
        consequence: 'breaks as soon as the source changes. Analyze recalculates every frame.',
      },
    },
    {
      tdName: 'timeslice',
      label: 'Time Slice',
      visualEffect: 'On, the result is measured only over the samples since the last frame, so it follows a live stream like audio moment by moment.',
      oneLiner: 'Whether to analyse only the latest slice of time or the whole channel.',
      whenToUse: 'Turn it on for live streams such as audio, so you measure what is playing now. Leave it off for fixed data like a TOP to CHOP\'s row of pixels.',
      insteadOf: {
        alternative: 'leaving it off on live audio',
        consequence: 'measures across the whole audio buffer, so the value reacts more slowly to what you hear.',
      },
    },
  ],
}

export default analyzeCHOP
