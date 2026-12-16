import { useState } from 'react'
import { LockIcon } from '~/icons/Lock'
import { cn } from '~/utils/cn'
import type { Level } from '../content'
import { Blocks } from './Blocks'
import { InlineMarkdown } from './InlineMarkdown'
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
  const { passed, unlockedAll, setUnlockedAll, generation } = useProgress()
  const open = unlockedAll || number <= passed + 1
  // Of the locked levels, only the first shows: as a card of what it covers.
  const teaser = !open && number === passed + 2
  // Widgets mount the first time the level opens, and keep their state if
  // the reader restores the quiz lock.
  const [opened, setOpened] = useState(open)
  if (open && !opened) {
    setOpened(true)
  }

  return (
    <section
      id={level.id}
      hidden={!open && !teaser}
      className="mt-12 scroll-mt-4 md:mt-16"
    >
      <div className="mb-5 md:mb-6">
        <span
          className={cn(
            'flex items-center gap-1.5 font-semibold text-label-value-13 uppercase',
            open ? 'text-brand-deep' : 'text-secondary',
          )}
        >
          {!open && <LockIcon className="size-3.5 fill-current" />}
          Level {number} of {total}
        </span>
        <h3
          className={cn(
            'mt-1 text-balance font-bold text-heading-20 md:text-heading-24',
            !open && 'text-secondary',
          )}
        >
          <InlineMarkdown>{level.title}</InlineMarkdown>
        </h3>
      </div>
      {/* Locked bodies stay in the page, hidden, so its text is all there. */}
      <div hidden={!open} className="flex flex-col gap-5">
        <Blocks blocks={level.blocks} withWidgets={opened} />
        {level.quiz && next && (
          <Quiz
            key={generation}
            number={number}
            questions={level.quiz}
            next={next}
          />
        )}
      </div>
      {teaser && (
        <div className="flex flex-col gap-1 rounded-lg bg-surface-secondary p-4">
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
