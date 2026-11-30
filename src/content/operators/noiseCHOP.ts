import type { Operator } from '@/content/types'

const noiseCHOP: Operator<'noiseCHOP'> = {
  tdType: 'noiseCHOP',
  family: 'chop',
  label: 'Noise CHOP',
  docsUrl: 'https://docs.derivative.ca/Noise_CHOP',
  oneLiner: 'Makes smooth random channels that change over time.',
  whenToUse: 'Use it to wobble a few values naturally, like camera shake or slow drift, without any images involved.',
  insteadOf: {
    alternative: 'a Noise TOP converted with TOP to CHOP',
    consequence: 'lets one noise image drive both the picture and the motion, at the cost of reading pixels back from the graphics card.',
  },
  parameters: [
    {
      tdName: 'type',
      label: 'Type',
      visualEffect: 'Changes the character of the wobble, from smooth drifts to sharper random movement.',
      oneLiner: 'Which noise formula generates the channels.',
      whenToUse: 'Start with the default smooth type for natural motion like camera drift.',
      insteadOf: {
        alternative: 'a random type',
        consequence: 'jumps to unrelated values instead of moving smoothly.',
      },
    },
    {
      tdName: 'seed',
      label: 'Seed',
      visualEffect: 'Gives a completely different wobble with the same overall character.',
      oneLiner: 'Picks which version of the random pattern you get.',
      whenToUse: 'Change it so two Noise CHOPs don\'t move in sync.',
      insteadOf: {
        alternative: 'animating Seed',
        consequence: 'makes the values jump instead of drifting.',
      },
    },
    {
      tdName: 'period',
      label: 'Period',
      visualEffect: 'Higher values make slower, broader movement; lower values make fast jitter.',
      oneLiner: 'The rough time between peaks, in the units set beside it (seconds by default).',
      whenToUse: 'Set it to how fast the motion should feel, like a few seconds for a gentle camera drift.',
      insteadOf: {
        alternative: 'speeding up time instead',
        consequence: 'changes everything on the timeline, not just this noise.',
      },
    },
    {
      tdName: 'harmon',
      label: 'Harmonics',
      visualEffect: 'Adds finer, faster wiggles on top of the main movement.',
      oneLiner: 'How many layers of faster noise are added on top of the base.',
      whenToUse: 'Add a couple for handheld-camera shake, keep it at 0 for smooth drifts.',
      insteadOf: {
        alternative: 'Harmonics with Roughness at 0',
        consequence: 'shows no change, since Roughness sets how strong the extra layers are.',
      },
    },
    {
      tdName: 'rough',
      label: 'Roughness',
      visualEffect: 'Higher values make the faster wiggles stronger, so the motion looks jittery.',
      oneLiner: 'How strong each extra harmonic layer is compared to the base.',
      whenToUse: 'Use it with Harmonics to dial jitter in or out.',
      insteadOf: {
        alternative: 'raising Amplitude',
        consequence: 'makes all the movement bigger, not just the fine jitter.',
      },
    },
    {
      tdName: 'amp',
      label: 'Amplitude',
      visualEffect: 'Scales how far the values swing.',
      oneLiner: 'How big the noise values are.',
      whenToUse: 'Set it to the range of movement you want, like a small amount for subtle drift.',
      insteadOf: {
        alternative: 'a Math CHOP afterwards',
        consequence: 'can scale it too, and is handy when the range must match something else exactly.',
      },
    },
    {
      tdName: 'offset',
      label: 'Offset',
      visualEffect: 'Shifts all the values up or down.',
      oneLiner: 'The middle value the noise swings around.',
      whenToUse: 'Use it so the noise wobbles around a resting value, like a camera height.',
      insteadOf: {
        alternative: 'Amplitude',
        consequence: 'changes how far it swings instead of where it centres.',
      },
    },
    {
      tdName: 't',
      label: 'Translate',
      visualEffect: 'Slides through the noise, giving a different stretch of the same pattern.',
      oneLiner: 'Moves the point in noise space the channels are read from.',
      whenToUse: 'Use different translates for tx, ty and tz channels from the same Noise CHOP so they don\'t move in lockstep.',
      insteadOf: {
        alternative: 'separate Noise CHOPs with different seeds',
        consequence: 'also decorrelates them, with more operators to manage.',
      },
    },
  ],
}

export default noiseCHOP
