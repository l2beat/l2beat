import type { OsiLicense } from '@l2beat/config'
import type { ReactNode } from 'react'
import { CheckIcon } from '~/icons/Check'
import { ClockIcon } from '~/icons/Clock'
import { InfoIcon } from '~/icons/Info'
import { RoundedWarningIcon } from '~/icons/RoundedWarning'
import type { ResolvedCropEvaluation } from './crops'

type FindingKind = 'missing' | 'good' | 'info' | 'notReviewed'

const FINDING: Record<FindingKind, { label: string; icon: ReactNode }> = {
  missing: {
    label: 'What is missing',
    icon: <RoundedWarningIcon sentiment="warning" className="size-4" />,
  },
  good: {
    label: "What's good",
    icon: <CheckIcon className="size-4 fill-none stroke-2 stroke-crop-good" />,
  },
  info: {
    label: 'Additional consideration',
    icon: <InfoIcon className="size-4 fill-link" />,
  },
  notReviewed: {
    label: 'Not reviewed yet',
    icon: (
      <ClockIcon className="size-4 text-secondary [&_path]:stroke-current" />
    ),
  },
}

/** The findings in full, the problems first, each marked by what it means for the rating. */
export function CropFindings({
  evaluation,
  ossification,
}: {
  evaluation: ResolvedCropEvaluation
  ossification: string[]
}) {
  // A property the protocol makes no claim to has nothing to tick off.
  const pointKind = evaluation.status === 'fullyTransparent' ? 'info' : 'good'
  return (
    <ul className="flex flex-col gap-2 text-pretty text-paragraph-14">
      {evaluation.missing.map((item) => (
        <Finding key={item} kind="missing">
          {item}
        </Finding>
      ))}
      {evaluation.license && (
        <Finding kind="good">
          <CropLicenseText license={evaluation.license} />
        </Finding>
      )}
      {evaluation.points.map((item) => (
        <Finding key={item} kind={pointKind}>
          {item}
        </Finding>
      ))}
      {evaluation.additionalConsiderations.map((item) => (
        <Finding key={item} kind="info">
          {item}
        </Finding>
      ))}
      {/* A measurement and not a strength: a low score belongs here too, so no tick. */}
      {ossification.length > 0 && (
        <Finding kind="info">
          <span className="font-medium">Ossification.</span>{' '}
          {ossification.join(' ')}
        </Finding>
      )}
      {evaluation.notReviewed.map((item) => (
        <Finding key={item} kind="notReviewed">
          <span className="font-medium">Not reviewed yet:</span> {item}
        </Finding>
      ))}
    </ul>
  )
}

function Finding({
  kind,
  children,
}: {
  kind: FindingKind
  children: ReactNode
}) {
  const { label, icon } = FINDING[kind]
  return (
    <li className="flex gap-2 text-primary">
      <span title={label} className="mt-0.5 flex size-4 shrink-0">
        <span aria-hidden>{icon}</span>
        <span className="sr-only">{label}: </span>
      </span>
      <span>{children}</span>
    </li>
  )
}

function CropLicenseText({ license }: { license: OsiLicense }) {
  return (
    <>
      {'License: '}
      <a
        href={license.url}
        target="_blank"
        rel="noreferrer noopener"
        className="text-link underline"
      >
        {license.name}
      </a>
      <span className="text-secondary">{` (${license.spdxId}, OSI approved)`}</span>
    </>
  )
}

export function CropBullet({ children }: { children: ReactNode }) {
  return (
    <li className="flex gap-2 text-primary">
      <span
        aria-hidden
        className="mt-[7px] size-1 shrink-0 rounded-full bg-current opacity-50"
      />
      <span>{children}</span>
    </li>
  )
}
