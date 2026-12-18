/**
 * Indices whose logs are written by code outside this repo, so the test
 * cannot check a rule on them against the source: l2beat/rpc, the prices
 * service and the devops daemon's provider usage collector.
 */
export const EXTERNAL_INDICES = [
  'l2beat-new-rpc*',
  'l2beat-rpc-prod*',
  'l2beat-rpc-prod-*',
  'l2beat-prices-prod-*',
  'provider-usage*',
]
