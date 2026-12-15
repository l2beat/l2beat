import { CheckIcon } from '~/icons/Check'
import { cn } from '~/utils/cn'
import { InlineMarkdown } from '../../components/DataTable'
import type { Level } from '../content'
import { LockIcon } from './LockIcon'
import { useProgress } from './Progress'

/** The levels from the surface down, with the reader's progress through them. */
export function DepthMap({ levels }: { levels: Level[] }) {
  const {
    applied,
    passed,
    hasPassed,
    hasAnyPassed,
    unlockedAll,
    setUnlockedAll,
    reset,
  } = useProgress()
  return (
    <nav aria-label="Levels">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <span className="font-semibold text-label-value-12 text-primary uppercase">
          Seven levels
        </span>
        <button
          type="button"
          onClick={() => setUnlockedAll(!unlockedAll)}
          className="cursor-pointer font-medium text-label-value-13 text-link hover:underline"
        >
          {unlockedAll ? 'Restore quiz lock' : 'Unlock all levels'}
        </button>
      </div>
      <ol className="flex flex-col">
        {levels.map((level, i) => {
          const number = i + 1
          const done = hasPassed(number)
          const open = unlockedAll || number <= passed + 1
          return (
            <li key={level.id} className="relative flex gap-3 pb-3 last:pb-0">
              {i < levels.length - 1 && (
                <span
                  aria-hidden
                  className="absolute top-7 bottom-0 left-[13px] w-0.5 bg-divider"
                />
              )}
              <span
                className={cn(
                  'relative flex size-7 shrink-0 items-center justify-center rounded-full font-semibold text-label-value-13',
                  !open
                    ? 'bg-surface-tertiary text-secondary'
                    : done
                      ? 'bg-positive text-white'
                      : 'bg-brand text-white',
                )}
              >
                {done ? (
                  <CheckIcon className="size-4 stroke-[2.5]" />
                ) : open ? (
                  number
                ) : (
                  <LockIcon className="size-3.5 fill-current" />
                )}
              </span>
              <div className="min-w-0 pt-0.5">
                {open ? (
                  <a
                    href={`#${level.id}`}
                    className="font-semibold text-label-value-15 hover:underline"
                  >
                    <InlineMarkdown>{level.title}</InlineMarkdown>
                  </a>
                ) : (
                  <span className="font-semibold text-label-value-15 text-secondary">
                    <InlineMarkdown>{level.title}</InlineMarkdown>
                  </span>
                )}
                <p className="text-paragraph-13 text-secondary">
                  <InlineMarkdown>{level.summary}</InlineMarkdown>
                </p>
              </div>
            </li>
          )
        })}
      </ol>
      {(!applied || hasAnyPassed || unlockedAll) && (
        <p
          data-ls-progress-note=""
          className="mt-3 text-paragraph-13 text-secondary"
        >
          Your progress is kept in this browser.{' '}
          <button
            type="button"
            onClick={reset}
            className="cursor-pointer text-link hover:underline"
          >
            Start over
          </button>
        </p>
      )}
    </nav>
  )
}
