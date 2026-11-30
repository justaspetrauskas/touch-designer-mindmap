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
  parameters: [
    {
      tdName: 'source',
      label: 'Source',
      visualEffect: 'Changes which part of the image is read as height, so different features turn into bumps.',
      oneLiner: 'How the input is turned into height before slopes are measured.',
      whenToUse: 'Leave the default for greyscale height maps like noise. Change it when using a colour image as the source.',
      insteadOf: {
        alternative: 'converting the image to greyscale first with a Level TOP',
        consequence: 'gives you explicit control over which brightness becomes height.',
      },
    },
    {
      tdName: 'method',
      label: 'Method',
      visualEffect: 'Changes how sharp or soft the bumps look, by sampling fewer or more neighbouring pixels.',
      oneLiner: 'Which neighbouring pixels are used to measure the slope at each pixel.',
      whenToUse: 'Try the options when edges look too blocky or too blurred.',
      insteadOf: {
        alternative: 'blurring the height map first',
        consequence: 'softens all the bumps, which can lose fine detail.',
      },
    },
    {
      tdName: 'offset',
      label: 'Sample Step',
      visualEffect: 'Larger steps make broader, softer bumps. Small steps pick up fine detail and noise.',
      oneLiner: 'How far away, in pixels, the neighbours are when measuring slope.',
      whenToUse: 'Raise it if the result looks grainy, lower it for crisp detail.',
      insteadOf: {
        alternative: 'lowering the height map\'s resolution',
        consequence: 'also softens detail, but makes the whole map blurrier.',
      },
    },
    {
      tdName: 'heightmap',
      label: 'Heightmap in Alpha Channel',
      visualEffect: 'Puts the original height into the alpha channel alongside the normals.',
      oneLiner: 'Stores the height map in the output\'s alpha channel.',
      whenToUse: 'Turn it on when one image should carry both normals and height to a material.',
      insteadOf: {
        alternative: 'passing the height map separately',
        consequence: 'is clearer, and is what the 3D build does with its separate height map.',
      },
    },
  ],
}

export default normalmapTOP
