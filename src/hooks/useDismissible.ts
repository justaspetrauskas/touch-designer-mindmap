import { useState } from 'react'

export function useDismissible(key: string) {
  const [dismissedKey, setDismissedKey] = useState<string | null>(null)
  return { dismissed: dismissedKey === key, dismiss: () => setDismissedKey(key) }
}
