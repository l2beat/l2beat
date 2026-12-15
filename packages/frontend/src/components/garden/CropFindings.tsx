import type { OsiLicense } from '@l2beat/config'
import type { ReactNode } from 'react'
import { cn } from '~/utils/cn'
import type { ResolvedCropEvaluation } from './crops'

/** The findings in full, as the project page lists them. */
export function CropFindings({
  evaluation,
  ossification,
}: {
  evaluation: ResolvedCropEvaluation
  ossification: string[]
}) {
  return (
    <>
      <CropSection
        title="What's good"
        items={evaluation.points}
        license={evaluation.license}
      />
      <CropSection title="What is missing" items={evaluation.missing} />
      <CropSection
        title="Additional considerations"
        items={evaluation.additionalConsiderations}
      />
      <CropSection title="Not reviewed yet" items={evaluation.notReviewed} />
      <CropSection title="Ossification" items={ossification} />
    </>
  )
}

/** The standing caveat for a crop - see `CropDefinition.note`. */
export function CropNote({
  note,
  className,
}: {
  note: string | undefined
  className?: string
}) {
  if (!note) {
    return null
  }
  return <p className={cn('mt-1.5 text-secondary', className)}>{note}</p>
}

function CropSection({
  title,
  items,
  license,
}: {
  title: string
  items: string[]
  /** Rendered as the first bullet. */
  license?: OsiLicense | undefined
}) {
  if (!license && items.length === 0) {
    return null
  }
  return (
    <div>
      <p className="font-semibold text-paragraph-14 text-primary">{title}</p>
      <ul className="mt-1 flex flex-col gap-1">
        {license && (
          <CropBullet>
            <CropLicenseText license={license} />
          </CropBullet>
        )}
        {items.map((item) => (
          <CropBullet key={item}>{item}</CropBullet>
        ))}
      </ul>
    </div>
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
