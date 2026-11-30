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
}

export default attributecreateSOP
