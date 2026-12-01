import type { Goal } from '@/content/types'

const kaleidoscope: Goal = {
  id: 'kaleidoscope',
  title: 'Generative kaleidoscope: symmetry from noise',
  summary:
    'A slowly turning, four-way symmetrical pattern that never repeats, made only from 2D image operators. Colourful noise feeds a spinning feedback loop, and a Mirror TOP folds the result into symmetry.',
  path: [
    {
      node: 'op:noiseTOP',
      why: 'Colourful noise (Monochrome off, Period 0.8, Translate Z moving with time) is the raw material.',
    },
    {
      node: 'op:feedbackTOP',
      why: 'Hands over last frame\'s blend so the pattern builds on itself. Its Target TOP is the Composite.',
      inputs: ['op:noiseTOP'],
      references: ['op:compositeTOP'],
    },
    {
      node: 'op:transformTOP',
      why: 'Rotates the old frame 1.5 degrees and shrinks it slightly (0.99) each time round, so colour spirals inwards.',
      inputs: ['op:feedbackTOP'],
    },
    {
      node: 'op:levelTOP',
      why: 'Fades the old frame (Brightness 0.9) so the spiral stays fresh instead of saturating.',
      inputs: ['op:transformTOP'],
    },
    {
      node: 'op:compositeTOP',
      why: 'Averages the new noise with the spiralling past (Average, not Add), so brightness stays even instead of climbing to white.',
      inputs: ['op:noiseTOP', 'op:levelTOP'],
    },
    {
      node: 'op:mirrorTOP',
      why: 'Folds the image into symmetry. Applied after the loop, so the feedback itself stays free-flowing.',
      inputs: ['op:compositeTOP'],
    },
    {
      node: 'par:mirrorTOP.flipx',
      why: 'Left–right reflection.',
    },
    {
      node: 'par:mirrorTOP.flipy',
      why: 'Top–bottom reflection. Together with Flip X you get four-way symmetry.',
    },
  ],
  builds: [
    { lesson: 'feedback-loops', build: 'trails' },
    { lesson: 'noise', build: 'texture-2d' },
  ],
  result: 'A four-way symmetrical field of swirling colour. The real thing turns and evolves; this is one frame.',
  resultImage: '/images/goals/kaleidoscope.webp',
}

export default kaleidoscope
