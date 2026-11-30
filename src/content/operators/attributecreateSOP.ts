import type { Operator } from '@/content/types'

const attributecreateSOP: Operator<'attributecreateSOP'> = {
  tdType: 'attributecreateSOP',
  family: 'sop',
  label: 'Attribute Create SOP',
  docsUrl: 'https://docs.derivative.ca/Attribute_Create_SOP',
  oneLiner: 'Adds extra data to geometry, such as normals and tangents: which way each point faces, and which way the surface runs across it.',
  whenToUse: 'Add it before a material that uses normal maps or displacement. The PBR MAT needs normals and tangents to bend the surface.',
  insteadOf: {
    alternative: 'skipping it',
    consequence: 'the normal map and displacement silently do nothing.',
  },
  parameters: [
    {
      tdName: 'compnml',
      label: 'Compute Normals',
      visualEffect: 'Gives each point a direction it faces, so lighting and displacement know which way is \'out\'.',
      oneLiner: 'Adds normals: which way the surface faces at each point.',
      whenToUse: 'Turn it on before any lit material that displaces or bump-maps the surface.',
      insteadOf: {
        alternative: 'leaving it off',
        consequence: 'can leave displacement with no direction to push in, so the surface stays flat.',
      },
    },
    {
      tdName: 'comptang',
      label: 'Compute Tangents',
      visualEffect: 'Lets normal maps and displacement read correctly across the surface.',
      oneLiner: 'Adds tangents: which way the surface runs across each point, needed for normal maps.',
      whenToUse: 'Turn it on whenever a material uses a normal map or height map. The PBR MAT needs it for both.',
      insteadOf: {
        alternative: 'leaving it off',
        consequence: 'makes the normal map and displacement silently do nothing.',
      },
    },
    {
      tdName: 'mikktspace',
      label: 'Use MikkTSpace',
      visualEffect: 'Can remove visible seams in normal-mapped lighting, at some extra cost.',
      oneLiner: 'Calculates tangents with the MikkTSpace standard that most 3D software uses.',
      whenToUse: 'Turn it on if you see seams in lighting on a normal-mapped model, especially one from other 3D software.',
      insteadOf: {
        alternative: 'the default tangents',
        consequence: 'are faster and fine for simple shapes like a grid.',
      },
    },
  ],
}

export default attributecreateSOP
