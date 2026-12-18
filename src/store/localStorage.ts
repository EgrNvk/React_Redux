const KEY = 'station-state'

export const loadState = (): unknown => {
  try {
    const saved = localStorage.getItem(KEY)
    return saved ? JSON.parse(saved) : undefined
  } catch {
    return undefined
  }
}

export const saveState = (state: unknown) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    return
  }
}