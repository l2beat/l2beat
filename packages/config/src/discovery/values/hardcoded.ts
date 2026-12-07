/*
      ====== IMPORTANT NOTICE ======

EDIT THIS FILE ONLY WHEN YOU KNOW WHAT YOU ARE DOING

This file hardcodes protocol parameters that discovery cannot fetch from the
blockchain: offchain node configuration, consensus-spec constants and
contract literals without getters. Every entry should link to its source.

Updating this file should be a conscious decision preceded by the research.

DO NOT UPDATE THIS FILE ONLY TO FIX THE TESTS
UNDERSTAND WHAT YOU ARE DOING BEFORE YOU UPDATE THIS FILE
*/

const ETHEREUM_BLOCK_TIME_SECONDS = 12

export const HARDCODED = {
  ETHEREUM: {
    BLOCK_TIME_SECONDS: ETHEREUM_BLOCK_TIME_SECONDS,
    // These constants are part of the consensus specification rather than
    // historical execution-layer state available to discovery.
    // https://ethereum.github.io/consensus-specs/specs/electra/beacon-chain/
    SLOTS_PER_EPOCH: 32,
    MIN_ACTIVATION_BALANCE_ETH: 32,
    MAX_EFFECTIVE_BALANCE_ETH: 2_048,
    MAX_ACTIVATION_CHURN_ETH_PER_EPOCH: 256,
  },
  GNOSIS: {
    // https://docs.gnosischain.com/about/networks/mainnet#key-parameters
    BLOCK_TIME_SECONDS: 5,
    MIN_VALIDATOR_STAKE_GNO: 1,
  },
  POLYGON_POS: {
    // These values are part of Polygon's node configuration rather than
    // historical Ethereum state available to discovery.
    // https://docs.polygon.technology/pos/architecture/heimdall_v2/span/
    BLOCK_TIME_SECONDS: 2,
    SPAN_BLOCKS: 6_400,
  },
  ARBITRUM: {
    SET_SEQUENCER_COUNT: 3,
    // https://github.com/OffchainLabs/nitro/blob/master/execution/gethexec/sequencer.go
    L2_BLOCK_TIME_MILLISECONDS: 250,
    // Sequencer config execution.sequencer.pga.rounds-per-block (K). Not
    // readable onchain and not part of the public Nitro releases.
    // https://docs.arbitrum.io/how-arbitrum-works/priority-gas-auction/pga
    PGA_ROUNDS_PER_BLOCK: 2,
    // BASIS is a literal in the DelayBuffer library and has no getter.
    // https://github.com/OffchainLabs/nitro-contracts/blob/main/src/bridge/DelayBuffer.sol
    DELAY_BUFFER_BASIS_POINTS: 10_000,
    // The buffer replenishes per elapsed L1 block. This is the interval over
    // which L2BEAT expresses the replenish rate in descriptions.
    DELAY_BUFFER_REPLENISH_DISPLAY_INTERVAL_SECONDS: 1_200,
  },
  OPTIMISM: {
    // block_time and seq_window_size can be independently verified by calling
    // optimism_rollupConfig on an OP Mainnet op-node RPC. They deliberately
    // remain hardcoded because this RPC describes node configuration rather
    // than historical L1 state and is not supported by every RPC provider.
    // https://docs.optimism.io/chain-operators/guides/configuration/rollup#sequencerwindowsize
    // https://github.com/ethereum-optimism/optimism/blob/develop/op-deployer/pkg/deployer/state/deploy_config.go#L93
    // https://github.com/ethereum-optimism/optimism/blob/51eeb76efeb32b3df3e978f311188aa29f5e3e94/packages/contracts-bedrock/deploy-config/mainnet.json#LL10C26-L10C30
    L2_BLOCK_TIME_SECONDS: 2,
    SEQUENCING_WINDOW_BLOCKS: 3_600,
    // Kept in seconds for the many OP Stack chains that assume the OP Mainnet
    // default without their own configuration source.
    SEQUENCING_WINDOW_SECONDS: 3_600 * ETHEREUM_BLOCK_TIME_SECONDS,
    // https://docs.optimism.io/op-stack/features/flashblocks
    FLASHBLOCK_INTERVAL_MILLISECONDS: 250,
    // This limit is a literal in OptimismPortal2.depositTransaction and has no getter.
    // https://etherscan.io/address/0xe89f13c5ee4033b2d3cd76c9d6958efbfe26d3c2#code
    MAX_DEPOSIT_CALLDATA_BYTES: 120_000,
    // These amounts are literals in FaultDisputeGame.getRequiredBond().
    // Together with the discovered maxGameDepth, they define the bond of every
    // move: the root claim costs base gas * base fee, and each depth multiplies it.
    // https://specs.optimism.io/fault-proof/stage-one/bond-incentives.html#bond-scaling
    FAULT_PROOF_BASE_GAS_CHARGED: 400_000,
    FAULT_PROOF_HIGH_GAS_CHARGED: 300_000_000,
    FAULT_PROOF_ASSUMED_BASE_FEE_WEI: 200_000_000_000,
  },
  BASE: {
    // These values are part of Base's node configuration rather than its
    // historical L1 state. Since the Denim hardfork (2026-11-05 18:00 UTC)
    // Base produces one canonical block every 200 ms; the node keeps the
    // 2 s value only as the legacy interval of its timestamp schedule.
    // https://docs.base.org/upgrades/denim/200ms-blocks
    // https://github.com/base/base/blob/v1.5.1/crates/common/genesis/src/schedule.rs
    // https://github.com/base/base/blob/v1.5.1/crates/common/chains/src/config.rs#L455-L478
    L2_BLOCK_TIME_SECONDS: 0.2,
    SEQUENCING_WINDOW_BLOCKS: 3_600,
    // This limit is a literal in OptimismPortal2.depositTransaction and has no getter.
    // https://etherscan.io/address/0x66d94ee8f529b683ed6013729784e8bb44697a64#code
    MAX_DEPOSIT_CALLDATA_BYTES: 120_000,
  },
  STARKNET: {
    // These are offchain operational parameters of Starknet v0.14.3. The
    // tagged Apollo deployment config has five equal-weight, proposing
    // sequencers, and SNIP-40 sets the typical execution slot to 1.5 seconds.
    // https://github.com/starkware-libs/sequencer/blob/5114457ad4b5d6d1764b520dfa40b9e826f48854/deployments/sequencer/configs/overlays/hybrid/mainnet/services/core.yaml#L13
    // https://github.com/starkware-libs/sequencer/blob/5114457ad4b5d6d1764b520dfa40b9e826f48854/crates/apollo_deployments/resources/app_configs/consensus_manager_config.json#L2-L2
    // https://github.com/starkware-libs/sequencer/blob/5114457ad4b5d6d1764b520dfa40b9e826f48854/crates/apollo_consensus/src/votes_threshold.rs#L24-L29
    // https://community.starknet.io/t/snip-40-more-frequent-blocks/116203
    CONSENSUS_SEQUENCER_COUNT: 5,
    CONSENSUS_QUORUM: 3,
    L2_BLOCK_TIME_MILLISECONDS: 1_500,
    // The documented normal-case target for PRE_CONFIRMED status. It is a
    // trusted promise by the current block proposer, not a protocol deadline.
    // https://community.starknet.io/t/snip-30-v0-14-0/115756
    PRECONFIRMATION_TIME_MILLISECONDS: 500,
  },
  PUBLICGOODSNETWORK: {
    // https://github.com/ethereum-optimism/optimism/pull/6261/files
    SEQUENCING_WINDOW_SECONDS: 3_600 * ETHEREUM_BLOCK_TIME_SECONDS,
  },
  KROMA: {
    // https://github.com/kroma-network/kroma/blob/dev/packages/contracts/deploy-config/mainnet.json#L9C30-L9C30
    SEQUENCING_WINDOW_SECONDS: 3_600 * ETHEREUM_BLOCK_TIME_SECONDS,
  },
  ZKSYNC: {
    PRIORITY_EXPIRATION_PERIOD: 1209600, // 14 days
  },
  ZKSPACE: {
    PRIORITY_EXPIRATION_PERIOD: 259200, // 3 days
    //https://etherscan.io/address/0x467a2B91f231D930F5eeB6B982C7666E81DA8626#code#F8#L115
    UPGRADE_NOTICE_PERIOD: 691200, // 8 days
  },
}
