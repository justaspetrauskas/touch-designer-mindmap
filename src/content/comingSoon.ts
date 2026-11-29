import type { ComingSoonTopic } from '@/content/types'

export const comingSoon: ComingSoonTopic[] = [
  {
    id: 'soon:audio-reactivity',
    label: 'Audio reactivity',
    willCover: [
      'Getting sound in with Audio File In and Audio Device In',
      'Splitting bass from highs with Audio Spectrum and Analyze',
      'Smoothing with Lag so visuals don\'t flicker',
      'Remapping levels with Math to drive any parameter',
    ],
  },
  {
    id: 'soon:feedback',
    label: 'Feedback loops',
    willCover: [
      'How the Feedback TOP reuses the previous frame',
      'Trails, echoes and smearing',
      'Keeping a loop from blowing out to white',
    ],
  },
  {
    id: 'soon:instancing',
    label: 'Instancing',
    willCover: [
      'Drawing thousands of copies from one Geometry COMP',
      'Driving position, scale and colour from CHOPs or TOPs',
      'Why instancing is faster than copying geometry',
    ],
  },
  {
    id: 'soon:3d-scene',
    label: '3D scene basics',
    willCover: [
      'Geometry, Camera and Light COMPs',
      'Materials and the Render TOP',
      'Post-processing a render with TOPs',
    ],
  },
]
