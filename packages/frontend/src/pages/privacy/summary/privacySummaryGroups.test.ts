import type { PrivacyField } from '@l2beat/config'
import { expect } from 'earl'
import {
  getPrivacyAnonymitySetType,
  type PrivacyAnonymitySetType,
} from '~/server/features/privacy/anonymity-set/getPrivacyAnonymitySetSeries'
import type { PrivacySummaryEntry } from '~/server/features/privacy/getPrivacySummaryEntries'
import { ps } from '~/server/projects'
import { getPrivacySummaryGroups } from './privacySummaryGroups'

function entry(
  id: string,
  protects: PrivacyField,
  category: PrivacySummaryEntry['category']['id'] = 'pool',
): PrivacySummaryEntry {
  const fields: Partial<PrivacySummaryEntry> = {
    id,
    promise: { protects, text: '' },
    category: { id: category, label: '', description: '' },
  }
  return fields as PrivacySummaryEntry
}

describe(getPrivacySummaryGroups.name, () => {
  it('groups entries by promise in a fixed order, skipping empty groups', () => {
    const groups = getPrivacySummaryGroups([
      entry('a', 'amount'),
      entry('b', 'linkage'),
      entry('c', 'linkage'),
    ])

    expect(
      groups.map((group) => ({
        label: group.label,
        ids: group.entries.map((e) => e.id),
      })),
    ).toEqual([
      { label: 'Link privacy', ids: ['b', 'c'] },
      { label: 'Amount privacy', ids: ['a'] },
    ])
  })

  it('keeps API requests and ballots out of the payment ranking', () => {
    const groups = getPrivacySummaryGroups([
      entry('api', 'linkage', 'anonymousAccess'),
      entry('vote', 'linkage', 'secretBallot'),
      entry('pay', 'linkage'),
    ])
    expect(groups.map((group) => group.field)).toEqual([
      'linkage',
      'anonymousAccess',
      'secretBallot',
    ])
  })

  it('describes the anonymity set as key registrations only for recipient privacy', () => {
    const groups = getPrivacySummaryGroups([
      entry('a', 'linkage'),
      entry('b', 'recipient'),
    ])

    expect(
      groups.map((group) => [group.label, group.anonymitySetTooltip]),
    ).toEqual([
      [
        'Link privacy',
        'Unique depositors over the last 30 complete UTC days, in the largest tracked pool.',
      ],
      [
        'Recipient privacy',
        'Unique addresses that registered stealth keys in the last 30 complete UTC days.',
      ],
    ])
  })

  it('throws for a promise without a table', () => {
    expect(() => getPrivacySummaryGroups([entry('a', 'sender')])).toThrow(
      'No privacy summary table for protocols protecting sender',
    )
  })

  it('has a table for every promise in it', async () => {
    const projects = await ps.getProjects({ select: ['privacyInfo'] })
    const groups = getPrivacySummaryGroups(
      projects.map((project) =>
        entry(
          project.id,
          project.privacyInfo.promise.protects,
          project.privacyInfo.category.id,
        ),
      ),
    )

    expect(groups.flatMap((group) => group.entries).length).toEqual(
      projects.length,
    )
  })

  // The header names one kind of anonymity set per table, so a project
  // counting another kind would sit under the wrong sentence.
  it('heads every table with the anonymity set type of its projects', async () => {
    const projects = await ps.getProjects({ select: ['privacyInfo'] })
    const groups = getPrivacySummaryGroups(
      projects.map((project) =>
        entry(
          project.id,
          project.privacyInfo.promise.protects,
          project.privacyInfo.category.id,
        ),
      ),
    )

    const typeById = new Map<string, PrivacyAnonymitySetType | undefined>(
      projects.map((project) => [
        project.id,
        getPrivacyAnonymitySetType(project),
      ]),
    )

    for (const group of groups) {
      if (group.anonymitySetType === undefined) continue
      for (const { id } of group.entries) {
        const type = typeById.get(id)
        if (type !== undefined) {
          expect({ id, type }).toEqual({ id, type: group.anonymitySetType })
        }
      }
    }
  })
})
