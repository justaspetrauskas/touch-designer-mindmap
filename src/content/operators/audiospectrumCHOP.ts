import type { Operator } from '@/content/types'

const audiospectrumCHOP: Operator<'audiospectrumCHOP'> = {
  tdType: 'audiospectrumCHOP',
  family: 'chop',
  label: 'Audio Spectrum CHOP',
  docsUrl: 'https://docs.derivative.ca/Audio_Spectrum_CHOP',
  oneLiner: 'Splits sound into its frequencies, from deep bass to high treble, so you can react to each range separately.',
  whenToUse: 'Use it when bass and highs should drive different things, like big slow waves from the kick drum and fine detail from the hi-hats.',
  insteadOf: {
    alternative: 'an Analyze CHOP on the raw audio',
    consequence: 'gives one overall loudness value. It\'s simpler, but everything reacts to everything at once.',
  },
  parameters: [
    {
      tdName: 'mode',
      label: 'Mode',
      visualEffect: 'Switches between showing the sound as frequencies and other views of the analysis.',
      oneLiner: 'Which form the output takes.',
      whenToUse: 'Use the default frequency view to split bass from treble.',
      insteadOf: {
        alternative: 'an Analyze CHOP on the raw audio',
        consequence: 'gives only overall loudness, with no split between bass and highs.',
      },
    },
    {
      tdName: 'fftsize',
      label: 'FFT Size',
      visualEffect: 'Bigger sizes show finer frequency detail but react a little later.',
      oneLiner: 'How many audio samples are analysed at once (a power of 2, like 1024).',
      whenToUse: 'Use 512–1024 for snappy reactions, 2048 or more for detailed spectra.',
      insteadOf: {
        alternative: 'a very large FFT Size',
        consequence: 'makes the visuals lag behind the beat.',
      },
    },
    {
      tdName: 'frequencylog',
      label: 'Frequency <-> Logarithmic Scaling',
      visualEffect: 'Logarithmic spreads the bass out across more samples, so it\'s easier to pick out.',
      oneLiner: 'Whether frequencies are spaced evenly or the way we hear them (logarithmically).',
      whenToUse: 'Use logarithmic when you want to drive visuals from bass, mids and highs separately.',
      insteadOf: {
        alternative: 'even frequency spacing',
        consequence: 'crams the bass into a few samples at one end, which makes it hard to isolate.',
      },
    },
    {
      tdName: 'highfreqboost',
      label: 'High Frequency Boost',
      visualEffect: 'Lifts the treble levels so they\'re as visible as the bass.',
      oneLiner: 'Boosts the high frequencies, which are naturally much quieter.',
      whenToUse: 'Raise it when hi-hats and cymbals barely register.',
      insteadOf: {
        alternative: 'a Math CHOP gain on the high band',
        consequence: 'boosts it too, but only after you\'ve split the bands out.',
      },
    },
    {
      tdName: 'outputmenu',
      label: 'Output Length',
      visualEffect: 'Decides how many samples the spectrum has.',
      oneLiner: 'How the length of the output is chosen.',
      whenToUse: 'Set it to a fixed length when instancing one object per frequency band.',
      insteadOf: {
        alternative: 'the default length',
        consequence: 'follows the FFT Size, which may not match your object count.',
      },
    },
    {
      tdName: 'outlength',
      label: 'Set Output Length',
      visualEffect: 'Fewer samples means fewer, wider frequency bands.',
      oneLiner: 'The number of samples in the output, when set by Output Length.',
      whenToUse: 'Match it to the number of bars or objects you\'ll drive, like 32 for 32 bars.',
      insteadOf: {
        alternative: 'resampling afterwards',
        consequence: 'works too, but this keeps it in one step.',
      },
    },
  ],
}

export default audiospectrumCHOP
