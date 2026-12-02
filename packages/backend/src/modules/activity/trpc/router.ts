import type { ActivityConfigProject } from '../../../config/Config'
import { router } from '../../../trpc/init'
import { protectedProcedure } from '../../../trpc/procedures'
import type { SignatureDatabase } from './SignatureDatabase'
import { getUopsCoverage } from './uopsCoverage'

export function createActivityTrpcRouter(deps: {
  projects: ActivityConfigProject[]
  signatures: SignatureDatabase
}) {
  return router({
    uopsCoverage: protectedProcedure.query(({ ctx }) =>
      getUopsCoverage(ctx.db, deps.projects, deps.signatures),
    ),
  })
}

export type ActivityTrpcRouter = ReturnType<typeof createActivityTrpcRouter>
