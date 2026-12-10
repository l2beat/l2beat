import { cn } from '~/utils/cn'
import type { FrameMode } from '../content'

const GROUPS: { modes: FrameMode[]; label: string; prefix: boolean }[] = [
  { modes: ['PROOF'], label: 'Signatures and proofs', prefix: true },
  {
    modes: ['VERIFY'],
    label: 'The account, then the payer, approve',
    prefix: true,
  },
  {
    modes: ['SENDER', 'DEFAULT'],
    label: 'Calls and transfers',
    prefix: false,
  },
]

/**
 * The order frames usually run in, with the validation prefix bracketed. The
 * frame that approves payment ends the prefix, whatever the modes around it.
 */
export function FrameStrip() {
  return (
    <figure className="flex flex-col gap-2">
      <div className="overflow-x-auto">
        <div className="grid min-w-[560px] grid-cols-3 gap-x-2 gap-y-2">
          <Bracket
            label="Validation prefix: unpaid until approved"
            className="col-span-2"
            accent
          />
          <Bracket label="Execution: paid for" />
          {GROUPS.map((group) => (
            <div
              key={group.label}
              className={cn(
                'rounded-lg p-3',
                group.prefix ? 'bg-(--accent)/10' : 'bg-surface-secondary',
              )}
            >
              <span className="block font-semibold text-label-value-13 uppercase tracking-wide">
                {group.modes.join(' / ')}
              </span>
              <span className="mt-1 block text-label-value-14">
                {group.label}
              </span>
            </div>
          ))}
        </div>
      </div>
      <figcaption className="text-paragraph-13 text-secondary">
        The usual order. The prefix ends at the frame that approves payment,
        whatever its mode: a new account’s deploy runs in a DEFAULT frame before
        it, and a SENDER frame can run before payment is approved.
      </figcaption>
    </figure>
  )
}

function Bracket({
  label,
  accent,
  className,
}: {
  label: string
  accent?: boolean
  className?: string
}) {
  return (
    <div className={className}>
      <span className={cn('block font-semibold text-label-value-12 uppercase')}>
        {label}
      </span>
      <div
        className={cn(
          'mt-1 h-2 rounded-t border-x-2 border-t-2',
          accent ? 'border-(--accent)' : 'border-divider',
        )}
      />
    </div>
  )
}
