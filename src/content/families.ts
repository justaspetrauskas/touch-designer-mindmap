import type { Family } from '@/content/types'

export const families: Family[] = [
  {
    id: 'top',
    label: 'TOP',
    fullName: 'Texture Operators',
    oneLiner: 'Make and change 2D images on the graphics card: generate, layer, colour-correct and blur pictures.',
  },
  {
    id: 'chop',
    label: 'CHOP',
    fullName: 'Channel Operators',
    oneLiner: 'Work with numbers that change over time, like audio, mouse movement, sensors or a slow wobble.',
  },
  {
    id: 'sop',
    label: 'SOP',
    fullName: 'Surface Operators',
    oneLiner: 'Build and reshape 3D geometry (points, lines, surfaces) on the CPU. Easy to use, slower at high detail.',
  },
  {
    id: 'pop',
    label: 'POP',
    fullName: 'Point Operators',
    oneLiner: 'Build and reshape 3D geometry on the graphics card, so you can move millions of points in real time.',
  },
  {
    id: 'dat',
    label: 'DAT',
    fullName: 'Data Operators',
    oneLiner: 'Hold text, tables and Python scripts: the data and logic behind a project.',
  },
  {
    id: 'mat',
    label: 'MAT',
    fullName: 'Material Operators',
    oneLiner: 'Describe how a 3D surface looks when rendered: its colour, shine and texture maps.',
  },
  {
    id: 'comp',
    label: 'COMP',
    fullName: 'Components',
    oneLiner: 'Containers that hold other operators, including 3D objects, cameras, lights and interface panels.',
  },
]
