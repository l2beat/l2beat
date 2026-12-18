import type { Lens, PoolDesign } from './poolLensScene'

export const POOL_VERDICT = {
  good: 'Low exposure',
  warning: 'At risk',
  bad: 'High exposure',
}
export type PoolSentiment = keyof typeof POOL_VERDICT

export interface PoolVerdict {
  sentiment: PoolSentiment
  sees: string
  /** The earlier party this verdict comes from, when it is worse. */
  inheritedFrom?: Lens
}

const SEVERITY: Record<PoolSentiment, number> = {
  good: 0,
  warning: 1,
  bad: 2,
}

/** An illustrative pool. Codebreaker also sees every public timing link. */
export function getPoolVerdicts(
  design: PoolDesign,
  caughtShare: number,
): Record<Lens, PoolVerdict> {
  const visible = timing(caughtShare)
  const codebreaker = atLeast(
    visible,
    'public',
    design.ellipticCurves
      ? {
          sentiment: 'bad',
          sees: 'Breaking the elliptic-curve keys reveals every link in the archive.',
        }
      : {
          sentiment: 'good',
          sees: 'Post-quantum encryption keeps archived notes private.',
        },
    'The same timing links as Public.',
  )

  return {
    public: visible,
    app: design.canChangeApp
      ? {
          sentiment: 'bad',
          sees: 'A changed app can send each deposit and its withdrawal to the provider.',
        }
      : {
          sentiment: 'good',
          sees: 'The pinned, verified app keeps the link on your device.',
        },
    servers: design.publicRpc
      ? {
          sentiment: 'bad',
          sees: "The user's own IP on both the deposit and the withdrawal request, so the two are linked.",
        }
      : {
          sentiment: 'good',
          sees: 'The server sees Tor exit addresses. This example assumes requests carry no shared identifier.',
        },
    keyholders: design.viewingKeys
      ? {
          sentiment: 'bad',
          sees: 'The viewing key reveals the owner of each coin.',
        }
      : {
          sentiment: 'good',
          sees: 'No viewing key reveals the owners of the coins.',
        },
    codebreaker,
  }
}

function timing(caughtShare: number): PoolVerdict {
  const inHundred = Math.round(caughtShare * 100)
  if (caughtShare < 0.01) {
    return {
      sentiment: 'good',
      sees: 'Fewer than 1 in 100 withdrawals has just one or two possible deposits.',
    }
  }
  return {
    sentiment: caughtShare < 0.25 ? 'warning' : 'bad',
    sees: `About ${inHundred} in 100 withdrawals have just one or two possible deposits.`,
  }
}

/** `own`, unless the earlier party's verdict is worse. */
function atLeast(
  before: PoolVerdict,
  beforeLens: Lens,
  own: PoolVerdict,
  inheritedSees: string,
): PoolVerdict {
  if (SEVERITY[before.sentiment] <= SEVERITY[own.sentiment]) return own
  return {
    sentiment: before.sentiment,
    sees: inheritedSees,
    inheritedFrom: beforeLens,
  }
}
