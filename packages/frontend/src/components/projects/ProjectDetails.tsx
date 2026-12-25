import type { ComponentType } from 'react'
import { LazyHydrate } from '~/components/LazyHydrate'
import { deferModule, useDeferredModule } from '~/utils/deferredModule'
import { timeSeriesDrawing } from '../core/chart/timeSeriesDrawing'
import { markdownRenderer } from '../markdown/markdownRenderer'
import type { LiquidStakingYieldAndExitSectionProps } from './sections/defi/LiquidStakingYieldAndExitSection'
import type { EconomicsSectionProps } from './sections/economics/EconomicsSection'
import type { ProjectDetailsSection } from './sections/types'

// Sections mount only near the viewport, over the server's markup, so the
// page hydrates without their code, which is half of a project page's. They
// render markdown anew when they mount, so they need its renderer too.
const sections = deferModule(async () => {
  // Without waiting for it: a section shows a loader until its chart is in
  void timeSeriesDrawing.load()
  // The largest file first: last, it would share the network with images
  const markdown = markdownRenderer.loadOrThrow()
  const [module] = await Promise.all([import('./renderSection'), markdown])
  return module
})

export interface ProjectDetailsProps {
  nested?: boolean
  parentSection?: string
  items: ProjectDetailsSection[]
  selectedUpdateId?: string
  /**
   * Sections that only one page shows, passed in by that page so their code
   * stays out of every other project page (see e2e/nav-perf).
   */
  pageSections?: PageSections
}

export interface PageSections {
  LiquidStakingYieldAndExitSection?: ComponentType<LiquidStakingYieldAndExitSectionProps>
  EconomicsSection?: ComponentType<EconomicsSectionProps>
}

export function ProjectDetails(props: ProjectDetailsProps) {
  const { module } = useDeferredModule(sections)
  return (
    <div>
      {props.items.map((item, index) => (
        <LazyHydrate
          key={item.props.id}
          className="max-md:border-divider max-md:border-b max-md:last:border-none"
          ready={module !== undefined}
          eager={
            props.nested ||
            (item.type === 'UpdatesSection' && !!props.selectedUpdateId)
          }
        >
          {module?.renderSection(props, item, index)}
        </LazyHydrate>
      ))}
    </div>
  )
}
