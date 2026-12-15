import { assert } from '@l2beat/shared-pure'
import { v } from '@l2beat/validate'
import type { ActivityConfigProject } from '../../../config/Config'
import { router } from '../../../trpc/init'
import { protectedProcedure } from '../../../trpc/procedures'
import { applyUopsBackfill } from '../backfill/applyUopsBackfill'
import type { SignatureDatabase } from './SignatureDatabase'
import { getUopsCoverage } from './uopsCoverage'

const byId = protectedProcedure.input(v.object({ id: v.string() }))

export function createActivityTrpcRouter(deps: {
  projects: ActivityConfigProject[]
  signatures: SignatureDatabase
}) {
  return router({
    uopsCoverage: protectedProcedure.query(({ ctx }) =>
      getUopsCoverage(ctx.db, deps.projects, deps.signatures),
    ),
    // Emergency controls only. Creating and publishing work belongs to the deployed rules.
    cancelUopsBackfill: byId.mutation(({ ctx, input }) =>
      ctx.db.transaction(async () => {
        const job = await ctx.db.uopsBackfill.getById(input.id, true)
        assert(
          job.status === 'running' || job.status === 'computed',
          'Cannot cancel this job',
        )
        await ctx.db.uopsBackfill.update(job.id, job.status, {
          status: 'cancelled',
          waitingReason: null,
          waitingSince: null,
        })
      }),
    ),
    revertUopsBackfill: byId.mutation(({ ctx, input }) =>
      applyUopsBackfill(ctx.db, input.id, 'revert'),
    ),
  })
}

export type ActivityTrpcRouter = ReturnType<typeof createActivityTrpcRouter>
