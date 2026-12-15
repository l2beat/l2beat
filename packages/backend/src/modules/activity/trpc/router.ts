import { v } from '@l2beat/validate'
import type { ActivityConfigProject } from '../../../config/Config'
import { router } from '../../../trpc/init'
import { protectedProcedure } from '../../../trpc/procedures'
import { applyUopsBackfill } from '../backfill/applyUopsBackfill'
import {
  backfillStatus,
  controlBackfill,
  listBackfills,
} from '../backfill/backfillStatus'
import {
  type BackfillProjects,
  prepareBackfill,
  startUopsBackfill,
} from '../backfill/planUopsBackfill'
import type { SignatureDatabase } from './SignatureDatabase'
import { getUopsCoverage } from './uopsCoverage'

const range = {
  projectId: v.string(),
  firstDay: v.number(),
  lastDay: v.number(),
}
const byId = protectedProcedure.input(v.object({ id: v.string() }))

export function createActivityTrpcRouter(deps: {
  projects: ActivityConfigProject[]
  signatures: SignatureDatabase
  backfills: BackfillProjects
  commitSha: string
}) {
  const { backfills, commitSha } = deps
  return router({
    uopsCoverage: protectedProcedure.query(({ ctx }) =>
      getUopsCoverage(ctx.db, deps.projects, deps.signatures),
    ),
    uopsBackfills: protectedProcedure.query(({ ctx }) =>
      listBackfills(ctx.db, backfills),
    ),
    uopsBackfill: byId.query(async ({ ctx, input }) => ({
      job: backfillStatus(
        await ctx.db.uopsBackfill.getById(input.id),
        backfills,
      ),
      days: await ctx.db.uopsBackfillDay.getByBackfillId(input.id),
    })),
    previewUopsBackfill: protectedProcedure
      .input(v.object(range))
      .query(({ ctx, input }) => prepareBackfill(ctx.db, backfills, input)),
    startUopsBackfill: protectedProcedure
      .input(v.object({ ...range, note: v.string().optional() }))
      .mutation(({ ctx, input }) =>
        startUopsBackfill(
          ctx.db,
          backfills,
          input,
          ctx.session.email,
          commitSha,
          input.note ?? null,
        ),
      ),
    restartUopsBackfill: byId.mutation(({ ctx, input }) =>
      startUopsBackfill(
        ctx.db,
        backfills,
        { restartId: input.id },
        ctx.session.email,
        commitSha,
      ),
    ),
    applyUopsBackfill: byId.mutation(({ ctx, input }) =>
      applyUopsBackfill(ctx.db, backfills, input.id, {
        applyBy: ctx.session.email,
      }),
    ),
    revertUopsBackfill: byId.mutation(({ ctx, input }) =>
      applyUopsBackfill(ctx.db, backfills, input.id, 'revert'),
    ),
    cancelUopsBackfill: byId.mutation(({ ctx, input }) =>
      controlBackfill(ctx.db, backfills, input.id, 'cancel'),
    ),
    resumeUopsBackfill: byId.mutation(({ ctx, input }) =>
      controlBackfill(ctx.db, backfills, input.id, 'resume'),
    ),
  })
}

export type ActivityTrpcRouter = ReturnType<typeof createActivityTrpcRouter>
