import type { ReactNode } from 'react'
import { Markdown } from '~/components/markdown/Markdown'
import { ArrowRightIcon } from '~/icons/ArrowRight'
import { cn } from '~/utils/cn'
import type { FieldGroup } from '../content'

/**
 * Today's transaction beside a frame transaction, field by field. Fields that
 * move into frames share the frames' tint, so the eye can follow them across.
 */
export function TxAnatomy({
  today,
  frameTx,
  frameFields,
  frameFieldsNote,
}: {
  today: FieldGroup[]
  frameTx: FieldGroup[]
  frameFields: string[]
  frameFieldsNote: string
}) {
  return (
    <div className="grid items-start gap-3 md:grid-cols-[1fr_auto_1fr]">
      <Panel title="Today">
        {today.map((group) => (
          <FieldRow key={group.fields.join()} group={group} />
        ))}
      </Panel>
      <div className="flex justify-center md:self-center">
        <ArrowRightIcon className="size-5 fill-primary max-md:rotate-90" />
      </div>
      <Panel title="Frame transaction">
        {frameTx.map((group) => (
          <FieldRow key={group.fields.join()} group={group} />
        ))}
        <div className="flex flex-col gap-2 rounded-md bg-(--accent)/10 p-3">
          <span className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
            <Field>frames</Field>
            <Note>Up to 64, each with</Note>
          </span>
          <span className="flex flex-wrap gap-1.5">
            {frameFields.map((field) => (
              <Field key={field}>{field}</Field>
            ))}
          </span>
          <Note>{frameFieldsNote}</Note>
        </div>
      </Panel>
    </div>
  )
}

function Panel({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex h-full flex-col gap-2.5 rounded-lg bg-surface-secondary p-3 md:p-4">
      <span className="font-semibold text-label-value-13 uppercase">
        {title}
      </span>
      {children}
    </div>
  )
}

function FieldRow({ group }: { group: FieldGroup }) {
  return (
    <div
      className={cn(
        'flex flex-wrap items-center gap-x-3 gap-y-1.5 rounded-md',
        group.fate === 'frames' && '-mx-2 bg-(--accent)/10 p-2',
      )}
    >
      <span className="flex flex-wrap items-center gap-1.5">
        {group.fields.map((field) => (
          <Field key={field} removed={group.fate === 'removed'}>
            {field}
          </Field>
        ))}
        {group.fate === 'new' && (
          <span className="font-semibold text-(--accent) text-label-value-12 uppercase">
            New
          </span>
        )}
      </span>
      {group.note && <Note>{group.note}</Note>}
    </div>
  )
}

function Field({ removed, children }: { removed?: boolean; children: string }) {
  return (
    <code
      className={cn(
        'rounded bg-surface-primary px-1.5 py-0.5 font-mono text-[13px] leading-5',
        removed && 'text-secondary line-through',
      )}
    >
      {children}
    </code>
  )
}

function Note({ children }: { children: string }) {
  return (
    <Markdown
      inline
      ignoreGlossary
      className="text-label-value-13 [&_code]:text-[0.875em]"
    >
      {children}
    </Markdown>
  )
}
