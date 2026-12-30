import { Logger } from '@l2beat/backend-tools'
import type { Project, ProjectService } from '@l2beat/config'
import type { Database } from '@l2beat/database'
import type { DiscoveryDiff } from '@l2beat/discovery'
import { DISCORD_MAX_MESSAGE_LENGTH, type DiscordClient } from '@l2beat/shared'
import {
  ChainSpecificAddress,
  EthereumAddress,
  formatAsAsciiTable,
  ProjectId,
  UnixTime,
} from '@l2beat/shared-pure'
import { expect, mockFn, mockObject } from 'earl'
import { renderProjectMarkdown } from './api/view/DashboardMarkdown'
import type { UpdateMessagesService } from './UpdateMessagesService'
import {
  canTrackedTxsBeAffected,
  type DailyReminderChainEntry,
  generateTemplatizedStatus,
  UpdateNotifier,
} from './UpdateNotifier'

const TIMESTAMP = UnixTime.now()

describe(UpdateNotifier.name, () => {
  const projectService = mockObject<ProjectService>({
    getProject: mockFn().resolvesTo(undefined),
  })

  describe(UpdateNotifier.prototype.handleUpdate.name, () => {
    it('sends notifications about the changes', async () => {
      const discordClient = mockObject<DiscordClient>({
        sendMessage: async () => 'message-id',
      })

      const updateNotifierRepository = mockObject<Database['updateNotifier']>({
        insert: async () => 0,
        findLatestId: async () => undefined,
        getNewerThan: async () => [],
      })
      updateNotifierRepository.findLatestId.resolvesToOnce(undefined)
      updateNotifierRepository.findLatestId.resolvesToOnce(0)

      const updateMessagesService = mockObject<UpdateMessagesService>({
        storeAndPrune: async () => {},
      })

      const updateNotifier = new UpdateNotifier(
        mockObject<Database>({
          updateNotifier: updateNotifierRepository,
        }),
        discordClient,
        Logger.SILENT,
        updateMessagesService,
        projectService,
      )

      const project = 'project-a'
      const dependents: string[] = []
      const address = ChainSpecificAddress.random()
      const changes: DiscoveryDiff[] = [
        {
          name: 'Contract',
          address,
          addressType: 'Contract',
          diff: [{ key: 'A', before: '1', after: '2' }],
        },
      ]

      await updateNotifier.handleUpdate(
        project,
        changes,
        dependents,
        [],
        TIMESTAMP,
      )

      expect(discordClient.sendMessage).toHaveBeenCalledTimes(1)
      expect(discordClient.sendMessage).toHaveBeenNthCalledWith(
        1,
        [
          `Changes: ***project-a*** at timestamp ${TIMESTAMP}\`\`\`diff`,
          `    contract Contract (${address.toString()}) [N/A] {`,
          '    +++ description: None',
          '      A:',
          '-        1',
          '+        2',
          '    }',
          '```',
        ].join('\n'),
      )
      expect(updateNotifierRepository.insert).toHaveBeenCalledTimes(1)
      expect(updateNotifierRepository.insert).toHaveBeenCalledWith({
        projectId: project,
        diff: changes,
        timestamp: TIMESTAMP,
      })
    })

    it('sends notifications about the changes with meta', async () => {
      const discordClient = mockObject<DiscordClient>({
        sendMessage: async () => 'message-id',
      })

      const updateMessagesService = mockObject<UpdateMessagesService>({
        storeAndPrune: async () => {},
      })

      const updateNotifierRepository = mockObject<Database['updateNotifier']>({
        insert: async () => 0,
        findLatestId: async () => undefined,
        getNewerThan: async () => [],
      })
      updateNotifierRepository.findLatestId.resolvesToOnce(undefined)
      updateNotifierRepository.findLatestId.resolvesToOnce(0)

      const updateNotifier = new UpdateNotifier(
        mockObject<Database>({
          updateNotifier: updateNotifierRepository,
        }),
        discordClient,
        Logger.SILENT,
        updateMessagesService,
        projectService,
      )

      const project = 'project-a'
      const dependents: string[] = []
      const address = ChainSpecificAddress.random()
      const changes: DiscoveryDiff[] = [
        {
          name: 'Contract',
          address,
          addressType: 'Contract',
          diff: [
            {
              key: 'A',
              before: '1',
              after: '2',
              severity: 'LOW',
              description: 'This should never be equal to two',
            },
          ],
        },
      ]

      await updateNotifier.handleUpdate(
        project,
        changes,
        dependents,
        [],
        TIMESTAMP,
      )

      expect(discordClient.sendMessage).toHaveBeenCalledTimes(1)
      expect(discordClient.sendMessage).toHaveBeenNthCalledWith(
        1,
        [
          `Changes: ***project-a*** at timestamp ${TIMESTAMP}\`\`\`diff`,
          `    contract Contract (${address.toString()}) [N/A] {`,
          '    +++ description: None',
          '+++ description: This should never be equal to two',
          '+++ severity: LOW',
          '      A:',
          '-        1',
          '+        2',
          '    }',
          '```',
        ].join('\n'),
      )
      expect(updateNotifierRepository.insert).toHaveBeenCalledTimes(1)
      expect(updateNotifierRepository.insert).toHaveBeenCalledWith({
        projectId: project,
        diff: changes,
        timestamp: TIMESTAMP,
      })
    })

    it('truncates and sends notifications about the changes', async () => {
      const discordClient = mockObject<DiscordClient>({
        sendMessage: async () => 'message-id',
      })

      const updateMessagesService = mockObject<UpdateMessagesService>({
        storeAndPrune: async () => {},
      })

      const updateNotifierRepository = mockObject<Database['updateNotifier']>({
        insert: async () => 0,
        findLatestId: async () => undefined,
        getNewerThan: async () => [],
      })
      updateNotifierRepository.findLatestId.resolvesToOnce(undefined)
      updateNotifierRepository.findLatestId.resolvesToOnce(0)

      const updateNotifier = new UpdateNotifier(
        mockObject<Database>({
          updateNotifier: updateNotifierRepository,
        }),
        discordClient,
        Logger.SILENT,
        updateMessagesService,
        projectService,
      )

      const project = 'project-a'
      const dependents: string[] = []
      const address = ChainSpecificAddress.random()
      const changes: DiscoveryDiff[] = [
        {
          name: 'Contract',
          address,
          addressType: 'Contract',
          diff: [
            { key: 'A', before: 'A'.repeat(1000), after: 'B'.repeat(1000) },
          ],
        },
      ]

      await updateNotifier.handleUpdate(
        project,
        changes,
        dependents,
        [],
        TIMESTAMP,
      )

      const internalMessage = [
        `Changes: ***project-a*** at timestamp ${TIMESTAMP}\`\`\`diff`,
        `    contract Contract (${address.toString()}) [N/A] {`,
        '    +++ description: None',
        '      A:',
        `-        ${'A'.repeat(1000)}`,
        `+        ${'B'.repeat(785)}... (message too long)`,
        '```',
      ].join('\n')

      expect(internalMessage.length).toBeLessThanOrEqual(
        DISCORD_MAX_MESSAGE_LENGTH,
      )
      expect(discordClient.sendMessage).toHaveBeenCalledTimes(1)
      expect(discordClient.sendMessage).toHaveBeenNthCalledWith(
        1,
        internalMessage,
      )
      expect(updateNotifierRepository.insert).toHaveBeenCalledTimes(1)
      expect(updateNotifierRepository.insert).toHaveBeenCalledWith({
        projectId: project,
        diff: changes,
        timestamp: TIMESTAMP,
      })
    })

    it('sends errors only to internal channel', async () => {
      const discordClient = mockObject<DiscordClient>({
        sendMessage: async () => 'message-id',
      })

      const updateMessagesService = mockObject<UpdateMessagesService>({
        storeAndPrune: async () => {},
      })

      const updateNotifierRepository = mockObject<Database['updateNotifier']>({
        insert: async () => 0,
        findLatestId: async () => 0,
        getNewerThan: async () => [],
      })
      updateNotifierRepository.findLatestId.resolvesToOnce(undefined)

      const updateNotifier = new UpdateNotifier(
        mockObject<Database>({
          updateNotifier: updateNotifierRepository,
        }),
        discordClient,
        Logger.SILENT,
        updateMessagesService,
        projectService,
      )

      const project = 'project-a'
      const dependents: string[] = []
      const address = ChainSpecificAddress.random()
      const changes: DiscoveryDiff[] = [
        {
          name: 'Contract',
          address,
          addressType: 'Contract',
          diff: [{ key: 'errors', after: 'Execution reverted' }],
        },
      ]

      await updateNotifier.handleUpdate(
        project,
        changes,
        dependents,
        [],
        TIMESTAMP,
      )

      expect(discordClient.sendMessage).toHaveBeenCalledTimes(1)
      expect(discordClient.sendMessage).toHaveBeenNthCalledWith(
        1,
        [
          `Changes: ***project-a*** at timestamp ${TIMESTAMP}\`\`\`diff`,
          `    contract Contract (${address.toString()}) [N/A] {`,
          '    +++ description: None',
          '      errors:',
          '+        Execution reverted',
          '    }',
          '```',
        ].join('\n'),
      )
      expect(updateNotifierRepository.insert).toHaveBeenCalledTimes(1)
      expect(updateNotifierRepository.insert).toHaveBeenCalledWith({
        projectId: project,
        diff: changes,
        timestamp: TIMESTAMP,
      })
    })

    it('sends notification about tracked transactions being affected', async () => {
      const discordClient = mockObject<DiscordClient>({
        sendMessage: async () => 'message-id',
      })

      const updateNotifierRepository = mockObject<Database['updateNotifier']>({
        insert: async () => 0,
        findLatestId: async () => undefined,
        getNewerThan: async () => [],
      })
      updateNotifierRepository.findLatestId.resolvesToOnce(undefined)
      updateNotifierRepository.findLatestId.resolvesToOnce(0)

      const updateMessagesService = mockObject<UpdateMessagesService>({
        storeAndPrune: async () => {},
      })

      // Mock project with trackedTxsConfig
      const mockProject = {
        id: ProjectId('project-a'),
        trackedTxsConfig: [
          {
            params: {
              formula: 'functionCall',
              address: EthereumAddress(
                '0x1234567890123456789012345678901234567890',
              ),
              selector: '0x12345678',
            },
          },
        ],
      }
      const mockProjectService = mockObject<ProjectService>({
        getProject: mockFn().resolvesTo(mockProject),
      })

      const updateNotifier = new UpdateNotifier(
        mockObject<Database>({
          updateNotifier: updateNotifierRepository,
        }),
        discordClient,
        Logger.SILENT,
        updateMessagesService,
        mockProjectService,
      )

      const project = 'project-a'
      const dependents: string[] = []
      const address = ChainSpecificAddress(
        'eth:0x1234567890123456789012345678901234567890',
      ) // Same address as in trackedTxsConfig
      const changes: DiscoveryDiff[] = [
        {
          name: 'Contract',
          address,
          addressType: 'Contract',
          diff: [{ key: 'A', before: '1', after: '2' }],
        },
      ]

      await updateNotifier.handleUpdate(
        project,
        changes,
        dependents,
        [],
        TIMESTAMP,
      )

      expect(mockProjectService.getProject).toHaveBeenCalledWith({
        id: ProjectId('project-a'),
        select: ['trackedTxsConfig'],
      })

      expect(discordClient.sendMessage).toHaveBeenCalledTimes(1)
      expect(discordClient.sendMessage).toHaveBeenNthCalledWith(
        1,
        [
          `Changes: ***project-a*** at timestamp ${TIMESTAMP}`,
          '*Tracked transactions might be affected.*```diff',
          `    contract Contract (${address.toString()}) [N/A] {`,
          '    +++ description: None',
          '      A:',
          '-        1',
          '+        2',
          '    }',
          '```',
        ].join('\n'),
      )
    })

    it('does not include tracked transactions message when contract is not in trackedTxsConfig', async () => {
      const discordClient = mockObject<DiscordClient>({
        sendMessage: async () => 'message-id',
      })

      const updateNotifierRepository = mockObject<Database['updateNotifier']>({
        insert: async () => 0,
        findLatestId: async () => undefined,
        getNewerThan: async () => [],
      })
      updateNotifierRepository.findLatestId.resolvesToOnce(undefined)
      updateNotifierRepository.findLatestId.resolvesToOnce(0)

      const updateMessagesService = mockObject<UpdateMessagesService>({
        storeAndPrune: async () => {},
      })

      // Mock project with trackedTxsConfig that has a different address
      const mockProject = {
        id: ProjectId('project-a'),
        trackedTxsConfig: [
          {
            params: {
              formula: 'functionCall',
              address: EthereumAddress(
                '0x9999999999999999999999999999999999999999',
              ),
              selector: '0x12345678',
            },
          },
        ],
      }
      const mockProjectService = mockObject<ProjectService>({
        getProject: mockFn().resolvesTo(mockProject),
      })

      const updateNotifier = new UpdateNotifier(
        mockObject<Database>({
          updateNotifier: updateNotifierRepository,
        }),
        discordClient,
        Logger.SILENT,
        updateMessagesService,
        mockProjectService,
      )

      const project = 'project-a'
      const dependents: string[] = []
      const address = ChainSpecificAddress(
        'eth:0x1234567890123456789012345678901234567890',
      ) // Different from trackedTxsConfig
      const changes: DiscoveryDiff[] = [
        {
          name: 'Contract',
          address,
          addressType: 'Contract',
          diff: [{ key: 'A', before: '1', after: '2' }],
        },
      ]

      await updateNotifier.handleUpdate(
        project,
        changes,
        dependents,
        [],
        TIMESTAMP,
      )

      expect(mockProjectService.getProject).toHaveBeenCalledWith({
        id: ProjectId('project-a'),
        select: ['trackedTxsConfig'],
      })

      expect(discordClient.sendMessage).toHaveBeenCalledTimes(1)
      // Verify message doesn't contain tracked transactions notification
      expect(discordClient.sendMessage).toHaveBeenNthCalledWith(
        1,
        [
          `Changes: ***project-a*** at timestamp ${TIMESTAMP}\`\`\`diff`,
          `    contract Contract (${address.toString()}) [N/A] {`,
          '    +++ description: None',
          '      A:',
          '-        1',
          '+        2',
          '    }',
          '```',
        ].join('\n'),
      )
    })
  })

  describe(UpdateNotifier.prototype.sendDailyReminder.name, () => {
    it('sends daily reminder at 9am CET', async () => {
      const updateNotifierRepository = mockObject<Database['updateNotifier']>({
        insert: async () => 0,
      })

      const updateMessagesService = mockObject<UpdateMessagesService>({
        storeAndPrune: async () => {},
      })

      const discordClient = mockObject<DiscordClient>({
        sendMessage: async () => 'message-id',
      })

      const updateNotifier = new UpdateNotifier(
        mockObject<Database>({ updateNotifier: updateNotifierRepository }),
        discordClient,
        Logger.SILENT,
        updateMessagesService,
        projectService,
      )

      const reminders = {
        ['project-a']: {
          severityCounts: { low: 1, medium: 0, high: 2, unknown: 4 },
        },
        ['project-b']: {
          severityCounts: { low: 0, medium: 0, high: 0, unknown: 12 },
        },
        ['project-c']: {
          severityCounts: { low: 0, medium: 0, high: 3, unknown: 0 },
        },
        ['project-d']: {
          severityCounts: { low: 0, medium: 0, high: 3, unknown: 4 },
        },
      }
      const timestamp = UnixTime.toStartOf(TIMESTAMP, 'day') + 6 * UnixTime.HOUR
      const headers = ['Project', 'High', 'Mid', 'Low', '???']
      const rows = [
        ['project-d', '3', '', '', '4'],
        ['project-c', '3', '', '', ''],
        ['project-a', '2', '', '1', '4'],
        ['project-b', '', '', '', '12'],
      ]
      const table = formatAsAsciiTable(headers, rows)
      const templatizationStatus = await generateTemplatizedStatus()

      await updateNotifier.sendDailyReminder(
        reminders,
        timestamp,
        ['project-aaa'],
        ['project-bbb'],
      )

      expect(discordClient.sendMessage).toHaveBeenCalledTimes(1)
      expect(discordClient.sendMessage).toHaveBeenNthCalledWith(
        1,
        `# Daily bot report @ ${UnixTime.toYYYYMMDD(timestamp)}\n:warning: Disabled projects: \`project-aaa\`\n:warning: Failed projects: \`project-bbb\`\n${templatizationStatus}\n:x: Detected changes with following severities :x:\n\`\`\`\n${table}\n\`\`\`\n`,
      )
    })

    it('truncates daily reminder', async () => {
      const randomReminder = (): DailyReminderChainEntry => ({
        severityCounts: { low: 0, medium: 0, high: 0, unknown: 0 },
      })

      const updateMessagesService = mockObject<UpdateMessagesService>({
        storeAndPrune: async () => {},
      })

      const updateNotifierRepository = mockObject<Database['updateNotifier']>({
        insert: async () => 0,
      })

      const discordClient = mockObject<DiscordClient>({
        sendMessage: async (msg: string) => {
          expect(msg.length <= DISCORD_MAX_MESSAGE_LENGTH)
          return 'message-id'
        },
      })

      const updateNotifier = new UpdateNotifier(
        mockObject<Database>({ updateNotifier: updateNotifierRepository }),
        discordClient,
        Logger.SILENT,
        updateMessagesService,
        projectService,
      )

      const reminders = {
        ['project-a']: randomReminder(),
        ['project-b']: randomReminder(),
        ['project-c']: randomReminder(),
      }
      const timestamp =
        UnixTime.toStartOf(UnixTime.now(), 'day') + 6 * UnixTime.HOUR

      await updateNotifier.sendDailyReminder(
        reminders,
        timestamp,
        ['project-aaa'],
        ['project-bbb'],
      )

      expect(discordClient.sendMessage).toHaveBeenCalledTimes(1)
    })

    it('does not send daily reminder at other hour', async () => {
      const discordClient = mockObject<DiscordClient>({
        sendMessage: async () => 'message-id',
      })
      const updateNotifierRepository = mockObject<Database['updateNotifier']>({
        insert: async () => 0,
        findLatestId: async () => undefined,
      })
      const updateMessagesService = mockObject<UpdateMessagesService>({
        storeAndPrune: async () => {},
      })
      const updateNotifier = new UpdateNotifier(
        mockObject<Database>({ updateNotifier: updateNotifierRepository }),
        discordClient,
        Logger.SILENT,
        updateMessagesService,
        projectService,
      )

      const reminders = {}
      const timestamp =
        UnixTime.toStartOf(UnixTime.now(), 'day') + 1 * UnixTime.HOUR

      await updateNotifier.sendDailyReminder(
        reminders,
        timestamp,
        ['project-aaa'],
        ['project-bbb'],
      )

      expect(discordClient.sendMessage).toHaveBeenCalledTimes(0)
    })

    it('includes disabled projects and failed projects in daily reminder', async () => {
      const discordClient = mockObject<DiscordClient>({
        sendMessage: async () => 'message-id',
      })
      const updateNotifierRepository = mockObject<Database['updateNotifier']>({
        insert: async () => 0,
        findLatestId: async () => undefined,
      })
      const updateMessagesService = mockObject<UpdateMessagesService>({
        storeAndPrune: async () => {},
      })
      const updateNotifier = new UpdateNotifier(
        mockObject<Database>({ updateNotifier: updateNotifierRepository }),
        discordClient,
        Logger.SILENT,
        updateMessagesService,
        projectService,
      )

      const reminders = {}
      const timestamp =
        UnixTime.toStartOf(UnixTime.now(), 'day') + 6 * UnixTime.HOUR

      await updateNotifier.sendDailyReminder(
        reminders,
        timestamp,
        ['project-aaa'],
        ['project-bbb'],
      )

      expect(discordClient.sendMessage).toHaveBeenCalledTimes(1)
      const message = discordClient.sendMessage.calls[0]?.args[0] as string
      expect(message).toInclude(
        ':warning: Disabled projects: `project-aaa`',
        ':warning: Failed projects: `project-bbb`',
      )
    })
  })
})

