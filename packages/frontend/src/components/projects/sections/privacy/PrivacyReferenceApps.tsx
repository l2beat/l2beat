import { Fragment, type ReactNode } from 'react'
import { CustomLink } from '~/components/link/CustomLink'
import { ChevronIcon } from '~/icons/Chevron'
import { CustomLinkIcon } from '~/icons/Outlink'
import { PRIVACY_CHIP_BASE_CLASS_NAME } from '~/pages/privacy/privacyChips'
import {
  type DeliveryPart,
  getCheckedAppSourceLabel,
  getReferenceAppDelivery,
  getReferenceAppLabel,
  getReferenceAppSince,
  getReferenceAppSource,
  REFERENCE_APP,
} from '~/pages/privacy/referenceAppUi'
import type { PrivacyReferenceApp } from '~/server/features/privacy/utils/getPrivacyReferenceApp'
import { cn } from '~/utils/cn'
import { formatDate } from '~/utils/dates'
import { DOT_SEPARATOR } from '~/utils/dotSeparator'
import { DeliveryIcon } from './PrivacyDelivery'

const CHIPS = {
  // Blue-grey, since green would read as a privacy verdict the app may not earn.
  reference: {
    label: REFERENCE_APP.referenceChip,
    className:
      'border-[#CCDBFF] bg-[#D5E5F1] text-secondary dark:border-[#1B3C54] dark:bg-[#192E3C]',
  },
  checked: {
    label: REFERENCE_APP.checkedChip,
    className: 'text-[#5D1111] bg-[#FFC9C9] border-[#E06565]',
  },
} as const

// LazyHydrate replaces the offscreen HTML on the first jump from the header.
function openLinkedApp(details: HTMLDetailsElement | null) {
  if (!details) return
  const open = () => {
    if (window.location.hash === `#${details.id}`) details.open = true
  }
  open()
  window.addEventListener('hashchange', open)
  return () => window.removeEventListener('hashchange', open)
}

/** The reference app first, then the other apps checked against it. */
export function PrivacyReferenceApps({
  app,
  software,
}: {
  app: PrivacyReferenceApp
  software?: string
}) {
  const otherApps = app.checkedApps.length
  const source = getReferenceAppSource(app, formatDate)
  const delivery = getReferenceAppDelivery(app)

  return (
    <details
      ref={openLinkedApp}
      id={REFERENCE_APP.detailsId}
      className="group/apps mt-4 scroll-mt-section-nav rounded-lg border border-divider"
    >
      <summary className="flex cursor-pointer list-none items-center gap-3 rounded-lg px-3 py-2.5 marker:hidden hover:bg-surface-secondary md:px-4 [&::-webkit-details-marker]:hidden">
        <img src={app.iconUrl} alt="" className="size-6 shrink-0 rounded-sm" />
        <span className="flex min-w-0 grow flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
          <span className="text-paragraph-14">
            Reference app <strong>{getReferenceAppLabel(app)}</strong>
          </span>
          <span className="text-paragraph-13 text-secondary">
            {otherApps
              ? `Build details and ${otherApps} other ${otherApps === 1 ? 'app' : 'apps'}`
              : 'Build details'}
          </span>
        </span>
        <ChevronIcon className="size-3.5 shrink-0 transition-transform group-open/apps:rotate-180" />
      </summary>
      <div className="flex items-baseline justify-between gap-2 border-divider border-t px-4 pt-3">
        <span className="font-medium text-paragraph-12 uppercase tracking-wide">
          {REFERENCE_APP.listTitle}
        </span>
        <CustomLink
          href={REFERENCE_APP.methodologyHref}
          className="text-paragraph-13"
        >
          {REFERENCE_APP.methodologyLink}
        </CustomLink>
      </div>
      <ul className="divide-y divide-divider">
        <AppRow
          iconUrl={app.iconUrl}
          name={app.name}
          href={app.url}
          version={app.version}
          chip="reference"
        >
          <Meta
            parts={[
              getReferenceAppSince(app, formatDate),
              source.commit ? (
                <>
                  {source.label}{' '}
                  <CustomLink href={source.commit.href}>
                    {source.commit.label}
                  </CustomLink>
                </>
              ) : (
                source.label
              ),
            ]}
          />
          <dl className="mt-2 grid grid-cols-1 gap-y-2 text-paragraph-13 sm:grid-cols-[auto_1fr] sm:gap-x-4 sm:gap-y-1.5 md:text-paragraph-14">
            {delivery.parts.map((part) => (
              <DeliveryLine key={part.id} part={part}>
                {part.description}
                {part.href && (
                  <>
                    {' '}
                    <CustomLink href={part.href} className="whitespace-nowrap">
                      {REFERENCE_APP.rebuildLink}
                    </CustomLink>
                  </>
                )}
              </DeliveryLine>
            ))}
          </dl>
          {delivery.check && (
            <p className="mt-1 pl-5.5 text-paragraph-13 text-secondary md:text-paragraph-14">
              {delivery.check.label}
              {delivery.check.value && (
                <>
                  {' '}
                  <span className="break-all font-mono text-2xs text-primary md:text-xs">
                    {delivery.check.value}
                  </span>
                </>
              )}
            </p>
          )}
          {software && <p className="mt-2 text-paragraph-14">{software}</p>}
        </AppRow>
        {app.checkedApps.map((checkedApp) => (
          <AppRow
            key={checkedApp.name}
            iconUrl={checkedApp.iconUrl}
            name={checkedApp.name}
            chip="checked"
          >
            <p className="text-paragraph-14 md:text-paragraph-15">
              {checkedApp.finding}
            </p>
            <Meta
              parts={[
                checkedApp.fix && (
                  <>
                    <span className="font-medium">
                      {REFERENCE_APP.fixLabel}:
                    </span>{' '}
                    {checkedApp.fix}
                  </>
                ),
                <CustomLink
                  key="source"
                  href={checkedApp.source}
                  className="whitespace-nowrap"
                >
                  {getCheckedAppSourceLabel(checkedApp, formatDate)}
                </CustomLink>,
              ]}
            />
          </AppRow>
        ))}
      </ul>
    </details>
  )
}

