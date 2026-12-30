import {
  type PrivacyAnonymitySetDepositSource,
  ProjectService,
} from '@l2beat/config'
import { EthereumAddress, UnixTime } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { utils } from 'ethers'
import type {
  EvmPrivacyAnonymitySetSource,
  PrivacyFlowIndexerConfig,
  PrivacyRpcLog,
} from '../types'
import { FUNDING_PARAMS } from '../zkmoney/test/fixtures'
import { erc20Interface } from './erc20'
import { extractPrivacyAnonymitySetMember } from './extractPrivacyAnonymitySetMember'
import { extractPrivacyFlow } from './extractPrivacyFlow'

const privacyPoolsInterface = new utils.Interface([
  'event Deposited(address indexed depositor, uint256 commitment, uint256 label, uint256 value, uint256 precommitmentHash)',
  'event Withdrawn(address indexed processooor, uint256 value, uint256 spentNullifier, uint256 newCommitment)',
])

const railgunInterface = new utils.Interface([
  'event Shield(uint256 treeNumber, uint256 startPosition, tuple(bytes32 npk, tuple(uint8 tokenType, address tokenAddress, uint256 tokenSubID) token, uint120 value)[] commitments, tuple(bytes32[3] encryptedBundle, bytes32 shieldKey)[] shieldCiphertext, uint256[] fees)',
  'event Unshield(address to, tuple(uint8 tokenType, address tokenAddress, uint256 tokenSubID) token, uint256 amount, uint256 fee)',
])

const umbraInterface = new utils.Interface([
  'event Announcement(address indexed receiver, uint256 amount, address indexed token, bytes32 pkx, bytes32 ciphertext)',
  'event TokenWithdrawal(address indexed receiver, address indexed acceptor, uint256 amount, address indexed token)',
])

const umbraRegistryInterface = new utils.Interface([
  'event StealthKeyChanged(address indexed registrant, uint256 spendingPubKeyPrefix, uint256 spendingPubKey, uint256 viewingPubKeyPrefix, uint256 viewingPubKey)',
])

const zkMoneyInterface = new utils.Interface([
  'event Deposit(bytes32 indexed recipientCommitment, uint256 amount, bytes32 key, uint256 index)',
  'event WithdrawalOrRefund(uint8 indexed flow, bytes32 indexed nullifier, address indexed executor, uint256 executionAmount)',
])

const tacitPayInterface = new utils.Interface([
  'event Transact(bytes32 indexed nf0, bytes32 indexed nf1, bytes32 outLeaf0, bytes32 outLeaf1, uint256 firstIndex, bytes32 newRoot, address recipient, int256 extAmount, address relayer, uint256 fee, bytes memo0, bytes memo1)',
])

const starfishInterface = new utils.Interface([
  'event Deposited(bytes32 indexed asset, uint256 shares, uint256 amount, bytes32 body, address refund, address indexed from)',
  'event Published(uint256 indexed height, bytes publicValues, tuple(bytes leaves, bytes memos, bytes32[] nullifiers, bytes32[] anchors, bytes deposits, bytes exits, address[] refunds, bytes migrations, bytes migrationTotals) lists)',
])

const ADDRESS = EthereumAddress.random()
const TOKEN_ADDRESS = EthereumAddress(
  '0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2',
)
const OTHER_TOKEN_ADDRESS = EthereumAddress(
  '0x6B175474E89094C44Da98b954EedeAC495271d0F',
)
const ETH_TOKEN_PLACEHOLDER = EthereumAddress(
  '0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE',
)

const baseFlowConfig = {
  id: 'test-id',
  projectId: 'test',
  bucketId: 'test-bucket',
  direction: 'deposit' as const,
  chain: 'ethereum',
  address: ADDRESS,
  event: 'Deposited',
  sinceTimestamp: UnixTime(0),
  priceId: 'ethereum',
  decimals: 18,
}

