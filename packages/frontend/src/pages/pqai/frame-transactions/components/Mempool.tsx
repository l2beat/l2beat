import { Markdown } from '~/components/markdown/Markdown'
import { CheckIcon } from '~/icons/Check'
import { CloseIcon } from '~/icons/Close'
import type { MempoolPrefix } from '../content'
import { ModeTag } from './Tables'

/** Each relayed validation prefix as its frames in order, with its payer. */
export function PrefixShapes({ prefixes }: { prefixes: MempoolPrefix[] }) {
  return (
    <ul>
      {prefixes.map((prefix) => (
        <li
          key={prefix.name}
          className="grid gap-x-6 gap-y-2 border-divider border-b py-3 last:border-b-0 md:grid-cols-[200px_1fr] md:items-center"
        >
          <div>
            <span className="block font-semibold text-label-value-15">
              {prefix.name}
            </span>
            <span className="text-label-value-13">Payer: {prefix.payer}</span>
          </div>
          <ol className="flex flex-wrap gap-2">
            {prefix.frames.map((frame) => (
              <li
                key={frame.label}
                className="flex items-center gap-2 rounded-lg bg-(--accent)/10 px-3 py-2"
              >
                <ModeTag mode={frame.mode} className="bg-surface-primary" />
                <span className="text-label-value-13">{frame.label}</span>
              </li>
            ))}
          </ol>
        </li>
      ))}
    </ul>
  )
}

export function LimitTiles({
  limits,
}: {
  limits: { value: string; label: string }[]
}) {
  return (
    <ul className="grid grid-cols-2 gap-2">
      {limits.map((limit) => (
        <li
          key={limit.label}
          className="rounded-lg bg-surface-secondary p-3 md:p-4"
        >
          <span className="block font-semibold text-heading-24 tabular-nums">
            {limit.value}
          </span>
          <span className="mt-1 block text-paragraph-14">{limit.label}</span>
        </li>
      ))}
    </ul>
  )
}

/** What validation may depend on, against what gets a transaction dropped. */
export function RuleLists({
  allowed,
  banned,
}: {
  allowed: string[]
  banned: string[]
}) {
  return (
    <div className="grid gap-x-10 gap-y-6 md:grid-cols-2">
      <RuleList title="Validation may read" items={allowed} allowed />
      <RuleList title="Validation may not use" items={banned} />
    </div>
  )
}

function RuleList({
  title,
  items,
  allowed,
}: {
  title: string
  items: string[]
  allowed?: boolean
}) {
  return (
    <div>
      <h3 className="font-semibold text-label-value-16">{title}</h3>
      <ul className="mt-2 space-y-2">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2.5">
            <span className="mt-[3px] flex size-4 shrink-0 items-center justify-center">
              {allowed ? (
                <CheckIcon className="size-4 stroke-2 stroke-positive" />
              ) : (
                <CloseIcon className="size-2.5 fill-negative" />
              )}
            </span>
            <Markdown
              inline
              ignoreGlossary
              className="text-label-value-14 [&_code]:text-[0.875em]"
            >
              {item}
            </Markdown>
          </li>
        ))}
      </ul>
    </div>
  )
}
