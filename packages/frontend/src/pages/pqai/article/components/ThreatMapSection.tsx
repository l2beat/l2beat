import { Badge } from '~/components/badge/Badge'
import { cn } from '~/utils/cn'
import {
  ARTICLE_SECTIONS,
  THREAT_MAP,
  THREATS_LEAD,
  type ThreatTier,
} from '../content/prose'
import { ArticleSection, PhoneLabel, Prose } from './ArticleParts'

const TIER_STYLE: Record<
  ThreatTier,
  {
    badge?: 'error' | 'green'
    badgeClassName?: string
    /** The row's edge: a flat inset bar, so it meets the neutral dividers
     *  square, where a coloured border would mitre into them. */
    edge: string
  }
> = {
  // The error badge has no border of its own, unlike the green one.
  classical: {
    badge: 'error',
    badgeClassName: 'border border-negative',
    edge: 'shadow-[inset_4px_0_0_var(--color-negative)]',
  },
  quantum: {
    badgeClassName:
      'border border-icon-warning bg-icon-warning/20 text-warning',
    edge: 'shadow-[inset_4px_0_0_var(--color-icon-warning)]',
  },
  safe: {
    badge: 'green',
    edge: 'shadow-[inset_4px_0_0_var(--color-positive)]',
  },
}

// The guide's other lists' rows, with headers over neutral dividers, and the
// tier painted on each row's edge.
const COLUMNS = 'grid-cols-1 pl-4 md:grid-cols-[200px_1fr_1fr] md:pl-5'

export function ThreatMapSection() {
  return (
    <ArticleSection
      id={ARTICLE_SECTIONS.threats.id}
      title="What breaks, and what survives"
      lead={THREATS_LEAD}
    >
      <div
        className={cn(
          'grid gap-x-4 border-divider border-b pb-2 font-medium text-label-value-13 uppercase max-md:hidden',
          COLUMNS,
        )}
      >
        <span>Cryptography</span>
        <span>Why it matters</span>
        <span>Path forward</span>
      </div>
      {THREAT_MAP.map((row) => {
        const style = TIER_STYLE[row.tier]
        return (
          <div
            key={row.primitive}
            className={cn(
              'grid gap-x-4 gap-y-2 border-divider border-b py-4 last:border-b-0',
              COLUMNS,
              style.edge,
            )}
          >
            <div>
              <h4 className="font-semibold text-label-value-15">
                {row.primitive}
              </h4>
              <Badge
                type={style.badge}
                padding="regular"
                className={cn(
                  'mt-1.5 inline-block uppercase',
                  style.badgeClassName,
                )}
              >
                {row.statusLabel}
              </Badge>
              <div className="mt-1.5 text-paragraph-13 text-secondary">
                <Prose>{row.whereUsed}</Prose>
              </div>
            </div>
            <div className="text-paragraph-14">
              <PhoneLabel>Why it matters</PhoneLabel>
              <Prose>{row.whatBreaks}</Prose>
            </div>
            <div className="text-paragraph-14">
              <PhoneLabel>Path forward</PhoneLabel>
              <Prose>{row.replacement}</Prose>
            </div>
          </div>
        )
      })}
    </ArticleSection>
  )
}