function encodeLog(
  iface: utils.Interface,
  eventName: string,
  args: unknown[],
): PrivacyRpcLog {
  const encoded = iface.encodeEventLog(eventName, args)
  return {
    address: ADDRESS.toString(),
    data: encoded.data,
    topics: encoded.topics,
  }
}

describe(extractPrivacyFlow.name, () => {
  describe('zkapi native ETH events', () => {
    const iface = new utils.Interface([
      'event NoteDeposited(uint32 indexed noteId, bytes32 indexed commitment, uint128 amount, uint64 expiryTs, uint256 newRoot)',
      'event MutualClose(uint32 indexed noteId, uint256 nullifier, uint128 finalBalance, address destination)',
      'event EscapeWithdrawalFinalized(uint32 indexed noteId, uint256 nullifier, uint128 finalBalance, address destination)',
      'event EscapeWithdrawalInitiated(uint32 indexed noteId, uint256 nullifier, uint128 finalBalance, address destination, uint64 challengeDeadline, uint256 newRoot)',
    ])
    const params = { weiPerUnit: '1000000000' }

    it('converts deposits from gwei to wei without losing integer precision', () => {
      const amount = 9_007_199_254_740_991n
      const log = encodeLog(iface, 'NoteDeposited', [
        30,
        utils.hexZeroPad('0x01', 32),
        amount,
        1_793_404_800,
        123,
      ])
      expect(
        extractPrivacyFlow(
          { event: log.topics[0]!, extractor: 'zkApiDeposit', params },
          log,
        ),
      ).toEqual({ count: 1, amount: amount * 1_000_000_000n })
    })

    for (const event of ['MutualClose', 'EscapeWithdrawalFinalized']) {
      it(`counts only the user payout in ${event}`, () => {
        const log = encodeLog(iface, event, [7, 123, 23_456_789n, ADDRESS])
        expect(
          extractPrivacyFlow(
            { event: log.topics[0]!, extractor: 'zkApiWithdrawal', params },
            log,
          ),
        ).toEqual({ count: 1, amount: 23_456_789_000_000_000n })
      })
    }

    it('counts a zero-balance closure without inventing a payout', () => {
      const log = encodeLog(iface, 'MutualClose', [7, 123, 0, ADDRESS])
      expect(
        extractPrivacyFlow(
          { event: log.topics[0]!, extractor: 'zkApiWithdrawal', params },
          log,
        ),
      ).toEqual({ count: 1, amount: 0n })
    })

    it('rejects escape initiation because no payout has happened', () => {
      const log = encodeLog(iface, 'EscapeWithdrawalInitiated', [
        7,
        123,
        23_456_789n,
        ADDRESS,
        1_793_404_800,
        456,
      ])
      expect(() =>
        extractPrivacyFlow(
          { event: log.topics[0]!, extractor: 'zkApiWithdrawal', params },
          log,
        ),
      ).toThrow()
    })
  })

  describe('zk.money portal events', () => {
    it('counts the credited deposit amount', () => {
      const log = encodeLog(zkMoneyInterface, 'Deposit', [
        utils.hexZeroPad('0x01', 32),
        1_234_567_890_123_456_789_012n,
        utils.hexZeroPad('0x02', 32),
        1,
      ])

      expect(
        extractPrivacyFlow(
          {
            extractor: 'zkMoneyDeposit',
            event: log.topics[0]!,
            params: FUNDING_PARAMS,
          },
          log,
        ),
      ).toEqual({ count: 1, amount: 1_234_567_890_123_456_789_012n })
    })

    // Flow 0 is a withdrawal, flows 1–3 are the three refund routes.
    for (const flow of [0, 1, 2, 3]) {
      it(`counts flow ${flow} with any executor and no additional fee subtraction`, () => {
        const log = encodeLog(zkMoneyInterface, 'WithdrawalOrRefund', [
          flow,
          utils.hexZeroPad('0x03', 32),
          OTHER_TOKEN_ADDRESS,
          1_234_567_890_123_456_789_012n,
        ])

        expect(log.topics[0]).toEqual(
          '0x0ef2e2e9f18042ca214d1bee833209f28326ffa8f4a6b0dc92172caf71bc5433',
        )
        expect(
          extractPrivacyFlow(
            {
              extractor: 'zkMoneyWithdrawal',
              event: log.topics[0]!,
              params: {},
            },
            log,
          ),
        ).toEqual({ count: 1, amount: 1_234_567_890_123_456_789_012n })
      })
    }
  })

  describe('erc20Transfer', () => {
    const config: PrivacyFlowIndexerConfig = {
      ...baseFlowConfig,
      event: 'Transfer',
      extractor: 'erc20Transfer',
      params: { to: ADDRESS },
    }

    it('returns the transferred value with count=1', () => {
      const log = encodeLog(erc20Interface, 'Transfer', [
        TOKEN_ADDRESS,
        ADDRESS,
        1500n,
      ])

      expect(extractPrivacyFlow(config, log)).toEqual({
        count: 1,
        amount: 1500n,
      })
    })

    it('ignores zero-value transfers', () => {
      const log = encodeLog(erc20Interface, 'Transfer', [
        TOKEN_ADDRESS,
        ADDRESS,
        0n,
      ])

      expect(extractPrivacyFlow(config, log)).toEqual(undefined)
    })

    it('ignores self transfers', () => {
      const log = encodeLog(erc20Interface, 'Transfer', [
        ADDRESS,
        ADDRESS,
        1500n,
      ])

      expect(extractPrivacyFlow(config, log)).toEqual(undefined)
    })

    it('ignores transfers whose recipient is not the configured `to`', () => {
      const log = encodeLog(erc20Interface, 'Transfer', [
        TOKEN_ADDRESS,
        OTHER_TOKEN_ADDRESS,
        1500n,
      ])

      expect(extractPrivacyFlow(config, log)).toEqual(undefined)
    })

    it('ignores transfers whose sender is not the configured `from`', () => {
      const log = encodeLog(erc20Interface, 'Transfer', [
        OTHER_TOKEN_ADDRESS,
        TOKEN_ADDRESS,
        1500n,
      ])

      expect(
        extractPrivacyFlow({ ...config, params: { from: ADDRESS } }, log),
      ).toEqual(undefined)
    })
  })

  describe('fixedAmount', () => {
    it('returns the configured fixed amount with count=1', () => {
      const config: PrivacyFlowIndexerConfig = {
        ...baseFlowConfig,
        extractor: 'fixedAmount',
        params: { amount: '1000000000000000000' },
      }
      const log: PrivacyRpcLog = {
        address: ADDRESS.toString(),
        data: '0x',
        topics: [],
      }

      const result = extractPrivacyFlow(config, log)

      expect(result).toEqual({ count: 1, amount: 1_000_000_000_000_000_000n })
    })
  })

  describe('privacyPoolsValue', () => {
    it('extracts value from Deposited event', () => {
      const config: PrivacyFlowIndexerConfig = {
        ...baseFlowConfig,
        extractor: 'privacyPoolsValue',
        params: {},
      }
      const depositor = EthereumAddress.random()
      const log = encodeLog(privacyPoolsInterface, 'Deposited', [
        depositor.toString(),
        1n,
        2n,
        12_345n,
        4n,
      ])

      const result = extractPrivacyFlow(config, log)

      expect(result).toEqual({ count: 1, amount: 12_345n })
    })

    it('extracts value from Withdrawn event', () => {
      const config: PrivacyFlowIndexerConfig = {
        ...baseFlowConfig,
        direction: 'withdrawal',
        event: 'Withdrawn',
        extractor: 'privacyPoolsValue',
        params: {},
      }
      const log = encodeLog(privacyPoolsInterface, 'Withdrawn', [
        EthereumAddress.random().toString(),
        9_999n,
        1n,
        2n,
      ])

      const result = extractPrivacyFlow(config, log)

      expect(result).toEqual({ count: 1, amount: 9_999n })
    })
  })

  describe('privacyPoolsV2Value', () => {
    const iface = new utils.Interface([
      'event Deposited(uint256 outputCommitment, address indexed asset, uint256 depositedValue, address indexed caller)',
      'event Transacted(uint256[] outputCommitments, uint256[] nullifierHashes, address indexed asset, uint256 withdrawnValue, address indexed caller)',
      'event Ragequit(address indexed ragequitter, address indexed asset, uint256 value, uint256 commitment, uint256 nullifierHash, uint256 label)',
    ])
    const params = { tokenAddress: TOKEN_ADDRESS }

    it('extracts a deposit of the configured asset', () => {
      const log = encodeLog(iface, 'Deposited', [
        1,
        TOKEN_ADDRESS,
        500n,
        ADDRESS,
      ])
      expect(
        extractPrivacyFlow(
          { event: log.topics[0]!, extractor: 'privacyPoolsV2Value', params },
          log,
        ),
      ).toEqual({ count: 1, amount: 500n })
    })

    it('extracts the withdrawn value of a transact', () => {
      const log = encodeLog(iface, 'Transacted', [
        [1, 2],
        [3],
        TOKEN_ADDRESS,
        700n,
        ADDRESS,
      ])
      expect(
        extractPrivacyFlow(
          { event: log.topics[0]!, extractor: 'privacyPoolsV2Value', params },
          log,
        ),
      ).toEqual({ count: 1, amount: 700n })
    })

    it('extracts a ragequit', () => {
      const log = encodeLog(iface, 'Ragequit', [
        ADDRESS,
        TOKEN_ADDRESS,
        900n,
        1,
        2,
        3,
      ])
      expect(
        extractPrivacyFlow(
          { event: log.topics[0]!, extractor: 'privacyPoolsV2Value', params },
          log,
        ),
      ).toEqual({ count: 1, amount: 900n })
    })

    it('ignores another asset of the same vault', () => {
      const log = encodeLog(iface, 'Deposited', [
        1,
        OTHER_TOKEN_ADDRESS,
        500n,
        ADDRESS,
      ])
      expect(
        extractPrivacyFlow(
          { event: log.topics[0]!, extractor: 'privacyPoolsV2Value', params },
          log,
        ),
      ).toEqual(undefined)
    })

    it('ignores a pure private transfer, which withdraws nothing', () => {
      const log = encodeLog(iface, 'Transacted', [
        [1],
        [2],
        EthereumAddress.ZERO,
        0n,
        ADDRESS,
      ])
      expect(
        extractPrivacyFlow(
          { event: log.topics[0]!, extractor: 'privacyPoolsV2Value', params },
          log,
        ),
      ).toEqual(undefined)
    })
  })

  describe('tacitPay', () => {
    const deposit = { extractor: 'tacitPayDeposit', params: {} } as const
    const withdrawal = { extractor: 'tacitPayWithdrawal', params: {} } as const

    it('counts a positive extAmount as a deposit only', () => {
      const log = tacitPayTransact(500n, 0n)
      expect(
        extractPrivacyFlow({ event: log.topics[0]!, ...deposit }, log),
      ).toEqual({ count: 1, amount: 500n })
      expect(
        extractPrivacyFlow({ event: log.topics[0]!, ...withdrawal }, log),
      ).toEqual(undefined)
    })

    it('counts a negative extAmount as a withdrawal, without the relayer fee', () => {
      const log = tacitPayTransact(-700n, 30n)
      expect(
        extractPrivacyFlow({ event: log.topics[0]!, ...withdrawal }, log),
      ).toEqual({ count: 1, amount: 700n })
      expect(
        extractPrivacyFlow({ event: log.topics[0]!, ...deposit }, log),
      ).toEqual(undefined)
    })

    it('ignores a private transfer, which crosses no boundary', () => {
      const log = tacitPayTransact(0n, 30n)
      expect(
        extractPrivacyFlow({ event: log.topics[0]!, ...deposit }, log),
      ).toEqual(undefined)
      expect(
        extractPrivacyFlow({ event: log.topics[0]!, ...withdrawal }, log),
      ).toEqual(undefined)
    })
  })

  describe('starfish', () => {
    const ETH = 1
    const DAI = 3
    const deposit = {
      extractor: 'starfishDeposit',
      params: { asset: ETH },
    } as const
    const withdrawal = {
      extractor: 'starfishWithdrawal',
      params: { asset: ETH },
    } as const
    const leader = EthereumAddress.random()
    const user = EthereumAddress.random()
    const other = EthereumAddress.random()

    it('scales a deposit from value units to base units', () => {
      const log = starfishDeposited(ETH, 500_000n, user)
      expect(
        extractPrivacyFlow({ event: log.topics[0]!, ...deposit }, log),
      ).toEqual({ count: 1, amount: 5_000_000_000_000_000n })
    })

    it("ignores another asset's deposit", () => {
      const log = starfishDeposited(DAI, 500_000n, user)
      expect(
        extractPrivacyFlow({ event: log.topics[0]!, ...deposit }, log),
      ).toEqual(undefined)
    })

    it("counts a block's exits of the asset without the leader's tip", () => {
      const log = starfishPublished(leader, [
        { asset: ETH, units: 10_768n, to: leader },
        { asset: ETH, units: 199_799n, to: user },
        { asset: ETH, units: 100n, to: other },
        { asset: DAI, units: 7n, to: user },
      ])
      expect(
        extractPrivacyFlow({ event: log.topics[0]!, ...withdrawal }, log),
      ).toEqual({ count: 2, amount: 1_998_990_000_000_000n })
    })

    it('returns nothing for a block that pays only tips', () => {
      const log = starfishPublished(leader, [
        { asset: ETH, units: 10_768n, to: leader },
      ])
      expect(
        extractPrivacyFlow({ event: log.topics[0]!, ...withdrawal }, log),
      ).toEqual(undefined)
    })
  })

  describe('railgunShield', () => {
    const config: PrivacyFlowIndexerConfig = {
      ...baseFlowConfig,
      event: 'Shield',
      extractor: 'railgunShield',
      params: { tokenAddress: TOKEN_ADDRESS },
    }

    it('sums values of matching ERC20 commitments', () => {
      const log = encodeLog(railgunInterface, 'Shield', [
        1n,
        0n,
        [
          {
            npk: '0x' + '11'.repeat(32),
            token: {
              tokenType: 0, // ERC20
              tokenAddress: TOKEN_ADDRESS.toString(),
              tokenSubID: 0n,
            },
            value: 100n,
          },
          {
            npk: '0x' + '22'.repeat(32),
            token: {
              tokenType: 0, // ERC20
              tokenAddress: TOKEN_ADDRESS.toString(),
              tokenSubID: 0n,
            },
            value: 250n,
          },
        ],
        [],
        [],
      ])

      const result = extractPrivacyFlow(config, log)

      expect(result).toEqual({ count: 2, amount: 350n })
    })

    it('skips non-ERC20 commitments', () => {
      const log = encodeLog(railgunInterface, 'Shield', [
        1n,
        0n,
        [
          {
            npk: '0x' + '11'.repeat(32),
            token: {
              tokenType: 1, // not ERC20
              tokenAddress: TOKEN_ADDRESS.toString(),
              tokenSubID: 0n,
            },
            value: 100n,
          },
          {
            npk: '0x' + '22'.repeat(32),
            token: {
              tokenType: 0,
              tokenAddress: TOKEN_ADDRESS.toString(),
              tokenSubID: 0n,
            },
            value: 500n,
          },
        ],
        [],
        [],
      ])

      const result = extractPrivacyFlow(config, log)

      expect(result).toEqual({ count: 1, amount: 500n })
    })

    it('skips commitments with mismatched token address', () => {
      const log = encodeLog(railgunInterface, 'Shield', [
        1n,
        0n,
        [
          {
            npk: '0x' + '11'.repeat(32),
            token: {
              tokenType: 0,
              tokenAddress: OTHER_TOKEN_ADDRESS.toString(),
              tokenSubID: 0n,
            },
            value: 100n,
          },
        ],
        [],
        [],
      ])

      const result = extractPrivacyFlow(config, log)

      expect(result).toEqual(undefined)
    })

    it('returns undefined when no commitments match', () => {
      const log = encodeLog(railgunInterface, 'Shield', [1n, 0n, [], [], []])

      const result = extractPrivacyFlow(config, log)

      expect(result).toEqual(undefined)
    })
  })

  describe('railgunUnshield', () => {
    const config: PrivacyFlowIndexerConfig = {
      ...baseFlowConfig,
      direction: 'withdrawal',
      event: 'Unshield',
      extractor: 'railgunUnshield',
      params: { tokenAddress: TOKEN_ADDRESS },
    }

    it('extracts amount from matching ERC20 Unshield event', () => {
      const log = encodeLog(railgunInterface, 'Unshield', [
        EthereumAddress.random().toString(),
        {
          tokenType: 0,
          tokenAddress: TOKEN_ADDRESS.toString(),
          tokenSubID: 0n,
        },
        777n,
        3n,
      ])

      const result = extractPrivacyFlow(config, log)

      expect(result).toEqual({ count: 1, amount: 777n })
    })

    it('returns undefined for non-ERC20 token type', () => {
      const log = encodeLog(railgunInterface, 'Unshield', [
        EthereumAddress.random().toString(),
        {
          tokenType: 2,
          tokenAddress: TOKEN_ADDRESS.toString(),
          tokenSubID: 0n,
        },
        777n,
        3n,
      ])

      const result = extractPrivacyFlow(config, log)

      expect(result).toEqual(undefined)
    })

    it('returns undefined when token address does not match', () => {
      const log = encodeLog(railgunInterface, 'Unshield', [
        EthereumAddress.random().toString(),
        {
          tokenType: 0,
          tokenAddress: OTHER_TOKEN_ADDRESS.toString(),
          tokenSubID: 0n,
        },
        777n,
        3n,
      ])

      const result = extractPrivacyFlow(config, log)

      expect(result).toEqual(undefined)
    })
  })

  describe('umbraAmount', () => {
    const config: PrivacyFlowIndexerConfig = {
      ...baseFlowConfig,
      event: 'Announcement',
      extractor: 'umbraAmount',
      params: { tokenAddress: TOKEN_ADDRESS },
    }

    function announcement(tokenAddress: EthereumAddress, amount: bigint) {
      return encodeLog(umbraInterface, 'Announcement', [
        EthereumAddress.random().toString(),
        amount,
        tokenAddress.toString(),
        '0x' + '11'.repeat(32),
        '0x' + '22'.repeat(32),
      ])
    }

    it('extracts amount from matching Announcement event', () => {
      const result = extractPrivacyFlow(
        config,
        announcement(TOKEN_ADDRESS, 42n),
      )

      expect(result).toEqual({ count: 1, amount: 42n })
    })

    it('returns undefined when the announced token does not match', () => {
      const result = extractPrivacyFlow(
        config,
        announcement(OTHER_TOKEN_ADDRESS, 42n),
      )

      expect(result).toEqual(undefined)
    })

    it('extracts amount from matching TokenWithdrawal event', () => {
      const log = encodeLog(umbraInterface, 'TokenWithdrawal', [
        EthereumAddress.random().toString(),
        EthereumAddress.random().toString(),
        555n,
        TOKEN_ADDRESS.toString(),
      ])

      const result = extractPrivacyFlow(
        { ...config, direction: 'withdrawal', event: 'TokenWithdrawal' },
        log,
      )

      expect(result).toEqual({ count: 1, amount: 555n })
    })

    it('returns undefined when the withdrawn token does not match', () => {
      const log = encodeLog(umbraInterface, 'TokenWithdrawal', [
        EthereumAddress.random().toString(),
        EthereumAddress.random().toString(),
        555n,
        OTHER_TOKEN_ADDRESS.toString(),
      ])

      const result = extractPrivacyFlow(
        { ...config, direction: 'withdrawal', event: 'TokenWithdrawal' },
        log,
      )

      expect(result).toEqual(undefined)
    })

    it('counts an ETH Announcement as both a deposit and a withdrawal', () => {
      const ethConfig: PrivacyFlowIndexerConfig = {
        ...config,
        params: { tokenAddress: ETH_TOKEN_PLACEHOLDER },
      }
      const log = announcement(ETH_TOKEN_PLACEHOLDER, 7n)

      expect(extractPrivacyFlow(ethConfig, log)).toEqual({
        count: 1,
        amount: 7n,
      })
      expect(
        extractPrivacyFlow({ ...ethConfig, direction: 'withdrawal' }, log),
      ).toEqual({ count: 1, amount: 7n })
    })
  })
})

