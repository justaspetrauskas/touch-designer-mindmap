import type { Operator } from '@/content/types'

const normalmapTOP: Operator<'normalmapTOP'> = {
  tdType: 'normalmapTOP',
  family: 'top',
  label: 'Normal Map TOP',
  docsUrl: 'https://docs.derivative.ca/Normal_Map_TOP',
  oneLiner: 'Turns a greyscale height image into a normal map: colours that tell a material which way each point of the surface faces.',
  whenToUse: 'Use it to make a surface catch light as if it had bumps, from the same noise you use as a height map.',
  insteadOf: {
    alternative: 'a height map with displacement',
    consequence: 'actually moves the geometry. A normal map only changes the lighting, so edges and outlines stay flat.',
  },
}

export default normalmapTOP
