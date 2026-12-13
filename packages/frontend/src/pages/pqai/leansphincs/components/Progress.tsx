import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'

/** Which quizzes the reader passed, kept in this browser only. */
const STORAGE_KEY = 'pqai.leansphincs.passed'
const UNLOCK_KEY = 'pqai.leansphincs.unlockedAll'

interface ProgressValue {
  /** Contiguous quizzes passed from level 1, so levels `1` to `passed + 1` are open. */
  passed: number
  /** Whether the reader specifically passed quiz `level`. */
  hasPassed: (level: number) => boolean
  /** True when any quiz has been passed. */
  hasAnyPassed: boolean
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
  hasPassed: () => false,
  hasAnyPassed: false,
  unlockedAll: false,
  pass: () => {},
  setUnlockedAll: () => {},
  reset: () => {},
  generation: 0,
})

function readPassedLevels(levels: number): number[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    // Backwards-compatible with older single-integer values ("3" -> [1, 2, 3]).
    if (/^\d+$/.test(raw)) {
      const count = Math.min(Math.max(Number(raw), 0), levels)
      return Array.from({ length: count }, (_, i) => i + 1)
    }
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return [
      ...new Set(
        parsed.filter(
          (n): n is number =>
            typeof n === 'number' &&
            Number.isInteger(n) &&
            n >= 1 &&
            n <= levels,
        ),
      ),
    ].sort((a, b) => a - b)
  } catch {
    return []
  }
}

function readUnlockedAll() {
  try {
    return window.localStorage.getItem(UNLOCK_KEY) === '1'
  } catch {
    return false
  }
}

function writePassedLevels(passedLevels: number[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(passedLevels))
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
  const [passedLevels, setPassedLevels] = useState<number[]>([])
  const [unlockedAll, setUnlockedAllState] = useState(false)
  const [generation, setGeneration] = useState(0)

  useEffect(() => {
    const storedLevels = readPassedLevels(levels)
    const storedUnlocked = readUnlockedAll()
    setPassedLevels(storedLevels)
    setUnlockedAllState(storedUnlocked)
    const hash = window.location.hash.slice(1)
    if ((storedLevels.length > 0 || storedUnlocked) && hash) {
      requestAnimationFrame(() =>
        document.getElementById(hash)?.scrollIntoView(),
      )
    }
  }, [levels])

  const passedSet = useMemo(() => new Set(passedLevels), [passedLevels])

  const passed = useMemo(() => {
    let contiguous = 0
    while (passedSet.has(contiguous + 1)) contiguous++
    return contiguous
  }, [passedSet])

  const hasPassed = useCallback(
    (level: number) => passedSet.has(level),
    [passedSet],
  )

  const pass = useCallback((level: number) => {
    setPassedLevels((current) => {
      if (current.includes(level)) return current
      const next = [...current, level].sort((a, b) => a - b)
      writePassedLevels(next)
      return next
    })
  }, [])

  const setUnlockedAll = useCallback((unlocked: boolean) => {
    writeUnlockedAll(unlocked)
    setUnlockedAllState(unlocked)
  }, [])

  const reset = useCallback(() => {
    writePassedLevels([])
    writeUnlockedAll(false)
    setPassedLevels([])
    setUnlockedAllState(false)
    setGeneration((g) => g + 1)
  }, [])

  return (
    <ProgressContext.Provider
      value={{
        passed,
        hasPassed,
        hasAnyPassed: passedLevels.length > 0,
        unlockedAll,
        pass,
        setUnlockedAll,
        reset,
        generation,
      }}
    >
      {children}
    </ProgressContext.Provider>
  )
}

export function useProgress() {
  return useContext(ProgressContext)
}
