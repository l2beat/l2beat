import { randomUUID } from 'node:crypto'
import type { Logger } from '@l2beat/backend-tools'
import type { Database } from '@l2beat/database'
import type { DiscordClient } from '@l2beat/shared'
import { UnixTime } from '@l2beat/shared-pure'
import type { UopsBackfillRequest } from './uopsBackfills'

export class UopsBackfillNotifier {
  constructor(
    private readonly db: Database,
    private readonly logger: Logger,
    private readonly discord?: Pick<DiscordClient, 'sendMessage'>,
  ) {}

  async alert(request: UopsBackfillRequest, kind: string, detail: string) {
    const relatedEntityId = `uops-backfill:${request.id}:${kind}`
    if (
      (await this.db.notifications.getByRelatedEntityId(relatedEntityId)).length
    )
      return
    const message = `UOPS backfill ${request.id} (${request.projectId})\n${detail}`
    this.logger.warn(message)
    if (!this.discord) return
    await this.discord.sendMessage(message.slice(0, 2000))
    await this.db.notifications.insertMany([
      {
        id: randomUUID(),
        channel: 'discord',
        type: 'uops-backfill',
        relatedEntityId,
        timestamp: UnixTime.now(),
      },
    ])
  }
}
