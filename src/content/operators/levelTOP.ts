import type { Operator } from '@/content/types'

const levelTOP: Operator<'levelTOP'> = {
  tdType: 'levelTOP',
  family: 'top',
  label: 'Level TOP',
  docsUrl: 'https://docs.derivative.ca/Level_TOP',
  oneLiner: 'Adjusts the brightness, contrast, gamma and black and white points of an image.',
  whenToUse: 'Use it to shape an image before you use it: boost contrast, remap the darkest and brightest values, or cut smooth values into steps for a topographic look.',
  insteadOf: {
    alternative: 'an HSV Adjust TOP',
    consequence: 'changes hue and saturation instead. It can\'t remap black and white points or cut values into steps.',
  },
  parameters: [
    {
      tdName: 'brightness1',
      label: 'Brightness 1',
      visualEffect: 'Raises or lowers the whole image evenly: above 1 everything gets lighter and washes towards white, below 1 it sinks towards black.',
      oneLiner: 'Adds or removes a fixed amount of light from every pixel.',
      whenToUse: 'Use it for a quick overall lift or dim, for example as the final touch on a texture before it leaves the network.',
      insteadOf: {
        alternative: 'Contrast',
        consequence: 'pushes light areas lighter and dark areas darker instead of moving everything the same way.',
      },
    },
    {
      tdName: 'contrast',
      label: 'Contrast',
      visualEffect: 'Higher values spread the image apart: highlights get brighter and shadows darker. Lower values flatten everything towards grey.',
      oneLiner: 'Multiplies the difference between light and dark areas.',
      whenToUse: 'Use it to make a soft noise pattern bolder, or to calm down an image that is too harsh.',
      insteadOf: {
        alternative: 'Brightness 1',
        consequence: 'shifts every pixel by the same amount, so the image gets lighter or darker but no punchier.',
      },
    },
    {
      tdName: 'highr',
      label: 'High R',
      visualEffect: 'Lowering it caps the red channel, so reds can never get fully bright and the image cools towards cyan.',
      oneLiner: 'The maximum value the red channel is allowed to reach.',
      whenToUse: 'Use the per-channel highs and lows to tint an image, as the 2D texture build does to steer noise towards turquoise and pink.',
      insteadOf: {
        alternative: 'a Constant TOP multiplied over the image',
        consequence: 'also tints it, but darkens every colour, while capping one channel only limits that channel\'s brightest values.',
      },
    },
    {
      tdName: 'highg',
      label: 'High G',
      visualEffect: 'Lowering it caps the green channel, pulling the image away from green and towards magenta.',
      oneLiner: 'The maximum value the green channel is allowed to reach.',
      whenToUse: 'Use it together with High R and Low B to set a palette without leaving the Level TOP.',
      insteadOf: {
        alternative: 'an HSV Adjust TOP',
        consequence: 'rotates and saturates colours by hue, which is easier for broad shifts but less precise for capping one channel.',
      },
    },
    {
      tdName: 'lowb',
      label: 'Low B',
      visualEffect: 'Raising it lifts the darkest blues, so even black areas pick up a blue tint.',
      oneLiner: 'The minimum value the blue channel is held at.',
      whenToUse: 'Use it to give shadows a colour cast, like the blue floor in the 2D texture build.',
      insteadOf: {
        alternative: 'raising Brightness 1',
        consequence: 'lifts all three channels, so shadows turn grey instead of blue.',
      },
    },
    {
      tdName: 'stepping',
      label: 'Apply Stepping',
      visualEffect: 'Turns smooth gradients into flat bands, like contour lines or terraces.',
      oneLiner: 'Switches on posterising: cutting smooth values into a set number of steps.',
      whenToUse: 'Use it on a height map for a terraced, topographic surface, as in the 3D displacement build. Step Size has no effect while this is off.',
      insteadOf: {
        alternative: 'leaving the height map smooth',
        consequence: 'gives rolling hills instead of crisp terraces.',
      },
    },
    {
      tdName: 'stepsize',
      label: 'Step Size',
      visualEffect: 'Smaller values give more, thinner bands. 0.1 gives about ten levels, 0.25 gives four.',
      oneLiner: 'How big each step is when Apply Stepping is on. The number of bands is roughly one divided by this.',
      whenToUse: 'Use it to choose how many terraces or colour bands you get. Only works while Apply Stepping is on.',
      insteadOf: {
        alternative: 'a very small step size',
        consequence: 'makes so many steps that the image looks smooth again.',
      },
    },
    {
      tdName: 'format',
      label: 'Pixel Format',
      visualEffect: 'Nothing changes on screen for normal images. Mono formats turn the output greyscale (one channel), and higher bit depths keep fine gradients smooth.',
      oneLiner: 'How each pixel\'s values are stored: how many channels and how precisely.',
      whenToUse: 'Use 32-bit float (Mono) for height maps and masks, as in the 2D and 3D builds: one precise channel, no banding.',
      insteadOf: {
        alternative: 'the default 8-bit colour format for a height map',
        consequence: 'can show visible stair-stepping when the surface is displaced, because 8 bits only has 256 levels.',
      },
    },
  ],
}

export default levelTOP
