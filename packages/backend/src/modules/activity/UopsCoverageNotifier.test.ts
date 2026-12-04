import type { Database, NotificationRecord } from '@l2beat/database'
import type { DiscordClient } from '@l2beat/shared'
import { UnixTime } from '@l2beat/shared-pure'
import { expect, mockFn, mockObject } from 'earl'
import type { Clock } from '../../tools/Clock'
import type { UopsCoverageRow } from './trpc/uopsCoverage'
import { formatMessage, UopsCoverageNotifier } from './UopsCoverageNotifier'

const NOW = UnixTime.toStartOf(UnixTime.now(), 'day') + 3600
const DAY = UnixTime.toStartOf(NOW, 'day') - UnixTime.DAY

describe(UopsCoverageNotifier.name, () => {
  // Why: the channel is read by people, so a gap is told once, and only one
  // that moves a chain's UOPS or keeps coming back.
  it('tells each gap worth telling once', async () => {
    const stored: NotificationRecord[] = []
    const db = mockObject<Database>({
      transaction: async <T>(cb: () => Promise<T>) => cb(),
      unreadUops: mockObject<Database['unreadUops']>({
        getInRange: async () => [
          record({ selector: '0xaaaaaaaa', count: 2_000 }),
          record({ selector: '0xbbbbbbbb', count: 10 }),
          record({
            kind: 'contract',
            contract: '0xee',
            selector: '0x765e827f',
            count: 150,
            entries: 3_150,
          }),
        ],
        getFirstSeen: async () => [],
      }),
      countedUops: mockObject<Database['countedUops']>({
        getInRange: async () => [
          { chain: 'base', timestamp: DAY, count: 100_000 },
        ],
      }),
      notifications: mockObject<Database['notifications']>({
        getByRelatedEntityId: async (id: string) =>
          stored.filter((n) => n.relatedEntityId === id),
        insertMany: async (records: NotificationRecord[]) => {
          stored.push(...records)
          return records.length
        },
      }),
    })
    const discord = mockObject<DiscordClient>({
      sendMessage: mockFn().resolvesTo(undefined),
    })
    const notifier = new UopsCoverageNotifier(
      {
        clock: mockObject<Clock>(),
        db,
        discord,
        projects: [],
        backofficeEnvironment: 'production',
      },
      { for: () => ({ info: () => {}, error: () => {} }) } as never,
    )

    await notifier.notify(NOW)
    await notifier.notify(NOW)

    expect(discord.sendMessage).toHaveBeenCalledTimes(1)
    const message = discord.sendMessage.calls[0]?.args[0] ?? ''
    expect(message).toInclude('0xaaaaaaaa')
    expect(message).toInclude('0x765e827f')
    expect(message.includes('0xbbbbbbbb')).toEqual(false)
    expect(stored.map((n) => n.relatedEntityId)).toEqual([
      'uops:base:contract:0xee:0x765e827f',
      'uops:base:account::0xaaaaaaaa',
    ])
  })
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

function record(overrides: object) {
  return {
    chain: 'base',
    timestamp: DAY,
    kind: 'account' as const,
    contract: '',
    selector: '0xaaaaaaaa',
    count: 1,
    entries: 0,
    exampleTxHash: '0x1',
    exampleBlockNumber: 1,
    exampleAccount: null,
    exampleCalldata: null,
    ...overrides,
  }
}

function row(overrides: Partial<UopsCoverageRow>): UopsCoverageRow {
  return {
    chain: 'base',
    projectId: 'base',
    kind: 'account',
    contract: '',
    ruleExists: false,
    selector: '0xaaaaaaaa',
    count: 5_000,
    missed: 0,
    share: 0.02,
    worthFixing: true,
    firstSeen: DAY,
    lastSeen: DAY,
    example: {
      txHash: '0x1',
      blockNumber: 1,
      account: null,
      calldata: null,
      url: undefined,
    },
    ...overrides,
  }
}
