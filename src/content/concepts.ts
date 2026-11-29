import type { Concept } from '@/content/types'

export const concepts: Concept[] = [
  {
    id: 'concept:converters',
    label: 'Converters',
    parent: 'root',
    oneLiner:
      'Operators such as TOP to CHOP or CHOP to SOP move data from one family to another, so one source can drive pictures, numbers and geometry.',
    whenToUse:
      'Reach for a converter when the data you have lives in one family and the tool you need lives in another.',
    insteadOf: {
      alternative: 'rebuilding the same source in each family',
      consequence:
        'the copies drift apart. A Noise CHOP will never quite match the Noise TOP you are looking at.',
    },
    deeper:
      'Converters are named after what they read and what they make: "TOP to CHOP" reads an image and makes channels. Moving data off the graphics card (TOP or POP to CHOP or SOP) costs time, so convert only what you need.',
  },
  {
    id: 'concept:pseudo-random-noise',
    label: 'Pseudo-random noise',
    parent: 'op:noiseTOP',
    oneLiner:
      'Noise looks random but is calculated: the same seed and settings always give exactly the same pattern.',
    whenToUse:
      'Keep this in mind when you need repeatable results, like a show that looks the same every night, or a fresh variation, which just means a new seed.',
    insteadOf: {
      alternative: 'true randomness, a new random value every frame',
      consequence:
        'jumps to unrelated values every frame and can never be repeated. Noise changes smoothly from one point to the next.',
    },
    deeper:
      'Ken Perlin created his noise function in the early 1980s to give computer graphics natural-looking texture. Instead of picking unrelated random numbers, it blends between random values placed on a grid, so nearby points get similar values. Stacking several layers of it at finer and finer sizes gives the detail of clouds, rock or water.',
  },
]
