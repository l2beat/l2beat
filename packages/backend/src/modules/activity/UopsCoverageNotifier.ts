import type { Logger } from '@l2beat/backend-tools'
import type { Database } from '@l2beat/database'
import type { DiscordClient } from '@l2beat/shared'
import { UnixTime } from '@l2beat/shared-pure'
import { randomUUID } from 'crypto'
import type {
  ActivityConfigProject,
  DeploymentEnvironment,
} from '../../config/Config'
import type { Clock } from '../../tools/Clock'
import { readUopsCoverage, type UopsCoverageRow } from './trpc/uopsCoverage'

const BACKOFFICE_URL = 'https://backoffice.l2beat.com/website/status/uops'
const DISCORD_MAX_LENGTH = 2000

/**
 * Tells Discord, checking every hour, about the gaps in UOPS counting found since the
 * last message. Each gap is told once, which the Notification table records
 */
export class UopsCoverageNotifier {
  constructor(
    private readonly $: {
      clock: Clock
      db: Database
      discord: DiscordClient
      projects: ActivityConfigProject[]
      backofficeEnvironment: DeploymentEnvironment
    },
    private readonly logger: Logger,
  ) {
    this.logger = logger.for(this)
  }

  private running = false

  start(): void {
    // Hourly, so blocks counted late still tell a gap the day it qualifies;
    // the Notification table keeps each gap to one message
    this.$.clock.onNewHour(async () => {
      // Hours caught up after a pause fire together, and must not each read
      // the history before any records its message
      if (this.running) return
      this.running = true
      try {
        await this.notify()
      } catch (error) {
        this.logger.error('Could not notify about UOPS coverage', { error })
      } finally {
        this.running = false
      }
    })
  }

  async notify(now: UnixTime = UnixTime.now()): Promise<void> {
    const { rows: all } = await readUopsCoverage(
      this.$.db,
      this.$.projects,
      now,
    )
    const rows = all.filter((row) => row.worthFixing)

    const untold: UopsCoverageRow[] = []
    for (const row of rows) {
      const told = await this.$.db.notifications.getByRelatedEntityId(
        toEntityId(row),
      )
      if (told.length === 0) untold.push(row)
    }
    if (untold.length === 0) return

    // Every gap today, in as many messages as the length limit takes, as one
    // left for tomorrow can fall below the bar first
    let left = untold
    while (left.length > 0) {
      const { message, told } = formatMessage(
        left,
        this.$.backofficeEnvironment,
      )
      await this.$.discord.sendMessage(message)
      await this.$.db.notifications.insertMany(
        told.map((row) => ({
          id: randomUUID(),
          channel: 'discord',
          type: 'uops-coverage',
          relatedEntityId: toEntityId(row),
          timestamp: now,
        })),
      )
      left = left.slice(told.length)
    }
    this.logger.info('Told about UOPS coverage gaps', { count: untold.length })
  }
}

function toEntityId(row: UopsCoverageRow): string {
  return `uops:${row.chain}:${row.kind}:${row.contract}:${row.selector}`
}

/** The message, and the rows that fit in it */
export function formatMessage(
  rows: UopsCoverageRow[],
  environment: DeploymentEnvironment,
): { message: string; told: UopsCoverageRow[] } {
  const link = `${BACKOFFICE_URL}?env=${encodeURIComponent(environment)}`
  const header = `**UOPS: ${rows.length} new ${rows.length === 1 ? 'gap' : 'gaps'} in counting** (last 7 days) · <${link}>`
  const footer = (left: number) => `\n…and ${left} more in the next message`

  const lines: string[] = []
  for (const [index, row] of rows.entries()) {
    const line = formatRow(row)
    const left = rows.length - index - 1
    const candidate = [header, ...lines, line].join('\n')
    // The first row always goes, so a caller sending the rest still ends
    if (
      index > 0 &&
      candidate.length + (left > 0 ? footer(left).length : 0) >
        DISCORD_MAX_LENGTH
    ) {
      return {
        message: [header, ...lines].join('\n') + footer(rows.length - index),
        told: rows.slice(0, index),
      }
    }
    lines.push(line)
  }
  return { message: [header, ...lines].join('\n'), told: rows }
}

function formatRow(row: UopsCoverageRow): string {
  const chain = row.projectId ?? row.chain
  const count = row.count.toLocaleString('en-US')
  const share =
    row.share !== undefined ? `${(row.share * 100).toFixed(1)}%` : '?'
  if (row.kind === 'contract') {
    const missed = row.missed.toLocaleString('en-US')
    return `- ${chain}: \`${row.selector}\` batches sent to \`${row.contract}\`, a contract the counter does not list: ${count} txs, ${missed} user operations missed, ${share} of the chain's`
  }
  return `- ${chain}: smart account method \`${row.selector}\` not read: ${count} user operations, ${share} of the chain's`
}
