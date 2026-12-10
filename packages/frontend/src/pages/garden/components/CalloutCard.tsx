import { Button } from '~/components/core/Button'
import { cn } from '~/utils/cn'

type CalloutTone = 'garden' | 'brand'

const TONE: Record<CalloutTone, { border: string; tint: string }> = {
  garden: {
    border: 'border-garden-border',
    tint: 'bg-garden-tint',
  },
  brand: {
    border: 'border-brand/30',
    tint: 'bg-brand/10 dark:bg-brand/15',
  },
}

interface Props {
  tone: CalloutTone
  title: string
  description: string
  cta: string
  href: string
  className?: string
}

export function CalloutCard({
  tone,
  title,
  description,
  cta,
  href,
  className,
}: Props) {
  const style = TONE[tone]
  return (
    <div
      className={cn(
        // A solid backdrop under the tint keeps the hills from showing through.
        '@container relative overflow-hidden rounded-xl border bg-surface-primary px-4 py-3.5 max-md:mx-4 md:px-6',
        style.border,
        className,
      )}
    >
      <span aria-hidden className={cn('absolute inset-0', style.tint)} />
      <div className="relative flex @lg:flex-row flex-col @lg:items-center @lg:justify-between @lg:gap-6 gap-3">
        <div>
          <h2 className="font-bold text-heading-16">{title}</h2>
          <p className="mt-1 text-pretty text-paragraph-14 text-secondary">
            {description}
          </p>
        </div>
        <Button asChild variant="fill" className="@lg:w-max w-full shrink-0">
          <a href={href}>{cta}</a>
        </Button>
      </div>
    </div>
  )
}
