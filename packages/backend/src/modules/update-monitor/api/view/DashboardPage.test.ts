import type { ProjectPrivacyInfo } from '@l2beat/config'
import type { WatchMonitorRecord } from '@l2beat/database'
import { Hash256, ProjectId, UnixTime } from '@l2beat/shared-pure'
import { expect, mockObject } from 'earl'
import type { ClassifiedWatch } from '../../../watch-monitor/api/WatchMonitorController'
import { renderDashboardPage } from './DashboardPage'
import type { GroupingProjectConfig } from './groupProjects'

const DEPLOYMENT = { startedAt: '2026-07-29T10:30:00.000Z' }

describe(renderDashboardPage.name, () => {
  it('renders the running revision and start time', () => {
    const commitSha = '1234567890abcdef'
    const startedAt = '2026-07-29T10:30:00.000Z'

    const html = renderDashboardPage(
      [],
      [],
      new Set(),
      { commitSha, startedAt },
      undefined,
    )

    expect(
      html.includes(`Running since <time dateTime="${startedAt}">`),
    ).toEqual(true)
    expect(html.includes(commitSha)).toEqual(true)
    expect(
      html.includes(`https://github.com/l2beat/l2beat/commit/${commitSha}`),
    ).toEqual(true)
  })

  describe('watch section', () => {
    it('is absent when the WatchMonitor module is disabled', () => {
      const html = renderDashboardPage([], [], new Set(), DEPLOYMENT, undefined)

      expect(html.includes('Watches (offchain)')).toEqual(false)
    })

    it('says so when no public watch is configured', () => {
      const html = renderDashboardPage([], [], new Set(), DEPLOYMENT, [])

      expect(html.includes('Watches (offchain)')).toEqual(true)
      expect(html.includes('No public watches configured')).toEqual(true)
      const sectionHeader = html.slice(
        html.indexOf('Watches (offchain)'),
        html.indexOf('No public watches configured'),
      )
      expect(sectionHeader.includes('No changes detected')).toEqual(false)
    })

    it('keeps project groups and flags the section when watches fail to load', () => {
      const html = renderDashboardPage(
        [{ name: 'railgun', changes: {} }],
        [],
        new Set(),
        DEPLOYMENT,
        'unavailable',
      )

      expect(html.includes('RAILGUN')).toEqual(true)
      expect(html.includes('Watch status unavailable')).toEqual(true)
      expect(html.includes('No changes detected')).toEqual(true)
    })

    it('does not report unchecked watches as a clean result', () => {
      const html = renderDashboardPage([], [], new Set(), DEPLOYMENT, [
        quietWatch('quiet-watch'),
        disabledWatch('disabled-watch'),
      ])

      const sectionHeader = html.slice(
        html.indexOf('Watches (offchain)'),
        html.indexOf('quiet-watch'),
      )
      expect(sectionHeader.includes('1 not checked')).toEqual(true)
      expect(sectionHeader.includes('No changes detected')).toEqual(false)
    })

    it('counts the kept diff of a stale watch as a change', () => {
      const html = renderDashboardPage([], [], new Set(), DEPLOYMENT, [
        { ...changedWatch('stale-watch'), status: 'stale' },
      ])

      expect(html.includes('Changes in 1 watch · 1 watch failing')).toEqual(
        true,
      )
    })

    it('claims no last success for a watch that publishes no record', () => {
      const html = renderDashboardPage([], [], new Set(), DEPLOYMENT, [
        disabledWatch('disabled-watch'),
        failedWatch('failed-watch'),
      ])

      expect(html.includes('Disabled · last success')).toEqual(false)
      expect(
        html.includes('Failed (no successful run) · last success never'),
      ).toEqual(true)
    })

    it('renders a pending diff as colored unified-diff lines', () => {
      const html = renderDashboardPage([], [], new Set(), DEPLOYMENT, [
        changedWatch('sequencer-docs'),
      ])

      expect(html.includes('sequencer-docs')).toEqual(true)
      expect(html.includes('DIFF')).toEqual(true)
      expect(html.includes('Changes in 1 watch')).toEqual(true)
      expect(html.includes('2 pending · 1 changed')).toEqual(true)
      expect(html.includes('-     version: &quot;1&quot;')).toEqual(true)
      expect(html.includes('+     version: &quot;2&quot;')).toEqual(true)
    })

    it('lists failing watches before changed and quiet ones', () => {
      const html = renderDashboardPage([], [], new Set(), DEPLOYMENT, [
        quietWatch('quiet-watch'),
        changedWatch('changed-watch'),
        failedWatch('failed-watch'),
      ])

      const failed = html.indexOf('failed-watch')
      const changed = html.indexOf('changed-watch')
      const quiet = html.indexOf('quiet-watch')
      expect(failed).toBeGreaterThan(-1)
      expect(failed).toBeLessThan(changed)
      expect(changed).toBeLessThan(quiet)
      expect(html.includes('1 watch failing')).toEqual(true)
    })

    it('is hidden by an emoji filter, since watches have no assignees', () => {
      const projects = [{ name: 'railgun', changes: {} }]
      const configs = [
        {
          id: ProjectId('railgun'),
          privacyInfo: mockObject<ProjectPrivacyInfo>(),
        } as GroupingProjectConfig,
      ]
      const watches = [changedWatch('changed-watch')]

      const unfiltered = renderDashboardPage(
        projects,
        configs,
        new Set(),
        DEPLOYMENT,
        watches,
      )
      const filtered = renderDashboardPage(
        projects,
        configs,
        new Set(),
        DEPLOYMENT,
        watches,
        '🐝',
      )

      expect(unfiltered.includes('Watches (offchain)')).toEqual(true)
      expect(filtered.includes('RAILGUN')).toEqual(true)
      expect(filtered.includes('Watches (offchain)')).toEqual(false)
    })
  })
})

function record(name: string): WatchMonitorRecord {
  return {
    name,
    timestamp: UnixTime(1_780_000_000),
    configHash: Hash256.random(),
    isPublic: true,
    values: {},
    pendingNotifications: [],
    lastAttemptAt: UnixTime(1_780_000_000),
    lastAttemptId: null,
    lastAttemptConfigHash: null,
    lastError: null,
  }
}

function changedWatch(name: string): ClassifiedWatch {
  return {
    location: { name, kind: 'global', path: `/watches/${name}` },
    status: 'changes',
    record: record(name),
    pending: {
      name,
      kind: 'global',
      runTimestamp: UnixTime(1_780_000_000),
      pendingItems: 2,
      changedPaths: 1,
      diff: [
        {
          key: 'docs',
          changes: [{ path: ['version'], before: '1', after: '2' }],
        },
      ],
    },
  }
}

function quietWatch(name: string): ClassifiedWatch {
  return {
    location: { name, kind: 'project', path: `/projects/${name}` },
    status: 'up-to-date',
    record: record(name),
    pending: undefined,
  }
}

function failedWatch(name: string): ClassifiedWatch {
  return {
    location: { name, kind: 'global', path: `/watches/${name}` },
    status: 'failed',
    record: { ...record(name), timestamp: null, values: null },
    pending: undefined,
  }
}

function disabledWatch(name: string): ClassifiedWatch {
  return {
    location: { name, kind: 'global', path: `/watches/${name}` },
    status: 'disabled',
    record: undefined,
    pending: undefined,
  }
}
