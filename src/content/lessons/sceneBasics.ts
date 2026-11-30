import type { Lesson } from '@/content/types'

const sceneBasics: Lesson = {
  id: 'scene-basics',
  title: '3D scene basics: five pieces',
  operator: 'op:renderTOP',
  concept: [
    'Every 3D image in TouchDesigner needs the same five pieces: geometry (the shape), a material (how its surface looks), a camera (where you look from), a light (so the surface has light and shade), and a Render TOP that turns the scene into an image.',
    'The geometry itself is a SOP, but it only appears in a scene once it sits inside a Geometry COMP. The COMP is what you move, rotate and give a material. The Render TOP then lists which geometry, camera and lights to use.',
    'Once the scene is an image, it\'s a TOP like any other: you can blur it, layer it, feed it back or key it, which is how the 3D build in the Noise lesson finishes.',
  ],
  builds: [
    {
      id: 'lit-box',
      title: 'A lit, turning box',
      result: 'An orange-red box, lit from one side, slowly turning. The real thing rotates; this is one frame.',
      resultImage: '/images/builds/lit-box.webp',
      steps: [
        {
          id: 'box1',
          operator: 'op:boxSOP',
          name: 'box1',
          inputs: [],
          why: 'The shape. On its own a SOP isn\'t drawn in a render: it has to be inside a Geometry COMP.',
          settings: [{ par: 'size', value: '1, 1, 1' }],
        },
        {
          id: 'pbr1',
          operator: 'op:pbrMAT',
          name: 'pbr1',
          inputs: [],
          why: 'How the surface looks. Metallic must come down from its default of 1, or the box renders almost black with only one light.',
          settings: [
            { par: 'basecolor', value: '0.9, 0.35, 0.25' },
            { par: 'metallic', value: '0' },
            { par: 'roughness', value: '0.35' },
          ],
        },
        {
          id: 'geo1',
          operator: 'op:geometryCOMP',
          name: 'geo1',
          inputs: ['box1', 'pbr1'],
          why: 'Puts the box in the scene (a Select SOP inside points at box1), applies the material, and turns it slowly with an expression.',
          settings: [
            { par: 'material', value: 'pbr1' },
            { par: 'rx', value: '20' },
            { par: 'ry', value: 'absTime.seconds * 20' },
          ],
        },
        {
          id: 'cam1',
          operator: 'op:cameraCOMP',
          name: 'cam1',
          inputs: [],
          why: 'The viewpoint, pulled back so the whole box fits in the frame.',
          settings: [{ par: 'tz', value: '4' }],
        },
        {
          id: 'light1',
          operator: 'op:lightCOMP',
          name: 'light1',
          inputs: [],
          why: 'A light above and to the side, aimed at the box with Look At so the box always has a lit side and a shadow side.',
          settings: [
            { par: 'tx', value: '2' },
            { par: 'ty', value: '3' },
            { par: 'tz', value: '4' },
            { par: 'lookat', value: 'geo1' },
            { par: 'dimmer', value: '3' },
          ],
        },
        {
          id: 'render1',
          operator: 'op:renderTOP',
          name: 'render1',
          inputs: ['geo1', 'cam1', 'light1'],
          why: 'Turns the scene into an image, using the geometry, camera and light it lists.',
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
          why: 'The finished image. From here it\'s a TOP like any other.',
          settings: [],
        },
      ],
    },
  ],
  swaps: [
    {
      choice: 'Metallic 0 for a painted look',
      alternative: 'The default Metallic of 1',
      consequence: 'A metal surface mostly shows reflections. With only a point light and no environment, the box renders almost black. Found while testing this build.',
      related: ['par:pbrMAT.metallic', 'op:environmentlightCOMP'],
    },
    {
      choice: 'A Box SOP inside a Geometry COMP',
      alternative: 'A Box SOP on its own',
      consequence: 'Nothing appears in the render. Only Geometry COMPs are drawn, so the SOP has to be inside one.',
      related: ['op:geometryCOMP', 'par:renderTOP.geometry'],
    },
    {
      choice: 'A light listed in the Render TOP',
      alternative: 'No lights listed',
      consequence: 'Lit materials like the PBR MAT have nothing to respond to and render black.',
      related: ['par:renderTOP.lights', 'op:lightCOMP'],
    },
    {
      choice: 'Aiming the light with Look At',
      alternative: 'Rotating the light by hand',
      consequence: 'Works until the box or light moves; then the lit side drifts away and needs re-aiming.',
      related: ['par:lightCOMP.lookat'],
    },
  ],
  further: [
    { label: 'Instancing: draw thousands of boxes', target: { node: 'topic:instancing' } },
    { label: 'The 3D displacement build in the Noise lesson', target: { lesson: 'noise', build: 'displacement-3d' } },
  ],
}

export default sceneBasics
