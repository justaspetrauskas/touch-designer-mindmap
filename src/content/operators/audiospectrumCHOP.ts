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
}

export default audiospectrumCHOP
