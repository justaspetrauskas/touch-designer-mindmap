import type { Operator } from '@/content/types'

const choptoTOP: Operator<'choptoTOP'> = {
  tdType: 'choptoTOP',
  family: 'top',
  label: 'CHOP to TOP',
  docsUrl: 'https://docs.derivative.ca/CHOP_to_TOP',
  oneLiner: 'Turns channel data (numbers) into an image, one pixel per sample.',
  whenToUse: 'Use it when you want to process numbers with image tools, such as multiplying them by a gradient with a Composite TOP.',
  insteadOf: {
    alternative: 'keeping the data in CHOPs and using a Math CHOP',
    consequence: 'is fine for simple scaling, but you can\'t use image tools like Ramp and Composite on it.',
  },
  parameters: [
    {
      tdName: 'chop',
      label: 'CHOP',
      visualEffect: 'Chooses which channels become pixels.',
      oneLiner: 'The CHOP whose channels are turned into an image.',
      whenToUse: 'Point it at the data, like resample1 in the line build, or wire the CHOP in.',
      insteadOf: {
        alternative: 'wiring the CHOP in',
        consequence: 'does the same, but a reference also works across components.',
      },
    },
    {
      tdName: 'dataformat',
      label: 'Data Format',
      visualEffect: 'Decides which colours the channels end up in: one channel per colour, or the same value in all of them.',
      oneLiner: 'How channels are mapped to the red, green, blue and alpha of each pixel.',
      whenToUse: 'Use the default for a single channel; change it when you have several channels that should become separate colours.',
      insteadOf: {
        alternative: 'the default with several channels',
        consequence: 'may put channels into colours you didn\'t expect.',
      },
    },
    {
      tdName: 'clamp',
      label: 'Clamp CHOP Values',
      visualEffect: 'Limits values to between 0 and 1, so very large or negative numbers turn into pure white or black.',
      oneLiner: 'Clips the channel values to the 0–1 range.',
      whenToUse: 'Turn it on when the image is for display. Leave it off when the image carries data you\'ll read back later.',
      insteadOf: {
        alternative: 'leaving it off with a low-precision Pixel Format',
        consequence: 'can still lose values outside 0–1, because 8-bit images can\'t store them.',
      },
    },
    {
      tdName: 'layout',
      label: 'Image Layout',
      visualEffect: 'Decides the image\'s shape: a long strip, one row per channel, or a squarish block.',
      oneLiner: 'How the samples are arranged into pixels.',
      whenToUse: 'Use a single row per channel when you\'ll read it back with TOP to CHOP, as the line build does.',
      insteadOf: {
        alternative: 'a square layout',
        consequence: 'packs samples into rows, so a Ramp or other image tool lines up with the data differently.',
      },
    },
  ],
}

export default choptoTOP
