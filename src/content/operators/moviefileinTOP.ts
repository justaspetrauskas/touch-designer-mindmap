import type { Operator } from '@/content/types'

const moviefileinTOP: Operator<'moviefileinTOP'> = {
  tdType: 'moviefileinTOP',
  family: 'top',
  label: 'Movie File In TOP',
  docsUrl: 'https://docs.derivative.ca/Movie_File_In_TOP',
  oneLiner: 'Loads an image or video file from disk.',
  whenToUse: 'Use it to bring in photos, videos or the HDRI environment images (360° photos that store real-world light) that an Environment Light uses for reflections.',
  insteadOf: {
    alternative: 'a Video Device In TOP',
    consequence: 'takes a live camera feed instead of a file.',
  },
}

export default moviefileinTOP