describe(extractPrivacyAnonymitySetMember.name, () => {
  it('uses the event depositor for Privacy Pools deposits', () => {
    const source = {
      event: 'Deposited',
      extractor: 'privacyPoolsValue',
      params: {},
    } satisfies PrivacyAnonymitySetDepositSource
    const depositor = EthereumAddress.random()
    const log = encodeLog(privacyPoolsInterface, 'Deposited', [
      depositor.toString(),
      1n,
      2n,
      12_345n,
      4n,
    ])

    expect(extractPrivacyAnonymitySetMember(source, log)).toEqual({
      amount: 12_345n,
      origin: { type: 'event', sender: depositor },
    })
  })

  it('does not fall back to the transaction sender for Privacy Pools', () => {
    const source = {
      event: 'Withdrawn',
      extractor: 'privacyPoolsValue',
      params: {},
    } satisfies PrivacyAnonymitySetDepositSource
    const log = encodeLog(privacyPoolsInterface, 'Withdrawn', [
      EthereumAddress.random().toString(),
      9_999n,
      1n,
      2n,
    ])

    expect(() => extractPrivacyAnonymitySetMember(source, log)).toThrow(
      'Privacy Pools deposit is missing depositor',
    )
  })

  it('requests the transaction sender for Privacy Pools v2 deposits', () => {
    const iface = new utils.Interface([
      'event Deposited(uint256 outputCommitment, address indexed asset, uint256 depositedValue, address indexed caller)',
    ])
    const log = encodeLog(iface, 'Deposited', [1, TOKEN_ADDRESS, 500n, ADDRESS])
    expect(
      extractPrivacyAnonymitySetMember(
        {
          event: log.topics[0]!,
          extractor: 'privacyPoolsV2Value',
          params: { tokenAddress: TOKEN_ADDRESS },
        },
        log,
      ),
    ).toEqual({ amount: 500n, origin: { type: 'transaction' } })
  })

  it('takes the refund address of a Starfish deposit as the depositor', () => {
    const user = EthereumAddress.random()
    const log = starfishDeposited(1, 500_000n, user)
    const source = {
      event: log.topics[0]!,
      extractor: 'starfishDeposit',
      params: { asset: 1 },
    } satisfies PrivacyAnonymitySetDepositSource
    expect(extractPrivacyAnonymitySetMember(source, log)).toEqual({
      amount: 5_000_000_000_000_000n,
      origin: { type: 'event', sender: user },
    })
    expect(
      extractPrivacyAnonymitySetMember(
        { ...source, params: { asset: 2 } },
        log,
      ),
    ).toEqual(undefined)
  })

  it('requests the transaction sender for Tacit Pay deposits', () => {
    const log = tacitPayTransact(500n, 0n)
    expect(
      extractPrivacyAnonymitySetMember(
        { event: log.topics[0]!, extractor: 'tacitPayDeposit', params: {} },
        log,
      ),
    ).toEqual({ amount: 500n, origin: { type: 'transaction' } })
  })

  it('requests the transaction sender for fixed deposits', () => {
    const source = {
      event: 'Deposit',
      extractor: 'fixedAmount',
      params: { amount: '100' },
    } satisfies PrivacyAnonymitySetDepositSource

    expect(
      extractPrivacyAnonymitySetMember(source, {
        address: ADDRESS.toString(),
        data: '0x',
        topics: [],
      }),
    ).toEqual({ amount: 100n, origin: { type: 'transaction' } })
  })

  it('drops zero-value deposits', () => {
    const source = {
      event: 'Deposited',
      extractor: 'privacyPoolsValue',
      params: {},
    } satisfies PrivacyAnonymitySetDepositSource
    const log = encodeLog(privacyPoolsInterface, 'Deposited', [
      EthereumAddress.random().toString(),
      1n,
      2n,
      0n,
      4n,
    ])

    expect(extractPrivacyAnonymitySetMember(source, log)).toEqual(undefined)
  })

  it('credits an Umbra key registration to its registrant with amount 0', () => {
    const source = {
      event: 'StealthKeyChanged',
      extractor: 'umbraStealthKeyChanged',
      params: {},
    } satisfies EvmPrivacyAnonymitySetSource
    const registrant = EthereumAddress.random()
    const log = encodeLog(umbraRegistryInterface, 'StealthKeyChanged', [
      registrant.toString(),
      2n,
      3n,
      2n,
      5n,
    ])

    expect(extractPrivacyAnonymitySetMember(source, log)).toEqual({
      amount: 0n,
      origin: { type: 'event', sender: registrant },
    })
  })

  it('parses the event that Umbra key registrations are configured with', async () => {
    const umbra = await new ProjectService().getProject({
      slug: 'umbra',
      select: ['privacyInfo'],
    })
    const anonymitySet = umbra?.privacyInfo.anonymitySet
    if (anonymitySet?.type !== 'key-registrations') {
      throw new Error('Umbra should track key registrations')
    }

    expect(anonymitySet.event).toEqual(
      umbraRegistryInterface.getEventTopic('StealthKeyChanged'),
    )
  })
})

