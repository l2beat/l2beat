import { cn } from '~/utils/cn'
import { InlineMarkdown } from '../../components/DataTable'
import type { Level } from '../content'
import { Blocks } from './Blocks'
import { LockIcon } from './LockIcon'
import { useProgress } from './Progress'
import { Quiz } from './Quiz'

/**
 * One level: open once the quiz above it is passed. The first locked level
 * shows what it covers; the ones after it stay hidden until then.
 */
export function LevelView({
  level,
  number,
  total,
  next,
}: {
  level: Level
  /** From 1. */
  number: number
  total: number
  next?: Level
}) {
  const { applied, passed, unlockedAll, setUnlockedAll, generation } =
    useProgress()
  if (applied && !unlockedAll && number > passed + 2) {
    return null
  }
  const open = unlockedAll || number <= passed + 1
  const renderOpenBody = !applied || open
  const renderLockedCard = number > 1 && (!applied || !open)

  return (
    <section
      id={level.id}
      data-ls-level={number}
      className="mt-12 scroll-mt-4 md:mt-16"
    >
      <div className="mb-5 md:mb-6">
        <span
          className={cn(
            'flex items-center gap-1.5 font-semibold text-label-value-13 uppercase',
            open ? 'text-(--accent)' : 'text-secondary',
          )}
        >
          {!open && <LockIcon className="size-3.5 fill-current" />}
          Level {number} of {total}
        </span>
        <h2
          className={cn(
            'mt-1 text-balance font-semibold text-heading-24 md:text-heading-28',
            !open && 'text-secondary',
          )}
        >
          <InlineMarkdown>{level.title}</InlineMarkdown>
        </h2>
      </div>
      {renderOpenBody && (
        <div data-ls-open-body={number} className="flex flex-col gap-5">
          <Blocks blocks={level.blocks} />
          {level.quiz && next && (
            <Quiz
              key={generation}
              number={number}
              questions={level.quiz}
              next={next}
            />
          )}
        </div>
      )}
      {renderLockedCard && (
        <div
          data-ls-locked-card={number}
          className="flex flex-col gap-1 rounded-lg bg-surface-secondary p-4"
        >
          <p className="text-paragraph-15 md:text-paragraph-16">
            <InlineMarkdown>{level.summary}</InlineMarkdown>
          </p>
          <p className="text-paragraph-14 text-secondary">
            Answer the quiz at the end of level {number - 1} to open it, or{' '}
            <button
              type="button"
              onClick={() => setUnlockedAll(true)}
              className="cursor-pointer text-link hover:underline"
            >
              unlock all levels
            </button>
            .
          </p>
        </div>
      )}
    </section>
  )
}
