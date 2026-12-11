import { Env } from '@l2beat/backend-tools'
import type { ProjectService } from '@l2beat/config'
import type { ActivityConfig } from '../Config'
import type { FeatureFlags } from '../FeatureFlags'

export async function getActivityConfig(
  ps: ProjectService,
  env: Env,
  flags: FeatureFlags,
): Promise<ActivityConfig> {
  const projects = await ps.getProjects({
    select: ['activityConfig', 'chainConfig'],
    whereNot: ['archivedAt'],
  })

  return {
    voyagerApiKey: flags.isEnabled('activity', 'starknet')
      ? env.string('VOYAGER_API_KEY')
      : undefined,
    projects: projects
      .filter((p) => flags.isEnabled('activity', p.id))
      .map((p) => ({
        id: p.id,
        chainName: p.chainConfig.name,
        followHead: flags.isEnabled('activity', 'live', p.id),
        explorerUrl: p.chainConfig.explorerUrl,
        activityConfig: {
          ...p.activityConfig,
          ...(p.activityConfig.type === 'block'
            ? {
                batchSize:
                  env.optionalInteger(
                    Env.key(p.chainConfig.name, 'ACTIVITY_BATCH_SIZE'),
                  ) ?? p.activityConfig.batchSize,
              }
            : {}),
        },
      })),
  }
}
