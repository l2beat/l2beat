import { ProjectService } from '@l2beat/config'
import { getLiquidStakingTvlToken } from '@l2beat/shared-pure'
import { expect } from 'earl'

describe(getLiquidStakingTvlToken.name, () => {
  it("is the only token each liquid staking project's TVL counts", async () => {
    const projects = await new ProjectService().getProjects({
      select: ['liquidStaking'],
      optional: ['tvsConfig'],
    })

    for (const project of projects) {
      const token = getLiquidStakingTvlToken(project)
      // Untracked, or with TVL from DeFiLlama.
      if (!token || !project.tvsConfig) continue
      expect(project.tvsConfig.map((token) => token.id.toString())).toEqual([
        token.id,
      ])
    }
  })
})
