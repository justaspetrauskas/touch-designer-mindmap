import type { Operator } from '@/content/types'

const pbrMAT: Operator<'pbrMAT'> = {
  tdType: 'pbrMAT',
  family: 'mat',
  label: 'PBR MAT',
  docsUrl: 'https://docs.derivative.ca/PBR_MAT',
  oneLiner: 'A physically based material: colour, roughness, metalness and texture maps that react to light realistically.',
  whenToUse: 'Use it for realistic 3D surfaces, and when a height map should displace the geometry.',
  insteadOf: {
    alternative: 'a Phong MAT',
    consequence: 'is simpler and lighter, but it has no height map displacement and its reflections look less realistic.',
  },
  parameters: [
    {
      tdName: 'emit',
      label: 'Emit',
      visualEffect: 'Makes the surface glow with this colour, even in darkness. White lets an Emit Map show at full strength.',
      oneLiner: 'The colour the material gives off by itself, regardless of lights.',
      whenToUse: 'Set it to white with an Emit Map so a texture\'s own colours show, as the 3D build does.',
      insteadOf: {
        alternative: 'leaving it black',
        consequence: 'makes the surface rely entirely on lights, so dark lighting hides the texture.',
      },
    },
    {
      tdName: 'basecolormap',
      label: 'Base Color Map',
      visualEffect: 'Paints the surface with the chosen image.',
      oneLiner: 'A TOP image used as the surface\'s main colour.',
      whenToUse: 'Point it at your texture, like the 2D build\'s output in the 3D build. The geometry needs texture coordinates.',
      insteadOf: {
        alternative: 'only the flat Base Color',
        consequence: 'gives the surface one uniform colour.',
      },
    },
    {
      tdName: 'normalmap',
      label: 'Normal Map (Bump)',
      visualEffect: 'Makes light catch small bumps and ridges without moving the geometry.',
      oneLiner: 'A TOP normal map that fakes surface detail in the lighting.',
      whenToUse: 'Use it for fine detail. It needs tangents from an Attribute Create SOP.',
      insteadOf: {
        alternative: 'a height map with displacement',
        consequence: 'actually moves the surface, so the outline changes too, not just the lighting.',
      },
    },
    {
      tdName: 'heightmapenable',
      label: 'Enable Height Map',
      visualEffect: 'Turns on height mapping. Height Map and Displace Vertices do nothing while this is off.',
      oneLiner: 'Switches height mapping on.',
      whenToUse: 'Turn it on before using a height map for parallax or displacement.',
      insteadOf: {
        alternative: 'leaving it off',
        consequence: 'ignores the height map completely.',
      },
    },
    {
      tdName: 'heightmap',
      label: 'Height Map',
      visualEffect: 'Bright parts of the image push the surface out, dark parts stay back.',
      oneLiner: 'A greyscale TOP describing how high each point of the surface is.',
      whenToUse: 'Point it at a greyscale image such as noise, like the stepped height map in the 3D build.',
      insteadOf: {
        alternative: 'a colour image',
        consequence: 'uses only one channel\'s brightness, which may not be what you expect.',
      },
    },
    {
      tdName: 'displaceverts',
      label: 'Displace Vertices',
      visualEffect: 'The geometry\'s points really move up and down with the height map, so the outline changes.',
      oneLiner: 'Moves the geometry\'s points by the height map (true displacement).',
      whenToUse: 'Turn it on for real 3D relief, like the terraces in the 3D build. Needs Enable Height Map, and enough points in the geometry.',
      insteadOf: {
        alternative: 'leaving it off',
        consequence: 'only fakes depth with parallax, so the edges stay flat.',
      },
    },
    {
      tdName: 'displacescale',
      label: 'Displace Scale',
      visualEffect: 'Higher values push the surface further. Too high and it tears into spikes.',
      oneLiner: 'How far the height map moves the points.',
      whenToUse: 'Start small (the 3D build uses 0.15 on a 1-unit grid) and raise it slowly.',
      insteadOf: {
        alternative: 'raising the noise\'s Amplitude',
        consequence: 'also deepens the relief, and is the better control to drive from audio.',
      },
    },
    {
      tdName: 'emitmap',
      label: 'Emit Map',
      visualEffect: 'Makes parts of the surface glow with the image\'s colours.',
      oneLiner: 'A TOP image multiplied with the Emit colour.',
      whenToUse: 'Use the same texture as the Base Color Map so its colours stay vivid even in shadow.',
      insteadOf: {
        alternative: 'lighting the texture only through Base Color Map',
        consequence: 'makes shaded areas go dark, losing the texture\'s colours.',
      },
    },
  ],
}

export default pbrMAT
