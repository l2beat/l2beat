import type { TokenDatabase } from '@l2beat/database'

export async function getAllWithDeployedTokens(tokenDb: TokenDatabase) {
  // One snapshot, so that the version describes exactly these tokens.
  const { version, abstractTokens, allDeployedTokens } =
    await tokenDb.transaction(
      async () => ({
        version: await getAllWithDeployedTokensVersion(tokenDb),
        abstractTokens: await tokenDb.abstractToken.getAll(),
        allDeployedTokens: await tokenDb.deployedToken.getAll(),
      }),
      'repeatable read',
    )

  const deployedByAbstract = allDeployedTokens.reduce(
    (acc, deployed) => {
      if (deployed.abstractTokenId) {
        if (!acc[deployed.abstractTokenId]) {
          acc[deployed.abstractTokenId] = []
        }
        acc[deployed.abstractTokenId]?.push(deployed)
      }
      return acc
    },
    {} as Record<string, typeof allDeployedTokens>,
  )

  const abstractTokenIds = new Set(abstractTokens.map((t) => t.id))

  const deployedWithoutAbstractTokens = allDeployedTokens.filter(
    (t) => !t.abstractTokenId || !abstractTokenIds.has(t.abstractTokenId),
  )

  return {
    version,
    abstractTokens: abstractTokens.map((abstractToken) => ({
      ...abstractToken,
      deployedTokens: deployedByAbstract[abstractToken.id] ?? [],
    })),
    deployedWithoutAbstractTokens,
  }
}

export async function getAllWithDeployedTokensVersion(
  tokenDb: TokenDatabase,
): Promise<string> {
  // One snapshot, because two could add up to a state that never existed.
  return await tokenDb.transaction(async () => {
    const abstractTokens = await tokenDb.abstractToken.getVersion()
    const deployedTokens = await tokenDb.deployedToken.getVersion()
    return `${abstractTokens}:${deployedTokens}`
  }, 'repeatable read')
}