function tacitPayTransact(extAmount: bigint, fee: bigint): PrivacyRpcLog {
  return encodeLog(tacitPayInterface, 'Transact', [
    `0x${'11'.repeat(32)}`,
    `0x${'00'.repeat(32)}`,
    `0x${'22'.repeat(32)}`,
    `0x${'33'.repeat(32)}`,
    10n,
    `0x${'44'.repeat(32)}`,
    extAmount < 0n ? ADDRESS : EthereumAddress.ZERO,
    extAmount,
    fee === 0n ? EthereumAddress.ZERO : ADDRESS,
    fee,
    '0x',
    '0x',
  ])
}

function word(value: bigint | number): string {
  return BigInt(value).toString(16).padStart(64, '0')
}

// A zap contract sends the deposit, so `from` differs from the refund address.
function starfishDeposited(
  asset: number,
  units: bigint,
  refund: EthereumAddress,
): PrivacyRpcLog {
  return encodeLog(starfishInterface, 'Deposited', [
    `0x${word(asset)}`,
    units,
    units,
    `0x${'22'.repeat(32)}`,
    refund,
    ADDRESS,
  ])
}

function starfishPublished(
  tipRecipient: EthereumAddress,
  exits: { asset: number; units: bigint; to: EthereumAddress }[],
): PrivacyRpcLog {
  // Word 12 holds the entries passed over, the tip recipient and the time.
  const words = Array.from({ length: 18 }, () => word(0))
  words[12] = `00000000${tipRecipient.slice(2).toLowerCase()}000000006b23c8d1`
  const list = exits
    .map((e) => word(e.asset) + word(e.units) + word(BigInt(e.to)))
    .join('')
  return encodeLog(starfishInterface, 'Published', [
    7n,
    `0x${words.join('')}`,
    ['0x', '0x', [], [], '0x', `0x${list}`, [], '0x', '0x'],
  ])
}
