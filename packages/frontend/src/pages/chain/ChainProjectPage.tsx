import { HorizontalSeparator } from '~/components/core/HorizontalSeparator'
import { DesktopProjectLinks } from '~/components/projects/links/DesktopProjectLinks'
import { MobileProjectLinks } from '~/components/projects/links/MobileProjectLinks'
import { ProjectInteropMetrics } from '~/components/projects/ProjectInteropMetrics'
import type { ChainProjectPageEntry } from '~/server/features/chains/getChainProjectEntry'
import { getProjectPath } from '~/utils/project/getProjectPath'
import {
  ProjectPage,
  type ProjectPageCommonProps,
} from '../project/ProjectPage'

interface Props extends ProjectPageCommonProps {
  entry: ChainProjectPageEntry
}

export function ChainProjectPage({ entry, ...props }: Props) {
  return (
    <ProjectPage
      {...props}
      project={{ ...entry, isUnderReview: false }}
      header={{ secondLine: 'Network' }}
      intro={
        <div className="mb-3 max-md:hidden">
          <DesktopProjectLinks projectLinks={[]} />
        </div>
      }
      summary={
        <section
          id="summary"
          data-role="nav-section"
          className="w-full scroll-mt-[100vh] border-divider bg-surface-primary px-4 max-md:border-b md:rounded-xl md:px-6 md:py-5"
        >
          <ProjectInteropMetrics interop={entry.interop} />
          {entry.canonicalBridge && (
            <>
              <HorizontalSeparator className="my-4" />
              <div className="flex max-md:items-center max-md:justify-between md:flex-col md:gap-1.5">
                <span className="text-label-value-13 text-primary leading-4">
                  Canonical bridge
                </span>
                <a
                  href={getProjectPath(entry.canonicalBridge.slug)}
                  className="inline-flex w-fit items-center gap-2 font-bold text-label-value-16 hover:underline"
                >
                  <img
                    src={entry.canonicalBridge.icon}
                    alt=""
                    width={20}
                    height={20}
                    className="size-5 shrink-0 rounded-full"
                  />
                  <span>{entry.canonicalBridge.name}</span>
                </a>
              </div>
            </>
          )}
          <HorizontalSeparator className="-mx-4 mt-4 w-[calc(100%+2rem)] md:hidden" />
          <div className="md:hidden">
            <MobileProjectLinks projectLinks={[]} />
          </div>
        </section>
      }
      sections={entry.sections}
    />
  )
}
