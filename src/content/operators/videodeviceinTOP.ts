import type { Operator } from '@/content/types'

const videodeviceinTOP: Operator<'videodeviceinTOP'> = {
  tdType: 'videodeviceinTOP',
  family: 'top',
  label: 'Video Device In TOP',
  docsUrl: 'https://docs.derivative.ca/Video_Device_In_TOP',
  oneLiner: 'Brings in live video from a camera or capture card.',
  whenToUse: 'Use it for anything that reacts to people in front of the screen: webcams, capture cards, video mixers.',
  insteadOf: {
    alternative: 'a Movie File In TOP',
    consequence: 'plays a recorded clip instead, which is easier to rehearse with and works with no camera attached.',
  },
  parameters: [
    {
      tdName: 'active',
      label: 'Active',
      visualEffect: 'On, the live camera image comes through. Off, the image freezes and the camera is released.',
      oneLiner: 'Starts or stops capturing from the device.',
      whenToUse: 'Turn it off when you aren\'t using the camera, so other apps can use it and the camera light goes out.',
      insteadOf: {
        alternative: 'deleting the operator',
        consequence: 'also releases the camera, but you\'d have to set the device up again.',
      },
    },
    {
      tdName: 'driver',
      label: 'Driver',
      visualEffect: 'Changes which system TouchDesigner uses to talk to the camera; the image itself looks the same.',
      oneLiner: 'The video library used to reach the device, from the operating system\'s default to specific capture-card drivers.',
      whenToUse: 'Leave the default for webcams. Pick a capture card\'s own driver for professional video inputs.',
      insteadOf: {
        alternative: 'the default driver',
        consequence: 'works for almost every webcam.',
      },
    },
    {
      tdName: 'device',
      label: 'Device',
      visualEffect: 'Switches between the cameras connected to this computer.',
      oneLiner: 'Which camera or capture input to use. The list depends on what\'s connected to your computer.',
      whenToUse: 'Pick your webcam. A project moved to another computer will need this set again.',
      insteadOf: {
        alternative: 'a Movie File In TOP',
        consequence: 'plays a recorded clip instead, which works on any computer, with or without a camera.',
      },
    },
  ],
}

export default videodeviceinTOP
