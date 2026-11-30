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
  parameters: [
    {
      tdName: 'lagmethod',
      label: 'Method',
      visualEffect: 'Changes the shape of the smoothing curve.',
      oneLiner: 'How the lag is calculated.',
      whenToUse: 'Leave the default to start; try the others if the motion feels too floaty or too stiff.',
      insteadOf: {
        alternative: 'a Filter CHOP',
        consequence: 'smooths with a different kind of filter, which can suit noisy signals.',
      },
    },
    {
      tdName: 'lag',
      label: 'Lag',
      visualEffect: 'Larger values make the output glide more slowly towards the input.',
      oneLiner: 'Roughly how long the output takes to follow a change, with separate values for rising and falling.',
      whenToUse: 'Use a short rise and a longer fall for audio, so visuals jump on a beat and settle gently.',
      insteadOf: {
        alternative: 'no lag on audio',
        consequence: 'makes visuals flicker on every tiny change in the sound.',
      },
    },
    {
      tdName: 'overshoot',
      label: 'Overshoot',
      visualEffect: 'Makes the output go past the target before settling, like a spring.',
      oneLiner: 'Adds bounce when rising and falling.',
      whenToUse: 'Add a little for lively, springy motion.',
      insteadOf: {
        alternative: 'a Spring CHOP',
        consequence: 'gives physical spring behaviour with more control.',
      },
    },
    {
      tdName: 'clamp',
      label: 'Clamp Slope',
      visualEffect: 'Limits how fast the value can change, so sudden jumps become steady ramps.',
      oneLiner: 'Turns on a speed limit for changes.',
      whenToUse: 'Use it when a value must never move faster than a set rate, like a motor or a slow fade.',
      insteadOf: {
        alternative: 'longer lag',
        consequence: 'slows changes down too, but curves them instead of making a steady ramp.',
      },
    },
    {
      tdName: 'slope',
      label: 'Max Slope',
      visualEffect: 'Sets the speed limit, separately for rising and falling.',
      oneLiner: 'The fastest the value may change, used when Clamp Slope is on.',
      whenToUse: 'Set it when Clamp Slope is on. It has no effect otherwise.',
      insteadOf: { none: 'It only applies when Clamp Slope is on.' },
    },
  ],
}

export default lagCHOP
