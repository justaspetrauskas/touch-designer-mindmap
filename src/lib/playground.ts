import { playgroundControls, playgroundParAliases, type PlaygroundControlId } from '@/constants/playground'

const controlIds = new Set<string>(playgroundControls.map((control) => control.id))

export function isPlaygroundControl(id: string): id is PlaygroundControlId {
  return controlIds.has(id)
}

export function controlForPar(tdName: string): PlaygroundControlId | undefined {
  return playgroundParAliases[tdName] ?? (isPlaygroundControl(tdName) ? tdName : undefined)
}
