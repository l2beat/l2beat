import type { ChainApi } from '../config/chain/ChainApi'
import { RpcUopsAnalyzer } from '../modules/activity/services/uops/RpcUopsAnalyzer'
import { StarknetUopsAnalyzer } from '../modules/activity/services/uops/StarknetUopsAnalyzer'
import type { UopsAnalyzer } from '../modules/activity/services/uops/types'
import type { UndecodedUopsBuffer } from '../modules/activity/services/uops/UndecodedUopsBuffer'

export class UopsAnalyzers {
  private analyzers = new Map<string, UopsAnalyzer>()

  constructor(chains: ChainApi[], undecoded?: UndecodedUopsBuffer) {
    const starknetAnalyzer = new StarknetUopsAnalyzer()

    for (const chain of chains) {
      if (chain.blockApis.some((x) => x.type === 'rpc')) {
        this.analyzers.set(
          chain.name,
          new RpcUopsAnalyzer(
            undecoded &&
              ((block, tx, call) => {
                if (tx.hash) undecoded.add(chain.name, block, tx.hash, call)
              }),
          ),
        )
      } else if (chain.blockApis.some((x) => x.type === 'starknet')) {
        this.analyzers.set(chain.name, starknetAnalyzer)
      }
    }
  }

  getUopsAnalyzer(chain: string): UopsAnalyzer | undefined {
    return this.analyzers.get(chain)
  }
}
