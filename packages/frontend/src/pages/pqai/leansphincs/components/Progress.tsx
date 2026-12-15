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

const PROGRESS_ROOT_ATTR = 'data-ls-progress'
const PROGRESS_APPLIED_ATTR = 'data-ls-applied'
const PREPAINT_STYLE_ATTR = 'data-ls-prepaint'

interface ProgressValue {
  /** True once persisted browser state has been applied to React state. */
  applied: boolean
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
  applied: false,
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
 * Inline pre-paint script that applies persisted localStorage visibility via a
 * `<style>` in `<head>` during HTML parsing, before first paint and before
 * browser scroll restoration. Once React hydrates and marks `data-ls-applied`,
 * the rules stop matching and plain React state takes over without any layout shift.
 */
function getPrePaintProgressScript(levels: number): string {
  const storageKey = JSON.stringify(STORAGE_KEY)
  const unlockKey = JSON.stringify(UNLOCK_KEY)
  const prefix = JSON.stringify(
    `[${PROGRESS_ROOT_ATTR}]:not([${PROGRESS_APPLIED_ATTR}]) `,
  )
  const total = levels + 1
  return (
    `try{var raw=localStorage.getItem(${storageKey}),ps={},any=false;` +
    `if(raw){if(/^\\d+$/.test(raw)){var c=Math.min(Math.max(Number(raw),0),${levels});for(var i=1;i<=c;i++){ps[i]=true;any=true}}` +
    `else{var a=JSON.parse(raw);if(Array.isArray(a))for(var j=0;j<a.length;j++){var n=a[j];if(typeof n==="number"&&n>=1&&n<=${levels}&&Math.floor(n)===n){ps[n]=true;any=true}}}}` +
    `var u=localStorage.getItem(${unlockKey})==="1",p=0;while(ps[p+1])p++;` +
    `var pre=${prefix},css="";` +
    `if(!any&&!u)css+=pre+"[data-ls-progress-note]{display:none}";` +
    `for(var l=1;l<=${total};l++){var vis=u||l<=p+2,op=u||l<=p+1;` +
    `if(!vis)css+=pre+'[data-ls-level="'+l+'"]{display:none}';` +
    `else if(op)css+=pre+'[data-ls-locked-card="'+l+'"]{display:none}';` +
    `else css+=pre+'[data-ls-open-body="'+l+'"]{display:none}';}` +
    `for(var q in ps)css+=pre+'[data-ls-quiz-questions="'+q+'"]{display:none}';` +
    `var old=document.head.querySelector("style[${PREPAINT_STYLE_ATTR}]");if(old)old.remove();` +
    `if(css){var s=document.createElement("style");s.setAttribute("${PREPAINT_STYLE_ATTR}","");s.textContent=css;document.head.appendChild(s)}}catch(e){}`
  )
}

/**
 * The server renders every level so browser scroll restoration lands on the
 * right height once the pre-paint script reveals the reader's unlocked levels.
 * After hydration, React applies the same localStorage state and takes over.
 */
export function ProgressProvider({
  levels,
  children,
}: {
  levels: number
  children: ReactNode
}) {
  const [applied, setApplied] = useState(false)
  const [passedLevels, setPassedLevels] = useState<number[]>([])
  const [unlockedAll, setUnlockedAllState] = useState(false)
  const [generation, setGeneration] = useState(0)

  useEffect(() => {
    const storedLevels = readPassedLevels(levels)
    const storedUnlocked = readUnlockedAll()
    setPassedLevels(storedLevels)
    setUnlockedAllState(storedUnlocked)
    setApplied(true)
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
        applied,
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
      <script
        dangerouslySetInnerHTML={{
          __html: getPrePaintProgressScript(levels),
        }}
      />
      <noscript>
        <style
          dangerouslySetInnerHTML={{
            __html:
              '[data-ls-locked-card],[data-ls-progress-note]{display:none}',
          }}
        />
      </noscript>
      <div data-ls-progress="" data-ls-applied={applied ? '' : undefined}>
        {children}
      </div>
    </ProgressContext.Provider>
  )
}

export function useProgress() {
  return useContext(ProgressContext)
}
