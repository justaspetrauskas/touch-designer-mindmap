import type { Operator } from '@/content/types'

const environmentlightCOMP: Operator<'environmentlightCOMP'> = {
  tdType: 'environmentlightCOMP',
  family: 'comp',
  label: 'Environment Light COMP',
  docsUrl: 'https://docs.derivative.ca/Environment_Light_COMP',
  oneLiner: 'Lights the scene from an image wrapped all around it, usually an HDRI (a 360° photo that stores real-world light), for realistic reflections.',
  whenToUse: 'Use it with PBR materials, which look dark and flat without an environment to reflect.',
  insteadOf: {
    alternative: 'a Light COMP only',
    consequence: 'gives direct light and shadows, but PBR surfaces lose their reflections and look plastic.',
  },
  parameters: [
    {
      tdName: 'c',
      label: 'Light Color',
      visualEffect: 'Tints the light coming from the environment.',
      oneLiner: 'A colour the environment light is multiplied by.',
      whenToUse: 'Leave it white to use the image\'s own colours. Tint it to warm or cool the whole scene.',
      insteadOf: {
        alternative: 'editing the HDRI',
        consequence: 'can do the same, but takes an image editor.',
      },
    },
    {
      tdName: 'dimmer',
      label: 'Dimmer',
      visualEffect: 'Makes the environment\'s light and reflections stronger or weaker.',
      oneLiner: 'The intensity of the environment light.',
      whenToUse: 'Lower it when reflections overpower the direct lights.',
      insteadOf: {
        alternative: 'turning down the other lights',
        consequence: 'shifts the balance the other way, so reflections dominate.',
      },
    },
    {
      tdName: 'envlightmap',
      label: 'Environment Map',
      visualEffect: 'Surfaces reflect and are lit by this image.',
      oneLiner: 'The TOP image wrapped around the scene, usually an HDRI.',
      whenToUse: 'Point it at a Movie File In TOP holding an HDRI, like hdri in the 3D build.',
      insteadOf: {
        alternative: 'no map',
        consequence: 'gives flat, plain lighting, so PBR materials lose their reflections.',
      },
    },
    {
      tdName: 'envlightmapquality',
      label: 'Environment Map Quality',
      visualEffect: 'Higher quality gives smoother, less grainy reflections, at a cost to speed.',
      oneLiner: 'How many samples are taken from the environment map.',
      whenToUse: 'Raise it if reflections look noisy, lower it if the frame rate drops.',
      insteadOf: {
        alternative: 'the default',
        consequence: 'is a fair balance for most scenes.',
      },
    },
    {
      tdName: 'envlightmaprotate',
      label: 'Environment Map Rotate',
      visualEffect: 'Spins the environment around the scene, moving where bright areas and reflections come from.',
      oneLiner: 'Rotates the environment map.',
      whenToUse: 'Turn it until the brightest part of the HDRI lights the side of the object you want.',
      insteadOf: {
        alternative: 'rotating the object',
        consequence: 'changes the composition as well as the lighting.',
      },
    },
  ],
}

export default environmentlightCOMP