describe(canTrackedTxsBeAffected.name, () => {
  const TRACKED = EthereumAddress('0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2')
  const OTHER = EthereumAddress('0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48')

  type Params =
    Project<'trackedTxsConfig'>['trackedTxsConfig'][number]['params']

  const byAddress: Params[] = [
    {
      formula: 'functionCall',
      address: TRACKED,
      selector: '0x12345678',
      signature: 'function foo()',
    },
    {
      formula: 'sharedBridge',
      address: TRACKED,
      selector: '0x12345678',
      signature: 'function foo(uint256)',
      firstParameter: 1,
    },
    {
      formula: 'sharpSubmission',
      address: TRACKED,
      selector: '0x12345678',
      programHashes: [],
    },
  ]

  for (const params of byAddress) {
    describe(params.formula, () => {
      it('matches the same address on ethereum', async () => {
        expect(await check([params], [`eth:${TRACKED}`])).toEqual(true)
      })

      it('does not match the same address on another chain', async () => {
        expect(await check([params], [`arb1:${TRACKED}`])).toEqual(false)
      })

      it('does not match another address on ethereum', async () => {
        expect(await check([params], [`eth:${OTHER}`])).toEqual(false)
      })
    })
  }

  describe('transfer', () => {
    const from = OTHER
    const to = TRACKED

    it('matches on from and on to', async () => {
      const params: Params = { formula: 'transfer', from, to }
      expect(await check([params], [`eth:${from}`])).toEqual(true)
      expect(await check([params], [`eth:${to}`])).toEqual(true)
    })

    it('does not match from or to on another chain', async () => {
      const params: Params = { formula: 'transfer', from, to }
      expect(await check([params], [`arb1:${from}`, `oeth:${to}`])).toEqual(
        false,
      )
    })

    it('matches only on to when from is not set', async () => {
      const params: Params = { formula: 'transfer', to }
      expect(await check([params], [`eth:${from}`])).toEqual(false)
      expect(await check([params], [`eth:${to}`])).toEqual(true)
    })
  })

  it('matches when any of the diffs and any of the configs match', async () => {
    const other: Params = { formula: 'transfer', to: EthereumAddress.random() }
    expect(
      await check(
        [other, ...byAddress],
        [`arb1:${TRACKED}`, `eth:${OTHER}`, `eth:${TRACKED}`],
      ),
    ).toEqual(true)
  })

  it('ignores the case the address was written in', async () => {
    expect(await check(byAddress, [`eth:${TRACKED.toLowerCase()}`])).toEqual(
      true,
    )
  })

  it('returns false when there are no diffs', async () => {
    expect(await check(byAddress, [])).toEqual(false)
  })

  it('returns false when there is no tracked txs config', async () => {
    expect(await check(undefined, [`eth:${TRACKED}`])).toEqual(false)
    expect(await check([], [`eth:${TRACKED}`])).toEqual(false)
  })

  it('is shown as Yes on the project page', async () => {
    const diff = toDiffs([`eth:${TRACKED}`])
    const trackedTxsAffected = await canTrackedTxsBeAffected(
      mockProjectService(byAddress),
      'project-a',
      diff,
    )

    const markdown = renderProjectMarkdown(
      { name: 'project-a', changes: { diff, trackedTxsAffected } },
      false,
    )

    expect(markdown).toInclude('- **Tracked txs affected**: Yes')
  })

  function check(params: Params[] | undefined, addresses: string[]) {
    return canTrackedTxsBeAffected(
      mockProjectService(params),
      'project-a',
      toDiffs(addresses),
    )
  }

  function toDiffs(addresses: string[]): DiscoveryDiff[] {
    return addresses.map((address) => ({
      name: 'Contract',
      address: ChainSpecificAddress(address),
      addressType: 'Contract',
      diff: [{ key: 'A', before: '1', after: '2' }],
    }))
  }

  function mockProjectService(params: Params[] | undefined) {
    return mockObject<ProjectService>({
      getProject: mockFn().resolvesTo(
        params && {
          id: ProjectId('project-a'),
          trackedTxsConfig: params.map((params) => ({ params })),
        },
      ),
    })
  }
})
