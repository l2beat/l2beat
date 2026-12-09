import type { ActivityConfigProject } from '../../../config/Config'
import { router } from '../../../trpc/init'
import { createUndecodedUopsProcedure } from './undecodedUops'

export function createActivityTrpcRouter(deps: {
  projects: ActivityConfigProject[]
}) {
  return router({
    undecodedUops: createUndecodedUopsProcedure(deps),
  })
}

export type ActivityTrpcRouter = ReturnType<typeof createActivityTrpcRouter>
