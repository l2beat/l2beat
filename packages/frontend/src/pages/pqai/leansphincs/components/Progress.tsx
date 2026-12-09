import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react'

/** How many quizzes the reader passed, kept in this browser only. */
const STORAGE_KEY = 'pqai.leansphincs.passed'
const UNLOCK_KEY = 'pqai.leansphincs.unlockedAll'

interface ProgressValue {
  /** Quizzes passed, so levels `1` to `passed + 1` are open. */
  passed: number
  /** Reader chose to open every level without completing quizzes first. */
  unlockedAll: boolean
  pass: (level: number) => void
  setUnlockedAll: (unlocked: boolean) => void
  reset: () => void
  /** Rises on every reset, so quizzes keyed on it start over too. */
  generation: number
}

const ProgressContext = createContext<ProgressValue>({
  passed: 0,
  unlockedAll: false,
  pass: () => {},
  setUnlockedAll: () => {},
  reset: () => {},
  generation: 0,
})

function readPassed(levels: number) {
  try {
    const value = Number(window.localStorage.getItem(STORAGE_KEY))
    return Number.isInteger(value) ? Math.min(Math.max(value, 0), levels) : 0
  } catch {
    return 0
  }
}

function readUnlockedAll() {
  try {
    return window.localStorage.getItem(UNLOCK_KEY) === '1'
  } catch {
    return false
  }
}

function writePassed(passed: number) {
  try {
    window.localStorage.setItem(STORAGE_KEY, String(passed))
  } catch {
    // Without storage the progress lasts until the page reloads.
  }
}

function writeUnlockedAll(unlocked: boolean) {
  try {
    window.localStorage.setItem(UNLOCK_KEY, unlocked ? '1' : '0')
  } catch {
    // Without storage the preference lasts until the page reloads.
  }
}

/**
 * The server renders the first level only. After hydration the levels the
 * reader opened before come back, and a link to one of them scrolls to it.
 */
export function ProgressProvider({
  levels,
  children,
}: {
  levels: number
  children: ReactNode
}) {
  const [passed, setPassed] = useState(0)
  const [unlockedAll, setUnlockedAllState] = useState(false)
  const [generation, setGeneration] = useState(0)

  useEffect(() => {
    const storedPassed = readPassed(levels)
    const storedUnlocked = readUnlockedAll()
    setPassed(storedPassed)
    setUnlockedAllState(storedUnlocked)
    const hash = window.location.hash.slice(1)
    if ((storedPassed > 0 || storedUnlocked) && hash) {
      requestAnimationFrame(() =>
        document.getElementById(hash)?.scrollIntoView(),
      )
    }
  }, [levels])

  const pass = useCallback((level: number) => {
    setPassed((current) => {
      const next = Math.max(current, level)
      writePassed(next)
      return next
    })
  }, [])

  const setUnlockedAll = useCallback((unlocked: boolean) => {
    writeUnlockedAll(unlocked)
    setUnlockedAllState(unlocked)
  }, [])

  const reset = useCallback(() => {
    writePassed(0)
    writeUnlockedAll(false)
    setPassed(0)
    setUnlockedAllState(false)
    setGeneration((g) => g + 1)
  }, [])

  return (
    <ProgressContext.Provider
      value={{ passed, unlockedAll, pass, setUnlockedAll, reset, generation }}
    >
      {children}
    </ProgressContext.Provider>
  )
}

export function useProgress() {
  return useContext(ProgressContext)
}
