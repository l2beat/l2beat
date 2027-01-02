import { formatNumberWithCommas } from '@l2beat/shared-pure'
import { CustomLink } from '~/components/link/CustomLink'
import { ArrowRightIcon } from '~/icons/ArrowRight'
import { DOT_SEPARATOR } from '~/utils/dotSeparator'
import { COST_FIGURES, COSTS_NOTE, type CostFigure } from '../content/costs'
import {
  ARTICLE_SECTIONS,
  FRAME_PIPELINE,
  NEW_STACK,
  NEW_STACK_LEAD,
} from '../content/prose'
import { ArticleSection, SourceLinks } from './ArticleParts'

export function NewStackSection() {
  return (
    <ArticleSection
      id={ARTICLE_SECTIONS.newStack.id}
      title={ARTICLE_SECTIONS.newStack.title}
      lead={NEW_STACK_LEAD}
    >
      <ol className="grid gap-2 md:grid-cols-[1fr_auto_1fr_auto_1fr]">
        {FRAME_PIPELINE.map((step, i) => (
          <li key={step.tag} className="contents">
            {i > 0 && (
              <span className="flex items-center justify-center" aria-hidden>
                <ArrowRightIcon className="size-4 fill-secondary max-md:rotate-90" />
              </span>
            )}
            <span className="flex flex-col rounded-lg bg-surface-secondary p-3">
              <span className="font-semibold text-brand-deep text-label-value-12 uppercase">
                {step.tag}
              </span>
              <span className="mt-1 font-semibold text-label-value-14">
                {step.title}
              </span>
              <span className="mt-0.5 text-paragraph-13 text-secondary">
                {step.detail}
              </span>
            </span>
          </li>
        ))}
      </ol>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {NEW_STACK.map((piece) => (
          <div
            key={piece.title}
            className="flex flex-col gap-3 rounded-lg bg-surface-secondary p-4"
          >
            <div>
              <span className="block font-semibold text-brand-deep text-label-value-12 uppercase">
                {piece.tags.join(DOT_SEPARATOR)}
              </span>
              <h4 className="mt-1 font-bold text-heading-20">{piece.title}</h4>
              <p className="mt-1 font-medium text-label-value-14 text-primary">
                {piece.role}
              </p>
              <p className="mt-2 text-paragraph-14">{piece.summary}</p>
            </div>
            <div className="mt-auto space-y-2">
              {piece.guide && (
                <CustomLink
                  href={piece.guide.href}
                  className="inline-flex items-center gap-1 font-semibold text-label-value-14"
                >
                  {piece.guide.label}
                  <ArrowRightIcon className="size-3.5 fill-current" />
                </CustomLink>
              )}
              <SourceLinks sources={piece.sources} />
            </div>
          </div>
        ))}
      </div>

      <h4 className="mt-8 font-semibold text-label-value-16">
        What a post-quantum signature costs
      </h4>
      <p className="mt-1 text-paragraph-14 text-secondary">
        Without signature aggregation, post-quantum signatures are far larger
        than today’s secp256k1 signatures. {COSTS_NOTE}
      </p>
      <div className="mt-4 grid gap-4">
        {COST_FIGURES.map((figure) => (
          <CostComparison key={figure.label} figure={figure} />
        ))}
      </div>
    </ArticleSection>
  )
}

function CostComparison({ figure }: { figure: CostFigure }) {
  const max = Math.max(figure.today, figure.withPq)
  return (
    <div className="flex flex-col gap-3 rounded-lg bg-surface-secondary p-4">
      <span className="font-semibold text-label-value-13 uppercase">
        {figure.label}
      </span>
      <div className="space-y-1.5">
        <Bar
          label="secp256k1"
          value={figure.today}
          unit={figure.unit}
          share={figure.today / max}
          color="var(--secondary)"
        />
        <Bar
          label="leanSPHINCS"
          value={figure.withPq}
          unit={figure.unit}
          share={figure.withPq / max}
          color="var(--chart-cyan)"
        />
      </div>
      {figure.note && (
        <p className="text-paragraph-13 text-secondary">{figure.note}</p>
      )}
      <SourceLinks sources={figure.sources} />
    </div>
  )
}

function Bar({
  label,
  value,
  unit,
  share,
  color,
}: {
  label: string
  value: number
  unit?: string
  share: number
  color: string
}) {
  return (
    <div className="grid grid-cols-[92px_1fr] items-center gap-2">
      <span className="font-medium text-label-value-13">{label}</span>
      <span className="flex items-center gap-2">
        <span
          className="h-3 rounded-sm"
          style={{ width: `max(2px, ${share * 70}%)`, backgroundColor: color }}
        />
        <span className="whitespace-nowrap font-semibold text-label-value-14 tabular-nums">
          {formatNumberWithCommas(value)}
          {unit && ` ${unit}`}
        </span>
      </span>
    </div>
  )
}
