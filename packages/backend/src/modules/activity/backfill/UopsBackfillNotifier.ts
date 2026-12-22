import { randomUUID } from 'node:crypto'
import type { Logger } from '@l2beat/backend-tools'
import type { Database } from '@l2beat/database'
import type { DiscordClient } from '@l2beat/shared'
import { UnixTime } from '@l2beat/shared-pure'

export class UopsBackfillNotifier {
  constructor(
    private readonly db: Database,
    private readonly logger: Logger,
    private readonly discord?: Pick<DiscordClient, 'sendMessage'>,
  ) {}

  /**
   * Logs the message and posts it once per request and kind. Never throws:
   * a webhook that is down must not stop a recount or replace its error.
   */
  async alert(
    request: { id: string; projectId: string },
    kind: string,
    detail: string,
  ) {
    const message = `UOPS backfill ${request.id} (${request.projectId})\n${detail}`
    try {
      const relatedEntityId = `uops-backfill:${request.id}:${kind}`
      const sent =
        await this.db.notifications.getByRelatedEntityId(relatedEntityId)
      if (sent.length) return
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
    } catch (error) {
      this.logger.error('Could not deliver a UOPS backfill alert', {
        message,
        error,
      })
    }
  }
}
