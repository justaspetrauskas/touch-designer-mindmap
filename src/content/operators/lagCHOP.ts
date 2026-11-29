import type { Operator } from '@/content/types'

const lagCHOP: Operator<'lagCHOP'> = {
  tdType: 'lagCHOP',
  family: 'chop',
  label: 'Lag CHOP',
  docsUrl: 'https://docs.derivative.ca/Lag_CHOP',
  oneLiner: 'Smooths out fast changes in a channel, so values glide instead of jumping.',
  whenToUse: 'Put it between audio analysis and any parameter it drives. Audio levels change every frame, and without smoothing the visuals flicker.',
  insteadOf: {
    alternative: 'driving the parameter straight from the analysed audio',
    consequence: 'makes the visuals jitter and flicker on every tiny change in the sound.',
  },
}

export default lagCHOP
