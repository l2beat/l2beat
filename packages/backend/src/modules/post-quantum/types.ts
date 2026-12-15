import type { UnixTime } from '@l2beat/shared-pure'

export interface PostQuantumConfig {
  /** The first day of curve-verifying transactions stored. A day costs about 0.13 Dune credits */
  firstDay: UnixTime
  /**
   * Whether to read the blocks Dune lacks from the Ethereum RPC, and compare one
   * block a day with it. The endpoint must serve `debug_traceBlockByNumber` with
   * the call tracer and name each trace's transaction (`txHash`). Each sampled
   * or missing block costs one block read and one trace call.
   */
  nodeChecks: boolean
}