function AppRow({
  iconUrl,
  name,
  href,
  version,
  chip,
  children,
}: {
  iconUrl: string
  name: string
  href?: string
  version?: string
  chip: keyof typeof CHIPS
  children: ReactNode
}) {
  return (
    <li className="flex items-start gap-3 px-4 py-3">
      <img src={iconUrl} alt="" className="mt-0.5 size-6 shrink-0 rounded-sm" />
      <div className="flex min-w-0 flex-col gap-0.5">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          {href ? (
            <CustomLink
              href={href}
              variant="plain"
              underline={false}
              className="inline-flex items-center gap-0.5 font-bold hover:underline"
            >
              {name}
              <CustomLinkIcon className="size-3.5 fill-current" />
            </CustomLink>
          ) : (
            <span className="font-bold">{name}</span>
          )}
          {version && (
            <span className="text-paragraph-13 text-secondary">v{version}</span>
          )}
          <span
            className={cn(
              PRIVACY_CHIP_BASE_CLASS_NAME,
              'uppercase',
              CHIPS[chip].className,
            )}
          >
            {CHIPS[chip].label}
          </span>
        </div>
        {children}
      </div>
    </li>
  )
}

/** One half of the delivery: its symbol, its word and what it means. */
function DeliveryLine({
  part,
  children,
}: {
  part: DeliveryPart
  children: ReactNode
}) {
  return (
    <div className="flex flex-col gap-0.5 sm:contents">
      <dt className="flex items-start gap-1.5 font-bold text-primary sm:whitespace-nowrap">
        <DeliveryIcon part={part} className="mt-[0.15em] size-4" />
        {part.label}
      </dt>
      <dd className="text-secondary max-sm:pl-5.5">{children}</dd>
    </div>
  )
}

/** Secondary details on one line, separated by dots. */
function Meta({ parts }: { parts: ReactNode[] }) {
  return (
    <p className="text-paragraph-13 text-secondary md:text-paragraph-14">
      {parts.filter(Boolean).map((part, i) => (
        <Fragment key={i}>
          {i > 0 && DOT_SEPARATOR}
          {part}
        </Fragment>
      ))}
    </p>
  )
}
