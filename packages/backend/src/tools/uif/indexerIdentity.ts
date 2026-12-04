export function createIndexerId(name: string, tag: string | undefined) {
  return tag === undefined ? name : `${name}::${tag}`
}

export const INDEXER_NAMES = {
  DA: 'da_indexer',
  DA2: 'da_indexer_v2',
  BLOB: 'blob_indexer',
  BLOB_FEE: 'blob_fee_indexer',
  DEFI_TVL: 'defi_tvl_indexer',
  LIQUID_STAKING: 'liquid_staking_indexer',
  ETHEREUM_STAKING: 'ethereum_staking_indexer',
  ETHEREUM_SUPPLY: 'ethereum_supply_indexer',
  ETHEREUM_STAKING_COMPANIES: 'ethereum_staking_companies_indexer',
  GAS_FEES_DAILY: 'gas_fees_daily_indexer',
  GAS_FEES_TIPS: 'gas_fees_tip_indexer',
  GAS_FEES_MEMPOOL: 'gas_fees_mempool_indexer',
  GAS_FEES_TIP_PAYERS: 'gas_fees_tip_payers_indexer',
  INTEROP_RELAY: 'relay_indexer',
  INTEROP_RECENT_PRICES: 'interop_recent_prices_indexer',
  // TVS
  TVS_BLOCK_TIMESTAMP: 'tvs_block_timestamp_indexer',
  TVS_CHAIN_AMOUNT: 'tvs_chain_amount_indexer',
  TVS_PRICE: 'tvs_price_indexer',
  TVS_CIRCULATING_SUPPLY: 'tvs_circulating_supply_indexer',
  TVS_TOKEN_VALUE: 'tvs_token_value',
  TVS_CLEANER: 'tvs_cleaner',
  PRIVACY_BLOCK_TIMESTAMP: 'privacy_block_timestamp_indexer',
  PRIVACY_FLOW: 'privacy_flow_indexer',
  PRIVACY_ANONYMITY_SET: 'privacy_anonymity_set_indexer',
  PRIVACY_STARKNET_FLOW: 'privacy_starknet_flow_indexer',
  PRIVACY_STARKNET_ANONYMITY_SET: 'privacy_starknet_anonymity_set_indexer',
  PRIVACY_PRICE: 'privacy_price_indexer',
  PRIVACY_RELAYER_ACTIVITY: 'privacy_relayer_activity_indexer',
  PRIVACY_BUCKET_VALUE: 'privacy_bucket_value_indexer',
  ETHEREUM_BLOB_NOTIFIER: 'ethereum_blob_notifier',
  LIVE_BLOBS: 'live_blobs_indexer',
  LIVE_ACTIVITY: 'live_activity',
}
