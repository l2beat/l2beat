import { createContext, type ReactNode, useContext, useState } from 'react'

interface ProgressValue {
  /** Quizzes passed in a row from level 1, so levels `1` to `passed + 1`
   *  are open. */
  passed: number
  /** Every passed quiz, including ones past a gap after "unlock all". */
  passedLevels: ReadonlySet<number>
  /** The reader chose to open every level without the quizzes. */
  unlockedAll: boolean
  pass: (level: number) => void
  setUnlockedAll: (unlocked: boolean) => void
  reset: () => void
  /** Rises on every reset, so quizzes keyed on it start over too. */
  generation: number
}

const ProgressContext = createContext<ProgressValue | undefined>(undefined)

/**
 * Which levels the reader opened, for this visit only: without stored
 * progress, the server and the first render agree, so nothing shifts.
 * With every level unlocked quizzes can be passed out of order, so only
 * the run of passed quizzes from level 1 opens levels.
 */
export function ProgressProvider({ children }: { children: ReactNode }) {
  const [passedLevels, setPassedLevels] = useState<ReadonlySet<number>>(
    () => new Set(),
  )
  const [unlockedAll, setUnlockedAll] = useState(false)
  const [generation, setGeneration] = useState(0)

  const value: ProgressValue = {
    passed: countFromFirst(passedLevels),
    passedLevels,
    unlockedAll,
    pass: (level) =>
      setPassedLevels((current) =>
        current.has(level) ? current : new Set([...current, level]),
      ),
    setUnlockedAll,
    reset: () => {
      setPassedLevels(new Set())
      setUnlockedAll(false)
      setGeneration((g) => g + 1)
    },
    generation,
  }
  return (
    <ProgressContext.Provider value={value}>
      {children}
    </ProgressContext.Provider>
  )
}

export function useProgress() {
  const value = useContext(ProgressContext)
  if (!value) {
    throw new Error('useProgress needs a ProgressProvider')
  }
  return value
}

/** How many levels from level 1 on are passed without a gap. */
export function countFromFirst(levels: ReadonlySet<number>) {
  let count = 0
  while (levels.has(count + 1)) {
    count++
  }
  return count
}
