import { UnixTime } from '@l2beat/shared-pure'
import { expect } from 'earl'
import type { PrivacySummaryValue } from '../types'
import {
  definePrivacyExitWindow,
  PRIVACY_EXIT_WINDOW,
} from './privacySummaryValues'

describe(definePrivacyExitWindow.name, () => {
  const infinite = { ...PRIVACY_EXIT_WINDOW.infinite, description: 'infinite' }
  const onAction = {
    ...PRIVACY_EXIT_WINDOW.noneOnAction,
    description: 'on action',
  }

  /** Value, colour and description, with an action-only power on servers. */
  function summarize(onchain: PrivacySummaryValue) {
    const { value, sentiment, description } = definePrivacyExitWindow({
      channels: { onchain, app: infinite, servers: onAction },
      walkawayTest: { passed: true },
    })
    return [value, sentiment, description]
  }

  function delay(days: number) {
    return {
      ...PRIVACY_EXIT_WINDOW.delay(days * UnixTime.DAY),
      description: 'delay',
    }
  }

  it('takes value, colour and description from the shortest window', () => {
    expect(summarize(delay(7))).toEqual(['7d', 'warning', 'delay'])
  })

  it('lets an action-only power turn a green delay yellow', () => {
    expect(summarize(delay(30))).toEqual(['1mo', 'warning', 'on action'])
  })

  it('reads Infinite in yellow when only an action-only power remains', () => {
    expect(summarize(infinite)).toEqual(['Infinite', 'warning', 'on action'])
  })
})
