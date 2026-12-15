import { expect } from 'earl'
import { availableActions } from './backfills'

describe(availableActions.name, () => {
  it('offers Apply only for a complete result with at least one passing day', () => {
    const job = { status: 'computed', rulesChanged: false } as const
    expect(availableActions({ job, days: [{ status: 'skipped' }] })).toEqual([
      'Cancel',
    ])
    expect(
      availableActions({
        job,
        days: [{ status: 'passed' }, { status: 'pending' }],
      }),
    ).toEqual(['Cancel'])
    expect(
      availableActions({
        job,
        days: [{ status: 'passed' }, { status: 'skipped' }],
      }),
    ).toEqual(['Apply', 'Cancel'])
  })
  it('restarts superseded work instead of resuming or publishing it', () => {
    for (const status of ['running', 'paused', 'computed'] as const) {
      expect(
        availableActions({
          job: { status, rulesChanged: true },
          days: [{ status: 'passed' }],
        }),
      ).toEqual(['Restart', 'Cancel'])
    }
  })
  it('offers Revert only after publication', () => {
    expect(
      availableActions({
        job: { status: 'applied', rulesChanged: false },
        days: [],
      }),
    ).toEqual(['Revert'])
    expect(
      availableActions({
        job: { status: 'reverted', rulesChanged: false },
        days: [],
      }),
    ).toEqual([])
  })
})
