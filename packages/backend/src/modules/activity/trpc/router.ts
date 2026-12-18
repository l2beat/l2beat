import { ProjectId } from '@l2beat/shared-pure'
import { v } from '@l2beat/validate'
import type { ActivityConfigProject } from '../../../config/Config'
import { router } from '../../../trpc/init'
import { protectedProcedure } from '../../../trpc/procedures'
import type { SignatureDatabase } from './SignatureDatabase'
import { getUopsCoverage, getUopsGap } from './uopsCoverage'

const UopsGapInput = v.object({
  projectId: v.string(),
  kind: v.enum(['account', 'contract']),
  contract: v.string(),
  selector: v.string(),
})

export function createActivityTrpcRouter(deps: {
  projects: ActivityConfigProject[]
  signatures: SignatureDatabase
}) {
  return router({
    uopsCoverage: protectedProcedure.query(({ ctx }) =>
      getUopsCoverage(ctx.db, deps.projects),
    ),
    uopsGap: protectedProcedure.input(UopsGapInput).query(({ ctx, input }) =>
      getUopsGap(ctx.db, deps.projects, deps.signatures, {
        ...input,
        projectId: ProjectId(input.projectId),
      }),
    ),
  })
}

export type ActivityTrpcRouter = ReturnType<typeof createActivityTrpcRouter>
