import type { PartySlice, ProjectParties } from '@l2beat/config'
import { CustomLink } from '~/components/link/CustomLink'
import { Markdown } from '~/components/markdown/Markdown'
import { PARTIES } from '~/components/parties/partiesUi'
import {
  getPartyBlockId,
  getPartyHolder,
  getRatingCount,
  PARTY_PROPERTIES,
  PARTY_RATING_LINK,
  PARTY_RISK,
  PARTY_SCOPE_LABEL,
} from '~/components/parties/partyDetails'
import { GrissiniStick } from '~/components/rosette/grissini/GrissiniStick'
import { ArrowRightIcon } from '~/icons/ArrowRight'
import { SvgIcon } from '~/icons/SvgIcon'
import { ADVICE } from '~/pages/privacy/adviceUi'
import { PRIVACY_METHODOLOGY_PATH } from '~/pages/privacy/methodology/paths'
import type { PrivacyReferenceApp } from '~/server/features/privacy/utils/getPrivacyReferenceApp'
import { cn } from '~/utils/cn'
import {
  sentimentToOpaqueBgColor,
  sentimentToTextColor,
  sentimentToTransparentBgColor,
} from '~/utils/sentiment'
import { ProjectSection } from '../ProjectSection'
import { PrivacyReferenceApps } from '../privacy/PrivacyReferenceApps'
import type { ProjectSectionProps } from '../types'
import { PartyImprovements } from './PartyImprovements'
import { PartyNavigation } from './PartyNavigation'

export interface PartiesSectionProps extends ProjectSectionProps {
  parties: ProjectParties
  referenceApp?: PrivacyReferenceApp
  software?: string
  hasAdvice?: boolean
}

export function PartiesSection({
  parties,
  referenceApp,
  software,
  hasAdvice,
  ...sectionProps
}: PartiesSectionProps) {
  return (
    <ProjectSection {...sectionProps}>
      <div className="flex flex-col items-center gap-3 md:flex-row md:gap-6">
        <PartyNavigation
          parties={parties}
          isUnderReview={sectionProps.isUnderReview}
        />
        <div className="space-y-1 text-pretty text-paragraph-15 md:text-paragraph-16">
          <p>
            <strong>{PARTY_SCOPE_LABEL}:</strong> {parties.scope}
          </p>
          {hasAdvice && (
            <p>
              We assume you follow the{' '}
              <CustomLink href={`#${ADVICE.sectionId}`}>
                privacy steps
              </CustomLink>
              {referenceApp && ' with the reference app'}.
            </p>
          )}
          <p className="text-paragraph-13 text-secondary">
            {!sectionProps.isUnderReview && `${getRatingCount(parties)} `}
            <CustomLink href={PRIVACY_METHODOLOGY_PATH}>
              {PARTY_RATING_LINK}
            </CustomLink>
          </p>
        </div>
      </div>
      {!sectionProps.isUnderReview && <PartyImprovements parties={parties} />}
      {referenceApp ? (
        <PrivacyReferenceApps app={referenceApp} software={software} />
      ) : software ? (
        <p className="mt-3 text-paragraph-15">{software}</p>
      ) : null}
      <ul className="mt-5 space-y-5">
        {parties.slices.map((slice) => (
          <Party key={slice.id} slice={slice} />
        ))}
      </ul>
    </ProjectSection>
  )
}

function Party({ slice }: { slice: PartySlice }) {
  return (
    <li
      id={getPartyBlockId(slice.id)}
      className="group/party scroll-mt-section-nav"
    >
      <div
        className={cn(
          'flex overflow-hidden rounded-lg',
          sentimentToTransparentBgColor(slice.sentiment),
        )}
      >
        <GrissiniStick
          sentiment={slice.sentiment}
          className="h-auto w-1.5 shrink-0 rounded-none"
        />
        <div className="flex grow flex-wrap items-center justify-between gap-x-2 gap-y-0.5 px-3 py-2.5 md:px-4 md:py-3">
          <h3 className="flex items-center gap-2 font-bold text-heading-18">
            {slice.label}
            <a
              href={`#${PARTIES.sectionId}`}
              className="hidden size-6 shrink-0 items-center justify-center rounded text-link hover:bg-surface-primary group-target/party:flex"
              aria-label="Back to the Sovereignty rosette"
              title="Back to the Sovereignty rosette"
            >
              <ArrowRightIcon className="-rotate-90 size-4 fill-current" />
            </a>
          </h3>
          <span
            className={cn(
              'text-right font-bold text-label-value-15 md:text-label-value-16',
              sentimentToTextColor(slice.sentiment, { vibrant: true }),
            )}
          >
            {slice.value}
          </span>
          <p className="w-full text-paragraph-13 text-secondary md:text-paragraph-14">
            {getPartyHolder(slice)}
          </p>
        </div>
      </div>
      <ul className="mt-1 divide-y divide-divider/60 md:mx-4">
        {slice.cells.map((cell) => (
          <Power
            key={cell.property}
            id={`${getPartyBlockId(slice.id)}-${cell.property}`}
            cell={cell}
          />
        ))}
      </ul>
    </li>
  )
}

function Power({
  id,
  cell,
}: {
  id: string
  cell: PartySlice['cells'][number]
}) {
  const sources = cell.sources?.filter((source) => 'url' in source)
  const sourceCount =
    sources?.length === 1 ? '1 source' : `${sources?.length ?? 0} sources`
  return (
    <li
      id={id}
      className="flex scroll-mt-section-nav-card items-start gap-2 py-3 md:gap-4"
    >
      <span
        className="flex h-5.5 w-20 shrink-0 items-center gap-1.5 font-semibold text-label-value-12 uppercase tracking-wide md:h-6 md:w-22 md:gap-2"
        title={PARTY_RISK[cell.sentiment]}
      >
        {cell.sentiment === 'UnderReview' ? (
          <span aria-hidden="true">?</span>
        ) : (
          <span
            className={cn(
              'h-4 w-1 rounded-full',
              sentimentToOpaqueBgColor(cell.sentiment),
            )}
          />
        )}
        {PARTY_PROPERTIES[cell.property]}
        <span className="sr-only"> {PARTY_RISK[cell.sentiment]}</span>
      </span>
      <div className="min-w-0 grow text-paragraph-15 md:text-paragraph-16">
        {sources?.length ? (
          <details className="group/sources">
            <summary className="cursor-pointer list-none marker:hidden md:flex md:items-baseline md:justify-between md:gap-4 [&::-webkit-details-marker]:hidden">
              <Markdown inline>{cell.text}</Markdown>{' '}
              <span
                className="inline-flex shrink-0 items-center gap-1 align-middle text-paragraph-13 text-secondary tabular-nums group-open/sources:text-link group-hover/sources:text-link"
                title={sourceCount}
              >
                <SvgIcon
                  width="15"
                  height="15"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.25"
                  strokeLinejoin="round"
                >
                  <path d="M8 4Q5 2 1 3v10q4-1 7 1 3-2 7-1V3Q11 2 8 4v10" />
                </SvgIcon>
                <span aria-hidden>{sources.length}</span>
                <span className="sr-only">{sourceCount}</span>
              </span>
            </summary>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-paragraph-14 [overflow-wrap:anywhere]">
              {sources.map((source, i) => (
                <li key={i}>
                  <CustomLink href={source.url}>{source.title}</CustomLink>
                </li>
              ))}
            </ul>
          </details>
        ) : (
          <Markdown inline>{cell.text}</Markdown>
        )}
      </div>
    </li>
  )
}
