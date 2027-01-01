import type { PartyProperty } from '@l2beat/config'
import { useState } from 'react'
import { RadioGroup, RadioGroupItem } from '~/components/core/RadioGroup'
import { PARTY_PROPERTIES } from '~/components/parties/partyDetails'
import { PrimaryCard } from '~/components/primary-card/PrimaryCard'
import { TableSectionHeader } from '~/components/table/TableSectionHeader'
import { PrivacyRosetteLegend } from '../../rosette/PrivacyRosetteLegend'
import type { PrivacySummaryGroup } from '../privacySummaryGroups'
import { PrivacySummaryTable } from './PrivacySummaryTable'

/**
 * Groups stack at every width: the page content tops out near 1180px, so two
 * side by side would each be narrower than their table.
 */
export function PrivacySummaryTables({
  groups,
}: {
  groups: PrivacySummaryGroup[]
}) {
  const [property, setProperty] = useState<PartyProperty | 'all'>('all')
  return (
    <div className="mt-4 flex flex-col gap-4">
      <PrivacyRosetteLegend />
      <RadioGroup
        name="sovereigntyProperty"
        aria-label="Compare one property"
        value={property}
        onValueChange={(value) => setProperty(value as PartyProperty | 'all')}
      >
        <RadioGroupItem value="all">All</RadioGroupItem>
        {Object.entries(PARTY_PROPERTIES).map(([id, label]) => (
          <RadioGroupItem key={id} value={id}>
            {label}
          </RadioGroupItem>
        ))}
      </RadioGroup>
      {groups.map((group) => (
        <PrivacySummaryGroupCard
          key={group.field}
          group={group}
          property={property}
        />
      ))}
    </div>
  )
}

function PrivacySummaryGroupCard({
  group,
  property,
}: {
  group: PrivacySummaryGroup
  property: PartyProperty | 'all'
}) {
  return (
    <PrimaryCard className="flex min-w-0 flex-col">
      <TableSectionHeader
        title={group.label}
        description={group.description}
        count={group.entries.length}
      />
      <div className="min-w-0">
        <PrivacySummaryTable
          key={property}
          property={property}
          entries={group.entries}
          hiddenColumns={group.hiddenColumns}
          anonymitySetTooltip={group.anonymitySetTooltip}
        />
      </div>
    </PrimaryCard>
  )
}
