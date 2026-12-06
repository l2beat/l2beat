import { UnixTime } from '@l2beat/shared-pure'

/**
 * What each protocol held at the last hourly data point before the advisory, in
 * USD: the sum of `TokenValue.valueForProject` at `timestamp`. Kept here
 * because the database drops hourly points after 14 days, which would move the
 * baseline the change is measured from.
 */
export const BN254_BASELINE: {
  timestamp: UnixTime
  values: Partial<Record<string, number>>
} = {
  // 2026-12-06 14:00:00 UTC
  timestamp: UnixTime(1796565600),
  values: {
    'tornado-cash': 453_745_101.03,
    railgun: 86_752_886.0,
    'privacy-pools': 7_969_567.25,
    'privacy-pools-v2': 1_048_766.17,
    'privacy-boost': 681_768.22,
    'tacit-pay': 89_567.76,
    zkmoneyv6: 89_218.49,
    hinkal: 50_286.82,
    zkmoney: 12_714.47,
    payy: 710.5,
    zkapi: 387.15,
  },
}
