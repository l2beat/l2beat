import type { Logger } from '@l2beat/backend-tools'
import type { Database, UopsGapKey } from '@l2beat/database'
import type { DiscordClient } from '@l2beat/shared'
import { ProjectId, UnixTime } from '@l2beat/shared-pure'
import type {
  ActivityConfigProject,
  DeploymentEnvironment,
} from '../../config/Config'
import type { Clock } from '../../tools/Clock'
import { readUopsCoverage, type UopsCoverageRow } from './trpc/uopsCoverage'

const BACKOFFICE_URL = 'https://backoffice.l2beat.com/website/status/uops'
const DISCORD_MAX_LENGTH = 2000

/**
 * Longer than telling Discord takes and shorter than the hour between runs,
 * so the next run retries a gap whose notifier stopped before sending
 */
const CLAIM_SECONDS = 30 * UnixTime.MINUTE

/**
 * Tells Discord, checking every hour, about the gaps in UOPS counting found
 * since the last message. Each gap is told once, by the one notifier that
 * claims it in UopsGap, however many backends run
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

  start(): void {
    // Hourly, so blocks counted late still tell a gap the day it qualifies
    this.$.clock.onNewHour(async () => {
      try {
        await this.notify()
      } catch (error) {
        this.logger.error('Could not notify about UOPS coverage', { error })
      }
    })
  }

  async notify(now: UnixTime = UnixTime.now()): Promise<void> {
    const { rows } = await readUopsCoverage(this.$.db, this.$.projects, now)
    const worthFixing = rows.filter((row) => row.worthFixing)
    // Gaps told before, or being told by another notifier, are not returned
    const claimed = await this.$.db.uopsGaps.claimAlerts(
      worthFixing.map(toKey),
      now,
      now - CLAIM_SECONDS,
    )
    const ids = new Set(claimed.map(toId))
    const untold = worthFixing.filter((row) => ids.has(toId(toKey(row))))

    // Every gap today, in as many messages as the length limit takes, as one
    // left for tomorrow can fall below the bar first
    let left = untold
    while (left.length > 0) {
      const { message, told } = formatMessage(
        left,
        this.$.backofficeEnvironment,
      )
      try {
        await this.$.discord.sendMessage(message)
      } catch (error) {
        // Not sent, so the next run can claim them again
        await this.$.db.uopsGaps.releaseAlerts(left.map(toKey), now)
        throw error
      }
      // If this fails the gaps stay claimed, and are told again once the
      // claim is old: a second message is better than none
      await this.$.db.uopsGaps.markAlertsSent(told.map(toKey), now, now)
      left = left.slice(told.length)
    }
    if (untold.length > 0) {
      this.logger.info('Told about UOPS coverage gaps', {
        count: untold.length,
      })
    }
  }
}

function toKey(row: UopsCoverageRow): UopsGapKey {
  return {
    projectId: ProjectId(row.projectId),
    kind: row.kind,
    contract: row.contract,
    selector: row.selector,
  }
}

function toId(key: UopsGapKey): string {
  return `${key.projectId}:${key.kind}:${key.contract}:${key.selector}`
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
  const chain = row.projectId
  const count = row.count.toLocaleString('en-US')
  const share =
    row.share !== undefined ? `${(row.share * 100).toFixed(1)}%` : '?'
  if (row.kind === 'contract') {
    const missed = row.missed.toLocaleString('en-US')
    return `- ${chain}: \`${row.selector}\` batches sent to \`${row.contract}\`, a contract the counter does not list: ${count} txs, ${missed} user operations missed, ${share} of the chain's`
  }
  return `- ${chain}: smart account method \`${row.selector}\` not read: ${count} user operations, ${share} of the chain's`
}
