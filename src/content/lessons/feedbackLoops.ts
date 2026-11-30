import type { Lesson } from '@/content/types'

const feedbackLoops: Lesson = {
  id: 'feedback-loops',
  title: 'Feedback loops: the image remembers',
  operator: 'op:feedbackTOP',
  concept: [
    'A feedback loop takes last frame\'s image, changes it a little, and combines it with the new frame. Repeat that sixty times a second and anything moving leaves trails, echoes or smears behind it.',
    'TouchDesigner can\'t wire a TOP back into its own chain, because that would be a loop with no start. The Feedback TOP solves it: it outputs the previous frame of a Target TOP you choose, usually the last operator of the loop.',
    'Two small numbers decide the look. A slight transform (scale up 1%, rotate under a degree) makes the trails drift and swirl. A fade just below 1 makes old frames die away. At 1 or above, nothing ever fades and the image fills up to white.',
  ],
  builds: [
    {
      id: 'trails',
      title: 'Swirling trails',
      result: 'A dot wandering the frame, leaving a swirling, fading trail. The real thing moves and keeps building; this is one frame.',
      resultImage: '/images/builds/feedback-trails.webp',
      steps: [
        {
          id: 'circle1',
          operator: 'op:circleTOP',
          name: 'circle1',
          inputs: [],
          why: 'The fresh image each frame: a small white dot that wanders, driven by sine and cosine expressions on its centre.',
          settings: [
            { par: 'radius', value: '0.06, 0.06' },
            { par: 'centerx', value: 'math.sin(absTime.seconds * 1.3) * 0.3' },
            { par: 'centery', value: 'math.cos(absTime.seconds * 0.9) * 0.3' },
            { par: 'outputresolution', value: 'Custom Resolution' },
            { par: 'resolution', value: '1080, 1080' },
          ],
        },
        {
          id: 'feedback1',
          operator: 'op:feedbackTOP',
          name: 'feedback1',
          inputs: ['circle1'],
          why: 'Hands over last frame\'s comp1. Its wired input (the circle) is only the starting image; the loop comes from Target TOP, so there\'s no backwards wire.',
          settings: [{ par: 'top', value: 'comp1' }],
        },
        {
          id: 'transform1',
          operator: 'op:transformTOP',
          name: 'transform1',
          inputs: ['feedback1'],
          why: 'Scales the old frame up by 1% and turns it slightly, so each echo drifts outwards and swirls.',
          settings: [
            { par: 's', value: '1.01, 1.01' },
            { par: 'rotate', value: '0.6' },
          ],
        },
        {
          id: 'fade',
          operator: 'op:levelTOP',
          name: 'fade',
          inputs: ['transform1'],
          why: 'Darkens the old frame a little every time around, so trails fade out instead of piling up.',
          settings: [{ par: 'brightness1', value: '0.97' }],
        },
        {
          id: 'comp1',
          operator: 'op:compositeTOP',
          name: 'comp1',
          inputs: ['circle1', 'fade'],
          why: 'Adds the fresh dot on top of the faded past. This is the Target TOP the Feedback TOP reads next frame, which closes the loop.',
          settings: [{ par: 'operand', value: 'Add' }],
        },
        {
          id: 'out1',
          operator: 'op:outTOP',
          name: 'out1',
          inputs: ['comp1'],
          why: 'The finished loop. Change the scale, rotate or fade and watch the trails change shape.',
          settings: [],
        },
      ],
    },
  ],
  swaps: [
    {
      choice: 'Fade just below 1 (0.97)',
      alternative: 'Fade at 1 or above',
      consequence: 'Nothing ever dies away, so the trails pile up until the whole image is white.',
      related: ['op:levelTOP', 'par:levelTOP.brightness1'],
    },
    {
      choice: 'Target TOP set to the end of the loop',
      alternative: 'Trying to wire comp1 back into the chain',
      consequence: 'TouchDesigner can\'t resolve a loop with no start. The Feedback TOP\'s Target TOP is how the loop is closed.',
      related: ['op:feedbackTOP', 'par:feedbackTOP.top'],
    },
    {
      choice: 'A slight transform in the loop',
      alternative: 'No transform',
      consequence: 'Echoes stack exactly on top of each other, so you see a smear along the dot\'s path but no drift or swirl.',
      related: ['op:transformTOP', 'par:transformTOP.s'],
    },
    {
      choice: 'A black background behind the dot',
      alternative: 'A grey background',
      consequence: 'With Add, the grey is added every frame, so the whole image brightens to white within seconds.',
      related: ['par:circleTOP.bgcolor', 'par:compositeTOP.operand'],
    },
  ],
  further: [
    { label: 'Audio reactivity: drive the scale or fade from the bass', target: { node: 'topic:audio-reactivity' } },
    { label: 'The Noise lesson', target: { lesson: 'noise' } },
  ],
}

export default feedbackLoops
