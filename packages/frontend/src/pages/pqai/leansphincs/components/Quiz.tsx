import { useState } from 'react'
import { ACTION_BUTTON_CLASS } from '~/components/core/actionButtonClassNames'
import { CheckIcon } from '~/icons/Check'
import { CloseIcon } from '~/icons/Close'
import { cn } from '~/utils/cn'
import type { Level, Question } from '../content'
import { InlineMarkdown } from './InlineMarkdown'
import { useProgress } from './Progress'

/**
 * The questions at the end of a level. Every pick explains itself and stays
 * marked, and answering all of them opens the next level.
 */
export function Quiz({
  number,
  questions,
  next,
}: {
  /** The level this quiz ends, from 1. */
  number: number
  questions: Question[]
  next: Level
}) {
  const { unlockedAll, pass } = useProgress()
  const [tried, setTried] = useState<number[][]>(() => questions.map(() => []))
  const solvedCount = questions.filter((question, q) =>
    isSolved(question, tried[q] ?? []),
  ).length
  const allSolved = solvedCount === questions.length

  const pick = (q: number, o: number) => {
    const next = tried.map((picks, i) => (i === q ? [...picks, o] : picks))
    setTried(next)
    if (questions.every((question, i) => isSolved(question, next[i] ?? []))) {
      pass(number)
    }
  }

  return (
    <div className="flex flex-col gap-5 rounded-lg bg-surface-secondary p-4 md:p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <div>
          <span className="font-semibold text-brand-deep text-label-value-12 uppercase">
            Check yourself
          </span>
          <p className="mt-1 font-semibold text-label-value-16">
            {unlockedAll
              ? `Optional check-in: test your understanding of level ${number}.`
              : `Answer all ${questions.length} questions to open level ${number + 1}.`}
          </p>
        </div>
        <span className="font-medium text-label-value-14 tabular-nums">
          {solvedCount} of {questions.length}
        </span>
      </div>
      <ol className="flex flex-col gap-6">
        {questions.map((question, q) => (
          <QuestionView
            key={question.prompt}
            index={q}
            question={question}
            tried={tried[q] ?? []}
            onPick={(o) => pick(q, o)}
          />
        ))}
      </ol>
      {allSolved && (
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 rounded-md bg-surface-primary p-3">
          <p className="text-label-value-15">
            <span className="font-semibold">Level {number + 1} is open:</span>{' '}
            <InlineMarkdown>{next.title}</InlineMarkdown>
          </p>
          <a href={`#${next.id}`} className={ACTION_BUTTON_CLASS}>
            Go to level {number + 1}
          </a>
        </div>
      )}
    </div>
  )
}

function QuestionView({
  index,
  question,
  tried,
  onPick,
}: {
  index: number
  question: Question
  tried: number[]
  onPick: (option: number) => void
}) {
  const solved = isSolved(question, tried)
  return (
    <li className="flex flex-col gap-2">
      <p className="font-semibold text-label-value-15 md:text-label-value-16">
        <span className="mr-1.5 text-brand-deep">{index + 1}</span>
        <InlineMarkdown>{question.prompt}</InlineMarkdown>
      </p>
      <ul className="flex flex-col gap-1.5">
        {question.options.map((option, o) => {
          const picked = tried.includes(o)
          return (
            <li key={option.text}>
              <button
                type="button"
                aria-disabled={picked}
                aria-pressed={picked}
                onClick={() => {
                  if (!picked) onPick(o)
                }}
                className={cn(
                  'flex w-full items-start gap-2.5 rounded-md px-3 py-2.5 text-left text-label-value-14 transition-colors md:text-label-value-15',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand',
                  !picked && 'bg-surface-primary',
                  !picked && 'cursor-pointer hover:bg-surface-tertiary',
                  picked && option.correct && 'bg-positive/15',
                  picked && !option.correct && 'bg-negative/10',
                )}
              >
                <Mark picked={picked} correct={!!option.correct} />
                <span>
                  <InlineMarkdown>{option.text}</InlineMarkdown>
                </span>
              </button>
              <div aria-live="polite">
                {picked && (
                  <p className="mt-1.5 mb-1 pl-9 text-paragraph-14 md:text-paragraph-15">
                    <span
                      className={cn(
                        'mr-1 font-semibold',
                        option.correct ? 'text-positive' : 'text-negative',
                      )}
                    >
                      {option.correct ? 'Right.' : 'Not quite.'}
                    </span>
                    <InlineMarkdown>{option.why}</InlineMarkdown>
                  </p>
                )}
              </div>
            </li>
          )
        })}
      </ul>
      {solved && tried.length < question.options.length && (
        <p className="pl-9 text-paragraph-14 text-secondary">
          Pick the other answers to read why they don’t hold.
        </p>
      )}
    </li>
  )
}

function Mark({ picked, correct }: { picked: boolean; correct: boolean }) {
  return (
    <span
      aria-hidden
      className={cn(
        'mt-px flex size-[18px] shrink-0 items-center justify-center rounded-full',
        !picked && 'bg-surface-tertiary',
        picked && correct && 'bg-positive text-white',
        picked && !correct && 'bg-negative text-white',
      )}
    >
      {picked &&
        (correct ? (
          <CheckIcon className="size-3.5 stroke-[2.5]" />
        ) : (
          <CloseIcon className="size-2" />
        ))}
    </span>
  )
}

/** Whether one of the reader's picks is a right answer. */
function isSolved(question: Question, picks: number[]) {
  return picks.some((pick) => question.options[pick]?.correct)
}
