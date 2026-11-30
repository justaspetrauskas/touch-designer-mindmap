import type { Operator } from '@/content/types'

const noiseTOP: Operator<'noiseTOP'> = {
  tdType: 'noiseTOP',
  family: 'top',
  label: 'Noise TOP',
  docsUrl: 'https://docs.derivative.ca/Noise_TOP',
  oneLiner:
    'Generates a smooth, organic-looking random pattern: the starting point for textures, height maps and motion.',
  whenToUse:
    'Use it whenever you want natural variation, like clouds, terrain, water, fabric wrinkles, or a source of smooth random numbers to drive something else.',
  insteadOf: {
    alternative: 'a Noise CHOP',
    consequence:
      'gives noise as channels (numbers over time) directly. That\'s simpler for wobbling a few values, but there\'s no image you can see, reuse as a texture or displace with.',
  },
  deeper:
    'The pattern is pseudo-random: it looks random but is fully determined by the seed and settings, so it is repeatable. It also exists in 3D (and 4D) space, and the image is a slice through it. Translate moves that slice, which is why animating Translate Z makes the pattern evolve smoothly in place.',
  parameters: [
    {
      tdName: 'type',
      label: 'Type',
      visualEffect:
        'Changes the character of the pattern: smooth blobs (Simplex, Perlin), cell-like shapes (Sparse, Alligator) or harsh static (Random).',
      oneLiner: 'Chooses which noise formula makes the pattern.',
      whenToUse:
        'Start with Simplex 3D, the default. It runs on the graphics card and is cheap. Try other types when you want a different look.',
      insteadOf: {
        alternative: 'heavier types such as Sparse or Alligator',
        consequence: 'look more cellular but cost more to calculate, so your frame rate can drop.',
      },
    },
    {
      tdName: 'seed',
      label: 'Seed',
      visualEffect: 'Swaps the pattern for a completely different one with the same overall look.',
      oneLiner: 'Picks which version of the random pattern you get.',
      whenToUse: 'Change it to get a fresh variation, or to make two Noise TOPs look different from each other.',
      insteadOf: {
        alternative: 'animating Seed over time',
        consequence:
          'makes the pattern jump to an unrelated one every frame. Animate Translate instead for smooth motion.',
      },
    },
    {
      tdName: 'period',
      label: 'Period',
      visualEffect:
        'Sets the size of the features: higher values give big, soft shapes, lower values give small, busy detail.',
      oneLiner: 'The rough distance between one peak of the noise and the next.',
      whenToUse: 'Set it first, to decide how zoomed-in the pattern looks.',
      insteadOf: {
        alternative: 'raising the image resolution',
        consequence: 'adds pixels but keeps the features the same size relative to the image.',
      },
    },
    {
      tdName: 'harmon',
      label: 'Harmonics',
      visualEffect: 'Layers finer and finer copies of the noise on top of the base, adding detail and roughness.',
      oneLiner: 'How many extra layers of finer noise are added on top of the base pattern.',
      whenToUse:
        'Raise it for natural detail like rock, clouds or rippled fabric. Keep it at 0 for soft, simple shapes.',
      insteadOf: {
        alternative: 'Harmonics above 0 with Roughness at 0',
        consequence: 'shows no change at all. Both need to be above zero to see the extra layers.',
      },
    },
    {
      tdName: 'spread',
      label: 'Harmonic Spread',
      visualEffect: 'Controls how much finer each added layer is than the one before (normally 2 times finer).',
      oneLiner: 'The step in size between one harmonic layer and the next.',
      whenToUse: 'Only matters when Type is Harmonic Summation. With the other types it has no effect.',
      insteadOf: {
        alternative: 'changing it with Type set to Simplex',
        consequence: 'does nothing, which is confusing at first. Use Roughness to shape the detail instead.',
      },
    },
    {
      tdName: 'gain',
      label: 'Harmonic Gain',
      visualEffect: 'Changes how strongly the harmonic layers show on top of the base pattern.',
      oneLiner: 'How much of the extra harmonic layers is mixed in.',
      whenToUse: 'Only matters when Type is Harmonic Summation. With the other types, use Roughness.',
      insteadOf: {
        alternative: 'changing it with Type set to Simplex',
        consequence: 'does nothing. Roughness is the control that shapes the layers for most types.',
      },
    },
    {
      tdName: 'rough',
      label: 'Roughness',
      visualEffect:
        'At 0 the pattern stays smooth. Towards 1 the finer layers get as strong as the base, so it looks gritty.',
      oneLiner: 'How strong each finer harmonic layer is compared to the base.',
      whenToUse:
        'Use it with Harmonics to dial detail in or out. At the default of 0.5, each layer is half as strong as the one before.',
      insteadOf: {
        alternative: 'Harmonic Gain',
        consequence: 'only affects the Harmonic Summation type. Roughness works for the common types such as Simplex.',
      },
    },
    {
      tdName: 'exp',
      label: 'Exponent',
      visualEffect:
        'Above 1, values pull towards the middle grey, leaving sharper isolated peaks. Below 1, values push out to the bright and dark extremes.',
      oneLiner: 'Reshapes the noise values by raising them to a power.',
      whenToUse: 'Use it to sharpen peaks, like ridges on a height map, or to flatten the pattern into bold areas.',
      insteadOf: {
        alternative: 'a Level TOP after the noise',
        consequence:
          'can also change contrast, but works on the finished image. Exponent reshapes the noise before Amplitude and Offset are applied.',
      },
    },
    {
      tdName: 'amp',
      label: 'Amplitude',
      visualEffect:
        'Higher values make the pattern more contrasty, and make displaced surfaces taller.',
      oneLiner: 'How far the values swing away from the middle.',
      whenToUse:
        'Use it to set how strong the effect is. It\'s the obvious parameter to drive from audio, so loud moments give big waves.',
      insteadOf: {
        alternative: 'Offset',
        consequence: 'moves all values up or down without changing how far they swing.',
      },
    },
    {
      tdName: 'offset',
      label: 'Offset',
      visualEffect: 'Makes the whole pattern brighter or darker without changing its shape.',
      oneLiner: 'The middle value the noise swings around (0.5, mid-grey, by default).',
      whenToUse: 'Use it to lift or lower the whole pattern, like raising a water surface without changing its waves.',
      insteadOf: {
        alternative: 'Amplitude',
        consequence: 'changes how far values swing instead of where their middle sits.',
      },
    },
    {
      tdName: 'mono',
      label: 'Monochrome',
      visualEffect: 'On gives a single greyscale pattern. Off gives separate patterns in red, green and blue.',
      oneLiner: 'Switches between greyscale and colour noise.',
      whenToUse:
        'Leave it on for height maps and data. Turn it off for colourful textures, as in the 2D texture build.',
      insteadOf: {
        alternative: 'three Noise TOPs with different seeds',
        consequence: 'gives the same colourful result with three operators to keep in sync.',
      },
    },
    {
      tdName: 'aspectcorrect',
      label: 'Aspect Correct',
      visualEffect: 'Keeps features round when the image isn\'t square.',
      oneLiner: 'Accounts for the image\'s width and height so the noise isn\'t stretched.',
      whenToUse: 'Leave it on, unless you want the pattern stretched along the long side, for example for streaky looks.',
      insteadOf: {
        alternative: 'turning it off',
        consequence: 'stretches the features to fit a non-square image.',
      },
    },
    {
      tdName: 'xord',
      label: 'Transform Order',
      visualEffect:
        'Changes where the pattern ends up when you scale, rotate and translate it at the same time.',
      oneLiner: 'The order in which scale, rotate and translate are applied to the noise.',
      whenToUse: 'Rarely needed. It only matters when you combine rotation or scale with translation.',
      insteadOf: {
        none: 'Leave it at the default unless a combined transform lands somewhere unexpected.',
      },
    },
    {
      tdName: 't',
      label: 'Translate',
      visualEffect:
        'Slides through the noise. Animating Z makes the pattern evolve in place, while X and Y make it drift sideways.',
      oneLiner: 'Moves the slice of noise space the image is taken from.',
      whenToUse:
        'Use it to animate noise smoothly: put an expression (a small formula TouchDesigner re-evaluates every frame) like absTime.seconds/15 in Translate Z.',
      insteadOf: {
        alternative: 'animating Seed',
        consequence: 'makes the pattern jump to a different one every frame instead of flowing.',
      },
    },
    {
      tdName: 'outputresolution',
      label: 'Output Resolution',
      visualEffect: 'No change to the pattern itself, but the image can come out at a different size than you expect.',
      oneLiner: 'Chooses where the image size comes from: the input, a preset, or a custom size.',
      whenToUse: 'Set it to Custom Resolution whenever the size matters, like the 1000 × 1 noise in the line build.',
      insteadOf: {
        alternative: 'leaving the default',
        consequence: 'gives a fixed default size, which for data means the wrong number of samples.',
      },
    },
    {
      tdName: 'resolution',
      label: 'Resolution',
      visualEffect: 'Changes the image size in pixels. The noise features keep their size relative to the image.',
      oneLiner: 'The width and height in pixels, used when Output Resolution is Custom Resolution.',
      whenToUse: 'Use 1000 × 1 to turn noise into exactly 1,000 numbers, as the line build does. It has no effect unless Output Resolution is Custom Resolution.',
      insteadOf: {
        alternative: 'Period',
        consequence: 'changes how big the noise features are, not how many pixels there are.',
      },
    },
  ],
}

export default noiseTOP
