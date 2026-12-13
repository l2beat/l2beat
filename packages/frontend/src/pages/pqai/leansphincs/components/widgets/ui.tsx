import { type ComponentProps, type ReactNode, useEffect, useState } from 'react'
import { cn } from '~/utils/cn'
import { DOT_SEPARATOR } from '~/utils/dotSeparator'
import { InlineMarkdown } from '../../../components/DataTable'
import { toHex } from '../../crypto/bytes'

/** The panel every widget sits in, with what it shows and how to use it. */
export function WidgetFrame({
  id,
  title,
  hint,
  children,
  className,
}: {
  id?: string
  title: string
  hint?: ReactNode
  children: ReactNode
  className?: string
}) {
  return (
    <figure
      id={id}
      className={cn(
        'flex min-w-0 flex-col gap-4 rounded-lg bg-surface-secondary p-3 md:p-5',
        className,
      )}
    >
      <figcaption>
        <span className="block font-semibold text-label-value-15 md:text-label-value-16">
          <InlineMarkdown>{title}</InlineMarkdown>
        </span>
        {hint && (
          <span className="mt-0.5 block text-paragraph-14 text-secondary">
            {typeof hint === 'string' ? (
              <InlineMarkdown>{hint}</InlineMarkdown>
            ) : (
              hint
            )}
          </span>
        )}
      </figcaption>
      {children}
    </figure>
  )
}

/** A choice among a few or a primary action button: brand pink when selected or primary. */
export function Pill({
  selected,
  variant,
  className,
  ...props
}: ComponentProps<'button'> & {
  selected?: boolean
  /** Use `'primary'` for action buttons so they don't carry `aria-pressed`. */
  variant?: 'primary'
}) {
  const highlighted = selected || variant === 'primary'
  return (
    <button
      type="button"
      aria-pressed={selected}
      {...props}
      className={cn(
        'h-8 rounded-md px-2.5 font-medium text-label-value-13 transition-colors',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand',
        'disabled:cursor-not-allowed disabled:opacity-50',
        highlighted
          ? 'cursor-pointer bg-brand text-white'
          : 'cursor-pointer bg-surface-primary hover:bg-surface-tertiary',
        className,
      )}
    />
  )
}

/** Bytes as hex. `head` keeps the first bytes and an ellipsis. */
export function Hex({
  bytes,
  head,
  className,
}: {
  bytes: Uint8Array
  head?: number
  className?: string
}) {
  const full = toHex(bytes)
  const shown =
    head !== undefined && bytes.length > head
      ? `${toHex(bytes.subarray(0, head))}…`
      : full
  return (
    <code
      title={shown === full ? undefined : full}
      className={cn(
        'break-all font-mono text-[0.8125rem] leading-5',
        className,
      )}
    >
      {shown}
    </code>
  )
}

/** A verdict: positive when the scheme holds, negative when it doesn't. */
export function Verdict({
  ok,
  children,
}: {
  ok: boolean
  children: ReactNode
}) {
  return (
    <p
      aria-live="polite"
      className={cn(
        'rounded-md px-3 py-2 text-paragraph-14 md:text-paragraph-15',
        ok ? 'bg-positive/15' : 'bg-negative/10',
      )}
    >
      {children}
    </p>
  )
}

/** A short caps label, with an optional detail in sentence case. */
export function Label({ label, detail }: { label: string; detail?: string }) {
  return (
    <span className="break-words text-label-value-12">
      <span className="font-semibold uppercase">{label}</span>
      {detail && (
        <>
          {DOT_SEPARATOR}
          {detail}
        </>
      )}
    </span>
  )
}

/** A label and its value, the label above. */
export function Field({
  label,
  detail,
  children,
  className,
}: {
  label: string
  detail?: string
  children: ReactNode
  className?: string
}) {
  return (
    <div className={cn('flex min-w-0 flex-col gap-0.5', className)}>
      <Label label={label} detail={detail} />
      <span className="text-label-value-14">{children}</span>
    </div>
  )
}

/** The width of an element, for drawings that lay out in real pixels. */
export function useWidth<T extends HTMLElement>(fallback: number) {
  const [element, setElement] = useState<T | null>(null)
  const [width, setWidth] = useState(fallback)
  useEffect(() => {
    if (!element) return
    const observer = new ResizeObserver(([entry]) => {
      if (entry) setWidth(entry.contentRect.width)
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [element])
  return [setElement, width] as const
}
