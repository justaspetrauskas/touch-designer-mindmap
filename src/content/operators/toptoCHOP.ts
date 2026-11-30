import type { Operator } from '@/content/types'

const toptoCHOP: Operator<'toptoCHOP'> = {
  tdType: 'toptoCHOP',
  family: 'chop',
  label: 'TOP to CHOP',
  docsUrl: 'https://docs.derivative.ca/TOP_to_CHOP',
  oneLiner: 'Reads pixel values from an image and turns them into channels (numbers).',
  whenToUse: 'Use it when an image, such as a noise texture, should drive animation, geometry or parameters.',
  insteadOf: {
    alternative: 'a Noise CHOP',
    consequence: 'makes noise as channels directly, which is simpler, but the values won\'t match the noise image you are already looking at.',
  },
  deeper: 'Reading pixels back from the graphics card takes time. Keep the image small, or pick only the rows you need, when you only want a few values.',
  parameters: [
    {
      tdName: 'top',
      label: 'TOP',
      visualEffect: 'Chooses which image\'s pixels become channels.',
      oneLiner: 'The TOP whose image is read.',
      whenToUse: 'Point it at the image to read, like noise1 in the line build, or wire the TOP in.',
      insteadOf: {
        alternative: 'wiring the TOP in',
        consequence: 'does the same, but a reference also works across components.',
      },
    },
    {
      tdName: 'downloadtype',
      label: 'Download Type',
      visualEffect: 'Delayed download adds one frame of lag to the values but keeps the frame rate smooth.',
      oneLiner: 'Whether pixels are read back from the graphics card immediately or one frame later.',
      whenToUse: 'Use Delayed for anything that doesn\'t need frame-exact values. It avoids stalling the graphics card every frame.',
      insteadOf: {
        alternative: 'Immediate',
        consequence: 'gives up-to-date values but can drop frames, because the graphics card has to wait.',
      },
    },
    {
      tdName: 'r',
      label: 'Red',
      visualEffect: 'Names the channels made from the red pixels. Clearing it drops the red channel.',
      oneLiner: 'The channel name for red. Taller images get numbered channels per row (r0, r1 and so on).',
      whenToUse: 'Keep only the colours you need. The line build keeps red and clears the rest.',
      insteadOf: {
        alternative: 'a Select CHOP afterwards',
        consequence: 'can drop channels too, but they\'re still read from the graphics card first.',
      },
    },
    {
      tdName: 'g',
      label: 'Green',
      visualEffect: 'Names the channels made from the green pixels. Clearing it drops the green channel.',
      oneLiner: 'The channel name for green.',
      whenToUse: 'Clear it when you only need one colour, as the line build does on its second TOP to CHOP.',
      insteadOf: {
        alternative: 'leaving it set',
        consequence: 'adds a g channel that later operators may pick up by mistake.',
      },
    },
    {
      tdName: 'b',
      label: 'Blue',
      visualEffect: 'Names the channels made from the blue pixels. Clearing it drops the blue channel.',
      oneLiner: 'The channel name for blue.',
      whenToUse: 'Clear it when you only need one colour.',
      insteadOf: {
        alternative: 'leaving it set',
        consequence: 'adds a b channel that later operators may pick up by mistake.',
      },
    },
    {
      tdName: 'a',
      label: 'Alpha',
      visualEffect: 'Names the channels made from the alpha (transparency) pixels. Clearing it drops them.',
      oneLiner: 'The channel name for alpha.',
      whenToUse: 'Clear it unless you need transparency as data.',
      insteadOf: {
        alternative: 'leaving it set',
        consequence: 'adds an a channel, which ended up in the merged line positions when the line build was first tested.',
      },
    },
    {
      tdName: 'crop',
      label: 'Crop',
      visualEffect: 'Reads only part of the image, such as one row, instead of every pixel.',
      oneLiner: 'Which part of the image to turn into channels.',
      whenToUse: 'Use it to read a single row or region from a large image, which is much cheaper than reading it all.',
      insteadOf: {
        alternative: 'a one-pixel-tall image',
        consequence: 'avoids cropping altogether, which is what the line build does with its 1000 × 1 noise.',
      },
    },
  ],
}

export default toptoCHOP
