import type { Operator } from '@/content/types'

const pointgeneratorPOP: Operator<'pointgeneratorPOP'> = {
  tdType: 'pointgeneratorPOP',
  family: 'pop',
  label: 'Point Generator POP',
  docsUrl: 'https://docs.derivative.ca/Point_Generator_POP',
  oneLiner: 'Scatters a chosen number of points inside or on the surface of a shape, on the graphics card.',
  whenToUse: 'Use it as the start of a point cloud or particle look: thousands of points on a sphere, box or torus.',
  insteadOf: {
    alternative: 'a Sphere POP',
    consequence: 'gives a neat, regular surface of points instead of a random scatter.',
  },
  parameters: [
    {
      tdName: 'shape',
      label: 'Shape',
      visualEffect: 'Changes the overall form of the cloud: sphere, box, torus, tube, rectangle or circle.',
      oneLiner: 'The shape the points are scattered in or on.',
      whenToUse: 'Start with Sphere for a planet-like cloud.',
      insteadOf: {
        alternative: 'a Sphere POP',
        consequence: 'places points in a regular pattern instead of a random scatter.',
      },
    },
    {
      tdName: 'numpoints',
      label: 'Number of Points',
      visualEffect: 'More points make a denser, finer cloud.',
      oneLiner: 'How many points are created.',
      whenToUse: 'Tens of thousands run smoothly on the graphics card, like 20,000 in the particles project.',
      insteadOf: {
        alternative: 'a SOP-based point cloud',
        consequence: 'slows down long before it reaches these counts.',
      },
    },
    {
      tdName: 'distribution',
      label: 'Distribution',
      visualEffect: 'Volume fills the whole shape; Surface puts points only on its skin.',
      oneLiner: 'Whether points fill the shape or sit on its surface.',
      whenToUse: 'Use Surface for a crisp shell that noise can roughen, as the particles project does.',
      insteadOf: {
        alternative: 'Volume',
        consequence: 'fills the inside too, so the cloud looks like a fuzzy ball.',
      },
    },
    {
      tdName: 'seed',
      label: 'Seed',
      visualEffect: 'Gives a different random scatter of the same shape.',
      oneLiner: 'Picks which random arrangement you get.',
      whenToUse: 'Change it if the scatter has a clump you don\'t like.',
      insteadOf: {
        alternative: 'animating Seed',
        consequence: 'makes every point jump each frame, which looks like static.',
      },
    },
    {
      tdName: 'size',
      label: 'Size',
      visualEffect: 'Scales the shape for box-like shapes.',
      oneLiner: 'The width, height and depth of the shape.',
      whenToUse: 'Use it with Box or Rectangle shapes. Round shapes use Radius instead.',
      insteadOf: { none: 'It only applies to box-like shapes.' },
    },
    {
      tdName: 'radius',
      label: 'Radius',
      visualEffect: 'Makes a round cloud bigger or smaller.',
      oneLiner: 'The radius of round shapes.',
      whenToUse: 'Use it with Sphere, Torus, Tube and Circle shapes.',
      insteadOf: {
        alternative: 'scaling the Geometry COMP',
        consequence: 'also resizes it, but changes how far the noise moves the points relative to the shape.',
      },
    },
  ],
}

export default pointgeneratorPOP
