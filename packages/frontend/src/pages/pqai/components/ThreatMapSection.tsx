import { Badge } from '~/components/badge/Badge'
import { cn } from '~/utils/cn'
import { THREAT_MAP, type ThreatTier } from '../content/prose'
import { ArticleSectionHeading } from './ArticleSectionHeading'
import { InlineProse } from './InlineProse'

const TIER_STYLE: Record<
  ThreatTier,
  { badge?: 'error' | 'green'; badgeClass?: string; accent: string }
> = {
  classical: {
    badge: 'error',
    badgeClass: 'border border-negative',
    accent: 'border-negative',
  },
  quantum: {
    badgeClass: 'border border-icon-warning bg-icon-warning/20 text-warning',
    accent: 'border-icon-warning',
  },
  safe: {
    badge: 'green',
    accent: 'border-positive',
  },
}

export function ThreatMapSection() {
  return (
    <section id="what-breaks" className="mt-12 scroll-mt-4 md:mt-16">
      <ArticleSectionHeading
        title="What breaks, and what survives"
        description="Not all cryptography carries the same attack surface. Pairing-based BN254 already carries a classical security warning, elliptic curves rely on algebraic structure exposed to both classical breakthroughs and quantum computers, and hash-based primitives minimize assumptions."
      />
      <div className="divide-y divide-divider overflow-hidden rounded-lg border border-divider">
        {THREAT_MAP.map((row) => {
          const style = TIER_STYLE[row.tier]
          return (
            <div
              key={row.primitive}
              id={row.id}
              className={cn(
                'scroll-mt-4 border-l-4 p-4 target:bg-surface-secondary md:px-6 md:py-5',
                style.accent,
              )}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-semibold text-label-value-16 md:text-label-value-18">
                  {row.primitive}
                </h3>
                <Badge
                  type={style.badge}
                  padding="regular"
                  className={cn('uppercase', style.badgeClass)}
                >
                  {row.statusLabel}
                </Badge>
              </div>
              <p className="mt-1 text-paragraph-13 text-secondary">
                <InlineProse text={row.whereUsed} />
              </p>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <div>
                  <span className="block font-semibold text-label-value-12 text-primary uppercase">
                    Why it matters
                  </span>
                  <p className="mt-0.5 text-paragraph-14">
                    <InlineProse text={row.whatBreaks} />
                  </p>
                </div>
                <div>
                  <span className="block font-semibold text-label-value-12 text-primary uppercase">
                    Path forward
                  </span>
                  <p className="mt-0.5 text-paragraph-14">
                    <InlineProse text={row.replacement} />
                  </p>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
