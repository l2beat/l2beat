import type { PartyVerb } from '@l2beat/config'
import { useState } from 'react'
import { RadioGroup, RadioGroupItem } from '~/components/core/RadioGroup'
import { PARTY_VERBS } from '~/components/parties/partyDetails'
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
  const [power, setPower] = useState<PartyVerb | 'all'>('all')
  return (
    <div className="mt-4 flex flex-col gap-4">
      <PrivacyRosetteLegend />
      <RadioGroup
        name="privacyPower"
        aria-label="Compare powers"
        value={power}
        onValueChange={(value) => setPower(value as PartyVerb | 'all')}
      >
        <RadioGroupItem value="all">All powers</RadioGroupItem>
        {Object.entries(PARTY_VERBS).map(([verb, label]) => (
          <RadioGroupItem key={verb} value={verb}>
            {label}
          </RadioGroupItem>
        ))}
      </RadioGroup>
      {groups.map((group) => (
        <PrivacySummaryGroupCard
          key={group.field}
          group={group}
          power={power}
        />
      ))}
    </div>
  )
}

function PrivacySummaryGroupCard({
  group,
  power,
}: {
  group: PrivacySummaryGroup
  power: PartyVerb | 'all'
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
          key={power}
          power={power}
          entries={group.entries}
          hiddenColumns={group.hiddenColumns}
          anonymitySetTooltip={group.anonymitySetTooltip}
        />
      </div>
    </PrimaryCard>
  )
}
