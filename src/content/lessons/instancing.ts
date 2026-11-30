import type { Lesson } from '@/content/types'

const instancing: Lesson = {
  id: 'instancing',
  title: 'Instancing: one shape, thousands of copies',
  operator: 'op:geometryCOMP',
  concept: [
    'Instancing draws one piece of geometry many times, once per row of some data. The graphics card does the copying, so thousands of copies stay fast, where building real copies on the CPU would crawl.',
    'Each copy\'s position, rotation, scale and colour can come from data: a CHOP\'s samples, a SOP\'s points or a TOP\'s pixels. Each attribute can even come from a different operator, so one thing decides where copies go and another decides how big they are.',
    'This build places a box on every point of a grid, then sizes each box from a noise image with one pixel per box. Animate the noise and the whole field ripples.',
  ],
  builds: [
    {
      id: 'box-field',
      title: 'A field of boxes',
      result: 'A 24 × 24 field of boxes whose heights follow a moving noise pattern. The real thing ripples; this is one frame.',
      resultImage: '/images/builds/instanced-field.webp',
      steps: [
        {
          id: 'grid1',
          operator: 'op:gridSOP',
          name: 'grid1',
          inputs: [],
          why: 'Not drawn itself. Its 576 points are where the boxes will go.',
          settings: [
            { par: 'orient', value: 'ZX Plane' },
            { par: 'size', value: '4, 4' },
            { par: 'rows', value: '24' },
            { par: 'cols', value: '24' },
          ],
        },
        {
          id: 'heights',
          operator: 'op:noiseTOP',
          name: 'heights',
          inputs: [],
          why: 'A tiny 24 × 24 noise image: one pixel per box. Its brightness will become each box\'s height.',
          settings: [
            { par: 'period', value: '0.6' },
            { par: 'tz', value: 'absTime.seconds/8' },
            { par: 'outputresolution', value: 'Custom Resolution' },
            { par: 'resolution', value: '24, 24' },
          ],
        },
        {
          id: 'box1',
          operator: 'op:boxSOP',
          name: 'box1',
          inputs: [],
          why: 'The one shape that gets copied. Keep it small and simple, since it\'s drawn 576 times.',
          settings: [{ par: 'size', value: '0.12, 0.12, 0.12' }],
        },
        {
          id: 'geo1',
          operator: 'op:geometryCOMP',
          name: 'geo1',
          inputs: ['box1', 'grid1', 'heights'],
          why: 'Draws box1 (via a Select SOP inside) once per grid point. Positions come from the grid, heights from the noise image.',
          settings: [
            { par: 'instancing', value: 'On' },
            { par: 'instanceop', value: 'grid1' },
            { par: 'instancetx', value: 'P(0)' },
            { par: 'instancety', value: 'P(1)' },
            { par: 'instancetz', value: 'P(2)' },
            { par: 'instancesop', value: 'heights' },
            { par: 'instancesy', value: 'r' },
          ],
        },
        {
          id: 'cam1',
          operator: 'op:cameraCOMP',
          name: 'cam1',
          inputs: [],
          why: 'Looks down across the field from the front.',
          settings: [
            { par: 'ty', value: '3' },
            { par: 'tz', value: '5' },
            { par: 'rx', value: '-32' },
          ],
        },
        {
          id: 'light1',
          operator: 'op:lightCOMP',
          name: 'light1',
          inputs: [],
          why: 'Lights the boxes from above and to the side, so their heights read clearly.',
          settings: [
            { par: 'tx', value: '2' },
            { par: 'ty', value: '4' },
            { par: 'tz', value: '3' },
          ],
        },
        {
          id: 'render1',
          operator: 'op:renderTOP',
          name: 'render1',
          inputs: ['geo1', 'cam1', 'light1'],
          why: 'Draws the field into an image.',
          settings: [
            { par: 'camera', value: 'cam1' },
            { par: 'geometry', value: 'geo1' },
            { par: 'lights', value: 'light1' },
            { par: 'resolution', value: '1080, 1080' },
          ],
          converts: { from: 'comp', to: 'top' },
        },
        {
          id: 'out1',
          operator: 'op:outTOP',
          name: 'out1',
          inputs: ['render1'],
          why: 'The finished field. Try the noise\'s Period, or a bigger grid.',
          settings: [],
        },
      ],
    },
  ],
  swaps: [
    {
      choice: 'Instancing',
      alternative: 'A Copy SOP making real copies',
      consequence: 'Every copy becomes real geometry on the CPU, so hundreds of boxes already slow the frame rate.',
      related: ['par:geometryCOMP.instancing'],
    },
    {
      choice: 'A separate Scale OP',
      alternative: 'Packing positions and sizes into one CHOP',
      consequence: 'Works, but needs extra steps to merge the grid\'s positions with the noise values in the same order.',
      related: ['par:geometryCOMP.instancesop', 'par:geometryCOMP.instanceop'],
    },
    {
      choice: 'A noise image as small as the grid (24 × 24)',
      alternative: 'A full-size 1080 × 1080 noise image',
      consequence: 'The image has far more pixels than boxes, so the sizes don\'t line up with the grid and you pay for pixels nobody uses.',
      related: ['par:noiseTOP.resolution'],
    },
    {
      choice: 'A small, simple shape',
      alternative: 'A detailed shape such as a high-resolution sphere',
      consequence: 'Every extra point is multiplied by 576 copies, so a detailed shape drops frames quickly.',
      related: ['op:boxSOP'],
    },
  ],
  further: [
    { label: 'The line build in the Noise lesson also uses instancing', target: { lesson: 'noise', build: 'line-animation' } },
    { label: 'Audio reactivity: drive the heights from the music', target: { node: 'topic:audio-reactivity' } },
    { label: '3D scene basics', target: { node: 'topic:3d-scene' } },
  ],
}

export default instancing
