import type { Goal } from '@/content/types'

const webcamTrails: Goal = {
  id: 'webcam-trails',
  title: 'Webcam feedback trails: your movement leaves ghosts',
  summary:
    'Your outline, traced in light, leaves fading trails as you move. It\'s the feedback lesson\'s loop with a camera as the source, and an edge effect so only outlines trail instead of the whole picture smearing.',
  path: [
    {
      node: 'op:videodeviceinTOP',
      why: 'Your webcam. Pick it in Device. No camera, or rehearsing? Use a Movie File In TOP with any video in its place: the result image here was made that way, with a nature clip that ships with TouchDesigner.',
    },
    {
      node: 'op:edgeTOP',
      why: 'Keeps only outlines (Strength 3), so the loop carries thin lines instead of the full picture, which would just smear to grey.',
      inputs: ['op:videodeviceinTOP'],
    },
    {
      node: 'op:feedbackTOP',
      why: 'Hands over last frame\'s result. Its Target TOP is the Composite at the end of the loop; its input is only the starting image.',
      inputs: ['op:edgeTOP'],
      references: ['op:compositeTOP'],
    },
    {
      node: 'op:transformTOP',
      why: 'Scales the old frame up by half a percent (1.005), so trails drift gently outwards.',
      inputs: ['op:feedbackTOP'],
    },
    {
      node: 'op:levelTOP',
      why: 'Fades the old frame (Brightness 0.95) so trails die away within a second or two.',
      inputs: ['op:transformTOP'],
    },
    {
      node: 'op:compositeTOP',
      why: 'Adds the fresh outlines on top of the faded trails. This is the Feedback TOP\'s Target TOP, which closes the loop.',
      inputs: ['op:edgeTOP', 'op:levelTOP'],
    },
    {
      node: 'par:compositeTOP.operand',
      why: 'Add, so outlines glow and overlap brightly. With Over, each new frame would hide the trails behind it.',
    },
  ],
  builds: [{ lesson: 'feedback-loops', build: 'trails' }],
  result: 'Glowing outlines with fading trails, made from a bundled nature video standing in for a webcam. The real thing moves with you; this is one frame.',
  resultImage: '/images/goals/webcam-trails.webp',
}

export default webcamTrails
