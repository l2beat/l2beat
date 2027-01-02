import { useMemo } from 'react'
import { PrimaryCard } from '~/components/primary-card/PrimaryCard'
import { TableFilters } from '~/components/table/filters/TableFilters'
import { useFilteredEntries } from '~/components/table/filters/UseFilterEntries'
import { TableSortingProvider } from '~/components/table/sorting/TableSortingContext'
import { WalkAwayNotPassedIcon } from '~/icons/WalkAwayNotPassed'
import { WalkAwayPassedIcon } from '~/icons/WalkAwayPassed'
import type { L2ArchivedEntry } from '~/server/features/layer2s/archived/getL2ArchivedEntries'
import { L2ArchivedTable } from './table/L2ArchivedTable'

// Both sections always render, so a section the filters empty shows
// the table's own "No results" state instead of disappearing.
const WALK_AWAY_SECTIONS = [
  {
    verdict: 'passed',
    title: 'Pass the walkaway test',
    description: 'Users can exit in the absence of operators.',
    icon: <WalkAwayPassedIcon className="size-5 shrink-0 fill-positive" />,
  },
  {
    verdict: 'not-passed',
    title: 'Do not pass the walkaway test',
    description:
      "Users cannot count on exiting in the absence of operators, or the project's contracts were exploited.",
    icon: <WalkAwayNotPassedIcon className="size-5 shrink-0 fill-negative" />,
  },
] as const

interface Props {
  entries: L2ArchivedEntry[]
}

export function L2ArchivedTableSection(props: Props) {
  const entries = useFilteredEntries(props.entries)
  const sections = useMemo(
    () =>
      WALK_AWAY_SECTIONS.map((section) => ({
        ...section,
        entries: entries.filter((entry) => entry.walkAway === section.verdict),
      })),
    [entries],
  )

  const initialSort = {
    id: 'total',
    desc: true,
  }

  return (
    <>
      <TableFilters
        className="max-md:mt-4 max-md:px-4"
        entries={props.entries}
      />
      {sections.map(({ verdict, ...section }) => (
        <PrimaryCard key={verdict} className="mt-4">
          <TableSortingProvider initialSort={initialSort}>
            <L2ArchivedTable {...section} />
          </TableSortingProvider>
        </PrimaryCard>
      ))}
    </>
  )
}
