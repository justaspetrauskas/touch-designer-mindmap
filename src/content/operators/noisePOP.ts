import type { Operator } from '@/content/types'

const noisePOP: Operator<'noisePOP'> = {
  tdType: 'noisePOP',
  family: 'pop',
  label: 'Noise POP',
  docsUrl: 'https://docs.derivative.ca/Noise_POP',
  oneLiner: 'Pushes geometry points around with noise, on the graphics card.',
  whenToUse: 'Use it to displace dense geometry, with hundreds of thousands of points, while keeping a smooth frame rate.',
  insteadOf: {
    alternative: 'a SOP-based approach on the CPU',
    consequence: 'is easier to follow, but dense grids slow down and drop frames.',
  },
  parameters: [
    {
      tdName: 'noiselookupattr',
      label: 'Noise Lookup Attribute',
      visualEffect: 'Changes what the noise is based on. By default each point\'s position, so nearby points move similarly.',
      oneLiner: 'Which point attribute is used to look up the noise (P, position, by default).',
      whenToUse: 'Leave it on P for natural displacement. Use another attribute to give each point its own noise regardless of position.',
      insteadOf: {
        alternative: 'the default P',
        consequence: 'is right for displacing surfaces and point clouds.',
      },
    },
    {
      tdName: 'type',
      label: 'Type',
      visualEffect: 'Changes the character of the displacement.',
      oneLiner: 'Which noise formula is used (Perlin or Simplex, in 2D to 4D).',
      whenToUse: 'Start with the default Simplex 4D, which can evolve smoothly over time.',
      insteadOf: {
        alternative: 'a 2D type on 3D geometry',
        consequence: 'ignores one direction, so the displacement looks flat along it.',
      },
    },
    {
      tdName: 'period',
      label: 'Period',
      visualEffect: 'Higher values give broad, gentle waves; lower values give tight, busy detail.',
      oneLiner: 'The size of the noise features in 3D space.',
      whenToUse: 'Match it to your geometry\'s size: a period near the object\'s size gives a few big folds.',
      insteadOf: {
        alternative: 'scaling the geometry',
        consequence: 'changes the object\'s size as well as the relative noise size.',
      },
    },
    {
      tdName: 'harmon',
      label: 'Harmonics',
      visualEffect: 'Adds finer layers of detail on top of the main shapes.',
      oneLiner: 'How many layers of finer noise are added.',
      whenToUse: 'Raise it for rocky or crumpled detail. Unlike the Noise TOP, the strength of these layers is set by Harmonic Gain, not Roughness.',
      insteadOf: {
        alternative: 'a SOP-based noise on the CPU',
        consequence: 'gives similar shapes but slows down with dense geometry.',
      },
    },
    {
      tdName: 'amp0',
      label: 'Amplitude',
      visualEffect: 'How far the points are pushed. The default is a gentle 0.1.',
      oneLiner: 'The strength of the noise.',
      whenToUse: 'Raise it for bigger displacement. It\'s the natural parameter to drive from audio for reactive point clouds.',
      insteadOf: {
        alternative: 'scaling the whole geometry',
        consequence: 'makes the object bigger instead of more distorted.',
      },
    },
    {
      tdName: 'offset0',
      label: 'Offset',
      visualEffect: 'Shifts the noise values, which moves all points the same way.',
      oneLiner: 'A value added to the noise.',
      whenToUse: 'Usually left at 0 so points move both ways around their original position.',
      insteadOf: {
        alternative: 'the default 0',
        consequence: 'keeps the geometry centred where it was.',
      },
    },
    {
      tdName: 't',
      label: 'Translate',
      visualEffect: 'Slides the noise field through space, so the displacement flows across the geometry.',
      oneLiner: 'Moves the noise field relative to the points.',
      whenToUse: 'Animate it to make a surface ripple or a point cloud drift, like animating Translate on the Noise TOP.',
      insteadOf: {
        alternative: 'moving the geometry',
        consequence: 'moves the object instead of the pattern flowing over it.',
      },
    },
    {
      tdName: 'combineop',
      label: 'Combine Operation',
      visualEffect: 'Decides how the noise is applied: added to the positions by default, so points move.',
      oneLiner: 'How the noise result is combined with the target attribute (P by default).',
      whenToUse: 'Leave it on Add to displace points. Other options replace or multiply the attribute instead.',
      insteadOf: {
        alternative: 'Set instead of Add',
        consequence: 'replaces the positions with the noise, so the original shape disappears.',
      },
    },
  ],
}

export default noisePOP
