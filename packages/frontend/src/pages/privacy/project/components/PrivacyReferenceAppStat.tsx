import { ProjectSummaryStat } from '~/components/projects/ProjectSummaryStat'
import { PrivacyDeliverySummary } from '~/components/projects/sections/privacy/PrivacyDelivery'
import type { PrivacyReferenceApp } from '~/server/features/privacy/utils/getPrivacyReferenceApp'
import {
  getReferenceAppLabel,
  getReferenceAppNotes,
  REFERENCE_APP,
} from '../../referenceAppUi'

interface Props {
  app: PrivacyReferenceApp
}

export function PrivacyReferenceAppStat({ app }: Props) {
  const notes = getReferenceAppNotes(app)

  return (
    <ProjectSummaryStat
      title={REFERENCE_APP.title}
      tooltip={REFERENCE_APP.tooltip}
      valueClassName="flex flex-col gap-0.5 max-md:items-end"
      value={
        <>
          <a
            href={`#${REFERENCE_APP.detailsId}`}
            onClick={() => {
              const details = document.getElementById(REFERENCE_APP.detailsId)
              if (details instanceof HTMLDetailsElement) details.open = true
            }}
            className="flex items-center gap-1.5 hover:underline"
          >
            <img
              src={app.iconUrl}
              alt=""
              className="size-5 shrink-0 rounded-sm"
            />
            {getReferenceAppLabel(app)}
          </a>
          <PrivacyDeliverySummary app={app} />
          {notes.length > 0 && (
            <span className="font-medium text-paragraph-12 text-secondary">
              {notes.join(', ')}
            </span>
          )}
        </>
      }
    />
  )
}
