import type { Operator } from '@/content/types'

const lightCOMP: Operator<'lightCOMP'> = {
  tdType: 'lightCOMP',
  family: 'comp',
  label: 'Light COMP',
  docsUrl: 'https://docs.derivative.ca/Light_COMP',
  oneLiner: 'A light for rendering: a point, cone or directional light, with optional shadows.',
  whenToUse: 'Use it for direct highlights and cast shadows that show the shape of displaced geometry.',
  insteadOf: {
    alternative: 'an Environment Light only',
    consequence: 'gives soft overall lighting and reflections, but no direct highlights or cast shadows.',
  },
  parameters: [
    {
      tdName: 't',
      label: 'Translate',
      visualEffect: 'Moves the light, which changes where highlights and shadows fall.',
      oneLiner: 'The light\'s position in X, Y and Z.',
      whenToUse: 'Move it to the side of a displaced surface to bring out its shape.',
      insteadOf: {
        alternative: 'moving the object instead',
        consequence: 'changes the composition as well as the lighting.',
      },
    },
    {
      tdName: 'r',
      label: 'Rotate',
      visualEffect: 'Turns the light. Only matters for cone and directional lights.',
      oneLiner: 'The light\'s rotation in X, Y and Z.',
      whenToUse: 'Aim a cone or directional light. Point lights shine in every direction, so rotation has no effect.',
      insteadOf: {
        alternative: 'Look At',
        consequence: 'aims the light at an object automatically.',
      },
    },
    {
      tdName: 'lookat',
      label: 'Look At',
      visualEffect: 'Keeps the light aimed at an object wherever either of them moves.',
      oneLiner: 'Another 3D component the light always points at.',
      whenToUse: 'Point it at your Geometry COMP, like geo1 in the 3D basics build, so the object is always lit from the light\'s side.',
      insteadOf: {
        alternative: 'aiming with Rotate by hand',
        consequence: 'needs adjusting every time the light or object moves.',
      },
    },
    {
      tdName: 'c',
      label: 'Light Color',
      visualEffect: 'Tints everything the light touches.',
      oneLiner: 'The colour of the light.',
      whenToUse: 'Keep it white for neutral lighting, or tint it to set a mood.',
      insteadOf: {
        alternative: 'tinting the material',
        consequence: 'changes the object\'s own colour instead of the light falling on everything.',
      },
    },
    {
      tdName: 'dimmer',
      label: 'Dimmer',
      visualEffect: 'Makes the light brighter or dimmer without changing its colour.',
      oneLiner: 'The light\'s intensity.',
      whenToUse: 'Turn it up for strong highlights, like 20 in the 3D build. A value of 0 switches the light off entirely.',
      insteadOf: {
        alternative: 'a brighter Light Color',
        consequence: 'can\'t go beyond white, while Dimmer can push past it.',
      },
    },
    {
      tdName: 'lighttype',
      label: 'Light Type',
      visualEffect: 'Point lights glow in all directions, cone lights make a spotlight, directional lights act like the sun.',
      oneLiner: 'The kind of light.',
      whenToUse: 'Use Cone for spotlights and dramatic shadows, Directional for even sunlight across a big scene.',
      insteadOf: {
        alternative: 'the default Point light',
        consequence: 'lights everything around it, with shadows that spread outwards.',
      },
    },
    {
      tdName: 'coneangle',
      label: 'Cone Angle',
      visualEffect: 'Narrows or widens the spotlight\'s beam.',
      oneLiner: 'How wide a cone light\'s beam is.',
      whenToUse: 'Use 10–40 degrees for a focused spotlight. Has no effect unless Light Type is Cone.',
      insteadOf: { none: 'It only applies to cone lights.' },
    },
    {
      tdName: 'shadowtype',
      label: 'Shadow Type',
      visualEffect: 'Turns cast shadows on, with hard or soft edges.',
      oneLiner: 'Whether the light casts shadows, and how sharp they are.',
      whenToUse: 'Use Soft, 2D Mapped for natural shadows, like the 3D build. Shadows cost rendering time.',
      insteadOf: {
        alternative: 'no shadows',
        consequence: 'renders faster but makes displaced shapes look flatter.',
      },
    },
  ],
}

export default lightCOMP
