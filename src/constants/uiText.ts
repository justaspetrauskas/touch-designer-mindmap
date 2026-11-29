export const uiText = {
  appTitle: 'TouchDesigner Mind Map',
  mapLabel: 'Mind map',
  panelLabel: 'Details',
  closePanel: 'Close details',
  dismissNotice: 'Dismiss notice',
  unknownLink: (values: string[]) =>
    `Couldn't find ${values.map((value) => `"${value}"`).join(', ')}, so you're back at the start.`,
} as const
