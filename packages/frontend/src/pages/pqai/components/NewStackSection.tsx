import { PrimaryCard } from '~/components/primary-card/PrimaryCard'
import { ViewDetailsLink } from '~/components/ViewDetailsLink'
import { ArrowRightIcon } from '~/icons/ArrowRight'
import { DOT_SEPARATOR } from '~/utils/dotSeparator'
import { NEW_STACK_CARDS } from '../content/prose'
import { COSTS_DRAFT_NOTE, type CostFigure, getCosts } from '../costs/getCosts'
import { SectionHeading } from './SectionHeading'
import { SourceLinks } from './SourceLinks'

const PIPELINE_STEPS = [
  {
    tag: 'PROOF FRAME',
    title: 'leanSPHINCS signature',
    detail: '7,740 B verified natively for 13,200 gas',
    accent: true,
  },
  {
    tag: 'VERIFY FRAME',
    title: 'Account code checks claim',
    detail: 'HASCLAIM confirms the stored key signed',
    accent: true,
  },
  {
    tag: 'SENDER FRAME',
    title: 'Calls & transfers run',
    detail: 'Same UX, no secp256k1 key required',
    accent: false,
  },
]

export function NewStackSection() {
  return (
    <section id="new-stack" className="mt-8 md:mt-12">
      <SectionHeading
        title="How the new stack works"
        description="Moving accounts off secp256k1 takes two pieces working together: frame transactions decouple validation from secp256k1, and leanSPHINCS supplies the hash-based signature clients verify natively."
      />
      <PrimaryCard className="space-y-6">
        <div className="grid gap-2 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-stretch">
          {PIPELINE_STEPS.map((step, i) => (
            <div key={step.tag} className="contents">
              {i > 0 && (
                <div className="flex items-center justify-center">
                  <ArrowRightIcon className="size-4 fill-secondary max-md:rotate-90" />
                </div>
              )}
              <div
                className={
                  step.accent
                    ? 'flex flex-col rounded-lg bg-(--accent)/10 p-3'
                    : 'flex flex-col rounded-lg bg-surface-secondary p-3'
                }
              >
                <span className="font-semibold text-(--accent) text-label-value-12 uppercase">
                  {step.tag}
                </span>
                <span className="mt-1 font-semibold text-label-value-14">
                  {step.title}
                </span>
                <span className="mt-0.5 text-paragraph-13 text-secondary">
                  {step.detail}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {NEW_STACK_CARDS.map((card) => (
            <div
              key={card.href}
              className="flex flex-col justify-between gap-4 rounded-lg bg-surface-secondary p-4"
            >
              <div>
                <span className="block font-semibold text-(--accent) text-label-value-12 uppercase">
                  {card.eyebrow.join(DOT_SEPARATOR)}
                </span>
                <h3 className="mt-1 font-semibold text-heading-20">
                  {card.title}
                </h3>
                <p className="mt-1 font-medium text-label-value-14 text-primary">
                  {card.role}
                </p>
                <p className="mt-2 text-paragraph-14 text-secondary">
                  {card.summary}
                </p>
              </div>
              <div>
                <ViewDetailsLink href={card.href} label={card.cta} />
              </div>
            </div>
          ))}
        </div>
      </PrimaryCard>

      <CostsCard />
    </section>
  )
}

function CostsCard() {
  return (
    <PrimaryCard id="costs" className="mt-4 md:mt-6">
      <h3 className="font-semibold text-label-value-16 md:text-label-value-18">
        What a post-quantum signature costs
      </h3>
      <p className="mt-1 text-paragraph-14 text-secondary">
        Without signature aggregation, post-quantum signatures are far larger
        than today’s secp256k1 signatures. {COSTS_DRAFT_NOTE}
      </p>
      <div className="mt-4 grid gap-4">
        {getCosts().map((cost) => (
          <CostTile key={cost.label} cost={cost} />
        ))}
      </div>
    </PrimaryCard>
  )
}

function CostTile({ cost }: { cost: CostFigure }) {
  const [today, withPq] = cost.values
  const max = Math.max(today, withPq)
  return (
    <div className="flex flex-col gap-3 rounded-lg bg-surface-secondary p-4">
      <span className="font-semibold text-label-value-13 text-primary uppercase">
        {cost.label}
      </span>
      <div className="space-y-1.5">
        <Bar label="secp256k1" value={cost.today} share={today / max} />
        <Bar label="leanSPHINCS" value={cost.withPq} share={withPq / max} pq />
      </div>
      {cost.note && (
        <p className="text-paragraph-13 text-secondary">{cost.note}</p>
      )}
      <div className="mt-auto">
        <SourceLinks sources={cost.sources} />
      </div>
    </div>
  )
}

function Bar({
  label,
  value,
  share,
  pq,
}: {
  label: string
  value: string
  share: number
  pq?: boolean
}) {
  return (
    <div className="grid grid-cols-[92px_1fr] items-center gap-2">
      <span className="font-medium text-label-value-13 text-primary">
        {label}
      </span>
      <div className="flex items-center gap-2">
        <div
          className={
            pq ? 'h-3 rounded-sm bg-brand' : 'h-3 rounded-sm bg-divider'
          }
          style={{ width: `max(2px, ${share * 70}%)` }}
        />
        <span className="whitespace-nowrap font-semibold text-label-value-14 tabular-nums">
          {value}
        </span>
      </div>
    </div>
  )
}
