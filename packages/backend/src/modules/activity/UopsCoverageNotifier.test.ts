import { Logger } from '@l2beat/backend-tools'
import type { Database, UopsGapKey } from '@l2beat/database'
import type { DiscordClient } from '@l2beat/shared'
import { ProjectId, UnixTime } from '@l2beat/shared-pure'
import { expect, mockFn, mockObject } from 'earl'
import { describeDatabase } from '../../test/database'
import type { Clock } from '../../tools/Clock'
import type { UopsCoverageRow } from './trpc/uopsCoverage'
import { formatMessage, UopsCoverageNotifier } from './UopsCoverageNotifier'

const NOW = UnixTime.toStartOf(UnixTime.now(), 'day') + 3600
const DAY = UnixTime.toStartOf(NOW, 'day') - UnixTime.DAY
const BASE = ProjectId('base')

describeDatabase(UopsCoverageNotifier.name, (db) => {
  beforeEach(async () => {
    await db.unreadUops.deleteAll()
    await db.countedUops.deleteAll()
    await db.uopsGaps.deleteAll()
    await db.countedUops.addMany([
      { projectId: BASE, timestamp: DAY, count: 100_000 },
    ])
  })

  // Why: the channel is read by people, so a gap is told once, and only one
  // that moves a project's UOPS.
  it('tells each gap worth telling once', async () => {
    await addGap({ selector: '0xaaaaaaaa' }, { count: 2_000 })
    await addGap({ selector: '0xbbbbbbbb' }, { count: 10 })
    await addGap(
      { kind: 'contract', contract: '0xee', selector: '0x765e827f' },
      { count: 150, missed: 3_000 },
    )
    const discord = mockDiscord()

    await notifier(db, discord).notify(NOW)
    await notifier(db, discord).notify(NOW + UnixTime.HOUR)

    expect(discord.sendMessage).toHaveBeenCalledTimes(1)
    const message = discord.sendMessage.calls[0]?.args[0] ?? ''
    expect(message).toInclude('0xaaaaaaaa')
    expect(message).toInclude('0x765e827f')
    expect(message.includes('0xbbbbbbbb')).toEqual(false)
  })

  // Why: two backends each read the gap as not told and both posted it, as
  // only a flag inside each process kept runs apart.
  it('tells a gap once when two notifiers run at once', async () => {
    await addGap({ selector: '0xaaaaaaaa' }, { count: 2_000 })
    // Slow, so that neither has recorded its message when the other looks
    const discord = mockObject<DiscordClient>({
      sendMessage: mockFn(async () => {
        await new Promise((resolve) => setTimeout(resolve, 200))
        return ''
      }),
    })

    await Promise.all([
      notifier(db, discord).notify(NOW),
      notifier(db, discord).notify(NOW),
    ])

    expect(discord.sendMessage).toHaveBeenCalledTimes(1)
  })

  it('tells a gap on the next run when Discord refused it', async () => {
    await addGap({ selector: '0xaaaaaaaa' }, { count: 2_000 })
    const discord = mockDiscord()
    discord.sendMessage.rejectsWithOnce(new Error('Discord is down'))

    await expect(notifier(db, discord).notify(NOW)).toBeRejectedWith(
      'Discord is down',
    )
    await notifier(db, discord).notify(NOW + UnixTime.HOUR)
    await notifier(db, discord).notify(NOW + 2 * UnixTime.HOUR)

    expect(discord.sendMessage).toHaveBeenCalledTimes(2)
  })

  // Why: a backend restarted between claiming a gap and sending it would
  // otherwise keep everyone from ever telling it.
  it('tells a gap whose notifier stopped before sending, on the next run', async () => {
    const key = await addGap({ selector: '0xaaaaaaaa' }, { count: 2_000 })
    await db.uopsGaps.claimAlerts([key], NOW, NOW)
    const discord = mockDiscord()

    await notifier(db, discord).notify(NOW + 60)
    expect(discord.sendMessage).toHaveBeenCalledTimes(0)

    await notifier(db, discord).notify(NOW + UnixTime.HOUR)
    expect(discord.sendMessage).toHaveBeenCalledTimes(1)
  })

  async function addGap(
    gap: Partial<UopsGapKey>,
    day: { count: number; missed?: number },
  ): Promise<UopsGapKey> {
    const key: UopsGapKey = {
      projectId: BASE,
      kind: 'account',
      contract: '',
      selector: '0xaaaaaaaa',
      ...gap,
    }
    await db.uopsGaps.upsertMany([
      {
        ...key,
        firstSeen: DAY,
        lastSeen: DAY,
        exampleTxHash: '0x1',
        exampleBlockNumber: 1,
        exampleAccount: null,
        exampleCalldata: null,
      },
    ])
    await db.unreadUops.addMany([{ ...key, timestamp: DAY, missed: 0, ...day }])
    return key
  }
})

describe(formatMessage.name, () => {
  // Why: a gap cut for length must not be recorded as told, or it is never
  // posted.
  it('stays within the Discord limit, returning only the rows it tells', () => {
    const rows = Array.from({ length: 100 }, (_, i) =>
      row({ selector: `0x${i.toString(16).padStart(8, '0')}` }),
    )

    const { message, told } = formatMessage(rows, 'production')

    expect(message.length <= 2000).toEqual(true)
    expect(message).toInclude(`${rows.length - told.length} more`)
    expect(told.every((row) => message.includes(row.selector))).toEqual(true)
    expect(told.length < rows.length).toEqual(true)
  })
})

function mockDiscord() {
  return mockObject<DiscordClient>({
    sendMessage: mockFn<DiscordClient['sendMessage']>().resolvesTo(''),
  })
}

function notifier(db: Database, discord: DiscordClient) {
  return new UopsCoverageNotifier(
    {
      clock: mockObject<Clock>(),
      db,
      discord,
      projects: [],
      backofficeEnvironment: 'production',
    },
    Logger.SILENT,
  )
}

function row(overrides: Partial<UopsCoverageRow>): UopsCoverageRow {
  return {
    projectId: 'base',
    kind: 'account',
    contract: '',
    selector: '0xaaaaaaaa',
    signature: undefined,
    ruleExists: false,
    count: 5_000,
    missed: 0,
    share: 0.02,
    worthFixing: true,
    firstSeen: DAY,
    lastSeen: DAY,
    example: { txHash: '0x1', blockNumber: 1, account: null, url: undefined },
    ...overrides,
  }
}
