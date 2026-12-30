import {
  EIP_7821_TRANSACTION_SELECTOR,
  EIP712_TX_TYPE,
  ENTRY_POINT_ADDRESS_0_6_0,
  ENTRY_POINT_ADDRESS_0_7_0,
  ENTRY_POINT_ADDRESS_0_8_0,
  ERC20ROUTER_TRANSACTION_SELECTOR,
  MAX_CALL_DEPTH,
  type Method,
  MULTICALL_V3,
  SAFE_EXEC_TRANSACTION_SELECTOR,
  SAFE_MULTI_SEND_CALL_ONLY_1_3_0,
} from '@l2beat/shared/uops'
import { type Block, EthereumAddress } from '@l2beat/shared-pure'
import { expect, mockFn, mockObject } from 'earl'
import { encodeFunctionData, encodePacked, type Hex, parseAbi } from 'viem'
import { RpcUopsAnalyzer, type UnreadCall } from './RpcUopsAnalyzer'

describe(RpcUopsAnalyzer.name, () => {
  describe(RpcUopsAnalyzer.prototype.calculateUops.name, () => {
    it('sums the operations of all transactions in the block', () => {
      const analyzer = new RpcUopsAnalyzer()
      const block = mockObject<Block>({
        transactions: [
          {
            to: MULTICALL_V3,
            data: MULTICALL_V3_AGGREGATE3_OF_4_CALLS,
            hash: '0x1',
          },
          { to: EthereumAddress.random(), data: '0x1234abcd', hash: '0x2' },
        ],
      })

      const result = analyzer.calculateUops(block)
      expect(result).toEqual(5)
    })
  })

  describe(RpcUopsAnalyzer.prototype.mapTransaction.name, () => {
    it('should handle ERC-4337:EntryPoint0.6.0', () => {
      const analyzer = new RpcUopsAnalyzer()
      const tx = {
        to: ENTRY_POINT_ADDRESS_0_6_0,
        data: '0x1234abcd',
        hash: '0x0',
      }

      analyzer.countUserOperations = mockFn().returns(2)

      const count = analyzer.mapTransaction(tx)
      expect(count).toEqual(2)
    })

    it('should handle ERC-4337:EntryPoint0.7.0', () => {
      const analyzer = new RpcUopsAnalyzer()
      const tx = {
        to: ENTRY_POINT_ADDRESS_0_7_0,
        data: '0x1234abcd',
        hash: '0x0',
      }

      analyzer.countUserOperations = mockFn().returns(2)

      const count = analyzer.mapTransaction(tx)
      expect(count).toEqual(2)
    })

    it('should handle ERC-4337:EntryPoint0.8.0', () => {
      const analyzer = new RpcUopsAnalyzer()
      const tx = {
        to: ENTRY_POINT_ADDRESS_0_8_0,
        data: '0x1234abcd',
        hash: '0x0',
      }

      analyzer.countUserOperations = mockFn().returns(2)

      const count = analyzer.mapTransaction(tx)
      expect(count).toEqual(2)
    })

    it('should handle Safe:MultiSendCallOnly1.3.0', () => {
      const analyzer = new RpcUopsAnalyzer()
      const tx = {
        to: SAFE_MULTI_SEND_CALL_ONLY_1_3_0,
        data: '0x1234abcd',
        hash: '0x0',
      }

      analyzer.countUserOperations = mockFn().returns(2)

      const count = analyzer.mapTransaction(tx)
      expect(count).toEqual(2)
    })

    it('should handle Safe:Singleton1.3.0', () => {
      const analyzer = new RpcUopsAnalyzer()
      const tx = {
        to: EthereumAddress.random(),
        data: `${SAFE_EXEC_TRANSACTION_SELECTOR}1234abcd`,
        hash: '0x0',
      }

      analyzer.countUserOperations = mockFn().returns(2)

      const count = analyzer.mapTransaction(tx)
      expect(count).toEqual(2)
    })

    it('should handle EIP-712', () => {
      const analyzer = new RpcUopsAnalyzer()
      const tx = {
        to: '0x123',
        data: '0x1234abcd',
        hash: '0x0',
        type: EIP712_TX_TYPE,
      }

      analyzer.countUserOperations = mockFn().returns(2)

      const count = analyzer.mapTransaction(tx)
      expect(count).toEqual(2)
    })

    it('should handle ERC20Router', () => {
      const analyzer = new RpcUopsAnalyzer()
      const tx = {
        to: EthereumAddress.random(),
        data: `${ERC20ROUTER_TRANSACTION_SELECTOR}1234abcd`,
        hash: '0x0',
      }

      analyzer.countUserOperations = mockFn().returns(2)

      const count = analyzer.mapTransaction(tx)
      expect(count).toEqual(2)
    })

    it('should handle EIP-7821', () => {
      const analyzer = new RpcUopsAnalyzer()
      const tx = {
        to: EthereumAddress.random(),
        data: `${EIP_7821_TRANSACTION_SELECTOR}1234abcd`,
        hash: '0x0',
      }

      analyzer.countUserOperations = mockFn().returns(2)

      const count = analyzer.mapTransaction(tx)
      expect(count).toEqual(2)
    })

    it('should handle unrecognized tx', () => {
      const analyzer = new RpcUopsAnalyzer()
      const tx = {
        to: EthereumAddress.random(),
        data: '0x1234abcd',
        hash: '0x0',
      }

      analyzer.countUserOperations = mockFn().returns(2)

      const count = analyzer.mapTransaction(tx)
      expect(count).toEqual(1)
    })
  })

  describe(RpcUopsAnalyzer.prototype.countUserOperations.name, () => {
    it('should correctly count static operations', () => {
      const analyzer = new RpcUopsAnalyzer()
      const mockMethods: Method[] = [
        { selector: '0x1234abcd', count: () => [{ type: 'static', count: 1 }] },
      ]

      const result = analyzer.countUserOperations('0x1234abcd', mockMethods)
      expect(result).toEqual(1)
    })

    it('should correctly count recursive operations', () => {
      const analyzer = new RpcUopsAnalyzer()
      const mockMethods: Method[] = [
        {
          selector: '0x1234abcd',
          count: () => [
            { type: 'static', count: 1 },
            { type: 'static', count: 1 },
          ],
        },
        {
          selector: '0x5678abcd',
          count: () => [{ type: 'recursive', calldata: '0x1234abcd' }],
        },
      ]

      const result = analyzer.countUserOperations('0x5678abcd', mockMethods)
      expect(result).toEqual(2)
    })

    it('should handle unknown selectors', () => {
      const analyzer = new RpcUopsAnalyzer()
      const mockMethods: Method[] = [
        { selector: '0x1234abcd', count: () => [{ type: 'static', count: 2 }] },
      ]

      const result = analyzer.countUserOperations('0x5678abcd', mockMethods)
      expect(result).toEqual(1)
    })
  })

  describe('batching methods', () => {
    const A = '0x00000000000000000000000000000000000000aa'
    const B = '0x00000000000000000000000000000000000000bb'

    it('counts each call of every Multicall3 method', () => {
      const plain = [
        { target: A, callData: '0x12345678' },
        { target: B, callData: '0x12345678' },
      ] as const
      const calldatas = [
        encodeFunctionData({
          abi: parseAbi([
            'function aggregate3Value((address target, bool allowFailure, uint256 value, bytes callData)[] calls)',
          ]),
          args: [
            plain.map((call) => ({ ...call, allowFailure: true, value: 0n })),
          ],
        }),
        encodeFunctionData({
          abi: parseAbi([
            'function tryAggregate(bool requireSuccess, (address target, bytes callData)[] calls)',
          ]),
          args: [false, plain],
        }),
        encodeFunctionData({
          abi: parseAbi([
            'function blockAndAggregate((address target, bytes callData)[] calls)',
          ]),
          args: [plain],
        }),
        encodeFunctionData({
          abi: parseAbi([
            'function tryBlockAndAggregate(bool requireSuccess, (address target, bytes callData)[] calls)',
          ]),
          args: [false, plain],
        }),
      ]
      const analyzer = new RpcUopsAnalyzer()
      for (const data of calldatas) {
        expect(
          analyzer.mapTransaction({ to: MULTICALL_V3, data, hash: '0x0' }),
        ).toEqual(2)
      }
    })

    // Why: UOPS below the transaction count read as lost activity, and the
    // recount refuses to publish them
    it('counts a batch with no calls as the one transaction it is', () => {
      const data = encodeFunctionData({
        abi: parseAbi([
          'function tryAggregate(bool requireSuccess, (address target, bytes callData)[] calls)',
        ]),
        args: [false, []],
      })
      expect(
        new RpcUopsAnalyzer().mapTransaction({
          to: MULTICALL_V3,
          data,
          hash: '0x0',
        }),
      ).toEqual(1)
    })

    it('counts each user operation of handleAggregatedOps', () => {
      const userOp = (sender: string) => ({
        sender: sender as `0x${string}`,
        nonce: 0n,
        initCode: '0x' as const,
        callData: '0x12345678' as const,
        accountGasLimits: `0x${'0'.repeat(64)}` as const,
        preVerificationGas: 0n,
        gasFees: `0x${'0'.repeat(64)}` as const,
        paymasterAndData: '0x' as const,
        signature: '0x' as const,
      })
      const data = encodeFunctionData({
        abi: parseAbi([
          'struct UserOp { address sender; uint256 nonce; bytes initCode; bytes callData; bytes32 accountGasLimits; uint256 preVerificationGas; bytes32 gasFees; bytes paymasterAndData; bytes signature; }',
          'struct OpsPerAggregator { UserOp[] userOps; address aggregator; bytes signature; }',
          'function handleAggregatedOps(OpsPerAggregator[] opsPerAggregator, address beneficiary)',
        ]),
        args: [
          [
            { userOps: [userOp(A), userOp(B)], aggregator: A, signature: '0x' },
            { userOps: [userOp(A)], aggregator: B, signature: '0x' },
          ],
          A,
        ],
      })

      const analyzer = new RpcUopsAnalyzer()
      expect(
        analyzer.mapTransaction({
          to: ENTRY_POINT_ADDRESS_0_7_0,
          data,
          hash: '0x0',
        }),
      ).toEqual(3)
    })

    // The v0.6 user operation has other fields, so another selector and rule
    it('counts the deployment and the nested calls of a v0.6 handleAggregatedOps', () => {
      const userOp = (
        sender: string,
        fields: { initCode?: `0x${string}`; callData?: `0x${string}` } = {},
      ) => ({
        sender: sender as `0x${string}`,
        nonce: 0n,
        initCode: fields.initCode ?? ('0x' as const),
        callData: fields.callData ?? ('0x12345678' as const),
        callGasLimit: 0n,
        verificationGasLimit: 0n,
        preVerificationGas: 0n,
        maxFeePerGas: 0n,
        maxPriorityFeePerGas: 0n,
        paymasterAndData: '0x' as const,
        signature: '0x' as const,
      })
      const executeBatch = encodeFunctionData({
        abi: parseAbi([
          'function executeBatch(address[] addresses, bytes[] inputs)',
        ]),
        args: [
          [A, B, A],
          ['0x12345678', '0x12345678', '0x12345678'],
        ],
      })
      const data = encodeFunctionData({
        abi: parseAbi([
          'struct UserOp { address sender; uint256 nonce; bytes initCode; bytes callData; uint256 callGasLimit; uint256 verificationGasLimit; uint256 preVerificationGas; uint256 maxFeePerGas; uint256 maxPriorityFeePerGas; bytes paymasterAndData; bytes signature; }',
          'struct OpsPerAggregator { UserOp[] userOps; address aggregator; bytes signature; }',
          'function handleAggregatedOps(OpsPerAggregator[] opsPerAggregator, address beneficiary)',
        ]),
        args: [
          [
            {
              // One deployment and three calls
              userOps: [
                userOp(A, { initCode: '0xabcdef', callData: executeBatch }),
              ],
              aggregator: A,
              signature: '0x',
            },
            { userOps: [userOp(A), userOp(B)], aggregator: B, signature: '0x' },
          ],
          A,
        ],
      })

      const analyzer = new RpcUopsAnalyzer()
      expect(
        analyzer.mapTransaction({
          to: ENTRY_POINT_ADDRESS_0_6_0,
          data,
          hash: '0x0',
        }),
      ).toEqual(6)
    })
  })

  // Why: nobody reviews UOPS coverage by hand, so the counter itself has to
  // tell each call it counts as one only because it does not read it,
  // without changing the published count.
  describe('telling what it cannot read', () => {
    it('returns the user operations sent to account methods no rule reads, per gap', () => {
      const known = encodeFunctionData({
        abi: parseAbi(['function execute(address,uint256,bytes)']),
        args: [ADDRESS, 0n, '0x'],
      })
      const block = mockObject<Block>({
        number: 7,
        timestamp: 0,
        transactions: [
          {
            to: ENTRY_POINT_ADDRESS_0_7_0,
            data: handleOps([known, '0xdeadbeef00']),
            hash: '0xbundle',
          },
          {
            to: ENTRY_POINT_ADDRESS_0_7_0,
            data: handleOps(['0xdeadbeef01']),
            hash: '0xother',
          },
        ],
      })

      const result = new RpcUopsAnalyzer().analyze(block)

      expect(result).toEqual({
        uops: 3,
        unreadUops: [
          {
            kind: 'account',
            contract: '',
            selector: '0xdeadbeef',
            count: 2,
            missed: 0,
            exampleTxHash: '0xbundle',
            exampleAccount: ADDRESS,
            exampleCalldata: '0xdeadbeef00',
          },
        ],
      })
    })

    // Why: EntryPoint v0.9 went uncounted because the counter only reads
    // EntryPoints on its list, and nothing said so.
    it('tells a bundle sent to an EntryPoint it does not list', () => {
      const unread: UnreadCall[] = []
      const data = handleOps(['0xdeadbeef00'])

      const count = new RpcUopsAnalyzer().mapTransaction(
        { to: UNLISTED, data, hash: '0x1' },
        (call) => unread.push(call),
      )

      expect(count).toEqual(1)
      expect(unread).toEqual([
        {
          kind: 'contract',
          to: UNLISTED,
          selector: '0x765e827f',
          calldata: data,
          missed: 0,
        },
      ])
    })

    // Why: a contract gap's share is what listing the contract would add,
    // and counting only the batch's own entries showed zero for a v0.6
    // bundle whose one operation deploys an account and makes three calls.
    it('tells what the counter would add for an unlisted batch, nested calls included', () => {
      const unread: UnreadCall[] = []
      const executeBatch = encodeFunctionData({
        abi: parseAbi([
          'function executeBatch(address[] addresses, bytes[] inputs)',
        ]),
        args: [
          [ADDRESS, ADDRESS, ADDRESS],
          ['0x12345678', '0x12345678', '0x12345678'],
        ],
      })
      const handleAggregatedOps = encodeFunctionData({
        abi: parseAbi([
          'struct UserOp { address sender; uint256 nonce; bytes initCode; bytes callData; uint256 callGasLimit; uint256 verificationGasLimit; uint256 preVerificationGas; uint256 maxFeePerGas; uint256 maxPriorityFeePerGas; bytes paymasterAndData; bytes signature; }',
          'struct OpsPerAggregator { UserOp[] userOps; address aggregator; bytes signature; }',
          'function handleAggregatedOps(OpsPerAggregator[] opsPerAggregator, address beneficiary)',
        ]),
        args: [
          [
            {
              userOps: [
                {
                  sender: ADDRESS,
                  nonce: 0n,
                  initCode: '0xabcdef',
                  callData: executeBatch,
                  callGasLimit: 0n,
                  verificationGasLimit: 0n,
                  preVerificationGas: 0n,
                  maxFeePerGas: 0n,
                  maxPriorityFeePerGas: 0n,
                  paymasterAndData: EMPTY,
                  signature: EMPTY,
                },
              ],
              aggregator: ADDRESS,
              signature: EMPTY,
            },
          ],
          ADDRESS,
        ],
      })
      const multiSend = encodeFunctionData({
        abi: parseAbi(['function multiSend(bytes transactions)']),
        args: [
          encodePacked(
            [
              'uint8',
              'address',
              'uint256',
              'uint256',
              'bytes',
              'uint8',
              'address',
              'uint256',
              'uint256',
              'bytes',
            ],
            [0, ADDRESS, 0n, 2n, '0x1234', 0, ADDRESS, 0n, 0n, '0x'],
          ),
        ],
      })

      const analyzer = new RpcUopsAnalyzer()
      for (const data of [handleAggregatedOps, multiSend]) {
        const count = analyzer.mapTransaction(
          { to: UNLISTED, data, hash: '0x1' },
          (call) => unread.push(call),
        )
        // The published count stays one until the contract is checked
        expect(count).toEqual(1)
      }

      expect(unread.map((call) => call.missed)).toEqual([3, 1])
      expect(
        analyzer.mapTransaction({
          to: ENTRY_POINT_ADDRESS_0_6_0,
          data: handleAggregatedOps,
          hash: '0x1',
        }),
      ).toEqual(4)
    })

    it('does not tell a batching method it reads', () => {
      const unread: UnreadCall[] = []

      new RpcUopsAnalyzer().mapTransaction(
        {
          to: MULTICALL_V3,
          data: MULTICALL_V3_AGGREGATE3_OF_4_CALLS,
          hash: '0x1',
        },
        (call) => unread.push(call),
      )

      expect(unread).toEqual([])
    })

    // Why: four bytes clash by chance, and a gap should be a real batch.
    it('does not tell a batching selector whose calldata does not decode', () => {
      const unread: UnreadCall[] = []

      new RpcUopsAnalyzer().mapTransaction(
        { to: UNLISTED, data: '0x765e827f1234', hash: '0x1' },
        (call) => unread.push(call),
      )

      expect(unread).toEqual([])
    })
  })

  // Why: the work to read a call, and what it adds to the count, have to
  // follow from its length
  describe('the limit on decoding work', () => {
    const CALL = [
      word(0xaa),
      word(0),
      word(96),
      word(4),
      '12345678'.padEnd(64, '0'),
    ]
    const OVERLAPPING_CALL = Array.from({ length: 16 }, () => word(96))

    it('counts a batch in which each call has its own data', () => {
      const batch = executeBatch([0, 160, 320], [...CALL, ...CALL, ...CALL])

      expect(count(ENTRY_POINT_ADDRESS_0_7_0, handleOps([batch]))).toEqual({
        count: 3,
        unread: [],
      })
    })

    it('counts a batch whose calls share data as one, and tells it', () => {
      const batch = executeBatch([0, 0, 0], CALL)

      expect(count(ENTRY_POINT_ADDRESS_0_7_0, handleOps([batch]))).toEqual({
        count: 1,
        unread: [
          {
            kind: 'account',
            to: ADDRESS,
            selector: '0x34fcd5be',
            calldata: batch,
          },
        ],
      })
      // The other user operations of the bundle count as before
      expect(
        count(ENTRY_POINT_ADDRESS_0_7_0, handleOps([batch, '0x', batch])).count,
      ).toEqual(3)
    })

    it('counts a batch whose calls overlap as one, and tells it', () => {
      const batch = executeBatch([0, 32, 64, 96, 128, 160], OVERLAPPING_CALL)

      const result = count(ENTRY_POINT_ADDRESS_0_7_0, handleOps([batch]))

      expect(result.count).toEqual(1)
      expect(result.unread.map((call) => call.selector)).toEqual(['0x34fcd5be'])
    })

    it('does the same for a batch decoded inside a rule', () => {
      const execute = (offsets: number[], tail: string[]) =>
        encodeFunctionData({
          abi: parseAbi(['function execute(bytes32 mode, bytes calls)']),
          args: [
            `0x01${'0'.repeat(62)}`,
            `0x${executeBatch(offsets, tail).slice(10)}`,
          ],
        })
      const own = execute([0, 160, 320], [...CALL, ...CALL, ...CALL])
      const shared = execute([0, 0, 0], CALL)

      expect(count(ENTRY_POINT_ADDRESS_0_7_0, handleOps([own]))).toEqual({
        count: 3,
        unread: [],
      })
      const result = count(ENTRY_POINT_ADDRESS_0_7_0, handleOps([shared]))
      expect(result.count).toEqual(1)
      expect(result.unread.map((call) => call.selector)).toEqual(['0xe9ae5c53'])
    })

    it('counts calls inside calls up to the limit on depth', () => {
      const batch = executeBatch([0, 160], [...CALL, ...CALL])

      expect(
        count(ENTRY_POINT_ADDRESS_0_7_0, nest(batch, MAX_CALL_DEPTH)),
      ).toEqual({ count: 2, unread: [] })
      // Not told: no EntryPoint sent the call that is too deep
      expect(
        count(ENTRY_POINT_ADDRESS_0_7_0, nest(batch, MAX_CALL_DEPTH + 1)),
      ).toEqual({ count: 1, unread: [] })
    })

    it('tells a user operation below the limit on depth', () => {
      const batch = executeBatch([0, 160], [...CALL, ...CALL])
      const bundle = nest(
        handleOps([batch]),
        MAX_CALL_DEPTH,
        ENTRY_POINT_ADDRESS_0_7_0,
      )

      const result = count(ENTRY_POINT_ADDRESS_0_7_0, bundle)

      expect(result.count).toEqual(1)
      expect(result.unread.map((call) => call.calldata)).toEqual([batch])
    })
  })
})

const MULTICALL_V3_AGGREGATE3_OF_4_CALLS =
  '0x82ad56cb0000000000000000000000000000000000000000000000000000000000000020000000000000000000000000000000000000000000000000000000000000000400000000000000000000000000000000000000000000000000000000000000800000000000000000000000000000000000000000000000000000000000000280000000000000000000000000000000000000000000000000000000000000042000000000000000000000000000000000000000000000000000000000000005c000000000000000000000000002238bb0085395ae52cd4755456891fc2fd5934d000000000000000000000000000000000000000000000000000000000000000100000000000000000000000000000000000000000000000000000000000000600000000000000000000000000000000000000000000000000000000000000164000000000000000000000000000000000000000000000000000000000075abd795d5418a00000000000000000000000000000000000000000000000000000000673f247b00000000000000000000000000000000000000000000000000000000000000c0000000000000000000000000000000000000000000000000000000000000001bde3868dd9a2ab4288f72284b1a7420d6390db93b5ccec47035c71fe2a98d556c36c863df0c9100b6268a90312c5c1a6a5c4ef1afcbfcf94abbda594818982909743ccd28307a009623a59bd7aff6de4746256859260d30c054fef4fb300f6f3c000000000000000000000000ab2cbae4c5a66eb7c115392e4d15e2cfc877b9e70000000000000000000000000000000000000000000000000000000000000060000000000000000000000000000000000000000000000000000000000000000d1d4b60718a8f91a5a8d7dae6fa0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000b5130cc30be369afeac34b61d60ddfdef84b7b6300000000000000000000000000000000000000000000000000000000000000010000000000000000000000000000000000000000000000000000000000000060000000000000000000000000000000000000000000000000000000000000010400000082000000000000000000000000000000000000000000000001a611f1666fe84c6300000000000000000000000000000000000000000000000000000000673f247b000000000000000000000000000000000000000000000000000000000000006018358f517cc6527eabfbaafcdc5ff57de7dbd683cf17a8de7f22900d8db2987300000000000000000000000043349fb50ec2494e285810f3fed2d042015a8f210000000000000000000000000000000000000000000000000000000000000060000000000000000000000000000000000000000000000000000000000000000d1d4b6071778f9195a5a8d7dafb0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000a770582353b573cbfdcc948751750eeb3ccf23cf000000000000000000000000000000000000000000000000000000000000000100000000000000000000000000000000000000000000000000000000000000600000000000000000000000000000000000000000000000000000000000000104000000820000000000000000000000000000000000000000000000d000db0ce74f1fcf8700000000000000000000000000000000000000000000000000000000673f24af000000000000000000000000000000000000000000000000000000000000006035c86360b9308d16cd50b77c72bf76997a9bf33f671fbc4e692b1bfe96aef7f1000000000000000000000000077495fbdd645b3d667d198fc85f97905c61a4720000000000000000000000000000000000000000000000000000000000000060000000000000000000000000000000000000000000000000000000000000000d161d608a8fa5a8acd9dae6fafb000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000046ef0071b1e2ff6b42d36e5a177ea43ae5917f4e000000000000000000000000000000000000000000000000000000000000000100000000000000000000000000000000000000000000000000000000000000600000000000000000000000000000000000000000000000000000000000000104000000820000000000000000000000000000000000000000000000af8347ea3f83b4000000000000000000000000000000000000000000000000000000000000673f24af0000000000000000000000000000000000000000000000000000000000000060ea078420052ad4433702241a49911a47a9789f6583865544114e0f9b32322427000000000000000000000000cc0c20e3cbcced39dfcad858f68b5330b476f9980000000000000000000000000000000000000000000000000000000000000060000000000000000000000000000000000000000000000000000000000000000d6071778a8f91a8acd7d9dae6fb0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000'

const ADDRESS: Hex = '0x0000000000000000000000000000000000000001'
const UNLISTED = '0x00000000000000000000000000000000000000ee'
const EMPTY: Hex = '0x'
const ZERO_WORD: Hex = `0x${'0'.repeat(64)}`

function handleOps(callDatas: Hex[]): Hex {
  return encodeFunctionData({
    abi: parseAbi([
      'struct PackedUserOperation { address sender; uint256 nonce; bytes initCode; bytes callData; bytes32 accountGasLimits; uint256 preVerificationGas; bytes32 gasFees; bytes paymasterAndData; bytes signature; }',
      'function handleOps(PackedUserOperation[] ops, address beneficiary)',
    ]),
    args: [
      callDatas.map((callData) => ({
        sender: ADDRESS,
        nonce: 0n,
        initCode: EMPTY,
        callData,
        accountGasLimits: ZERO_WORD,
        preVerificationGas: 0n,
        gasFees: ZERO_WORD,
        paymasterAndData: EMPTY,
        signature: EMPTY,
      })),
      ADDRESS,
    ],
  })
}

function count(to: string, data: Hex) {
  const unread: UnreadCall[] = []
  const count = new RpcUopsAnalyzer().mapTransaction(
    { to, data, hash: '0x1' },
    (call) => unread.push(call),
  )
  return { count, unread }
}

/**
 * executeBatch((address,uint256,bytes)[]) with each call at its offset from
 * the end of the list of offsets, as an encoder always gives each its own
 */
function executeBatch(offsets: number[], words: string[]): Hex {
  const start = offsets.length * 32
  return `0x34fcd5be${[
    word(32),
    word(offsets.length),
    ...offsets.map((offset) => word(start + offset)),
    ...words,
  ].join('')}`
}

/** The calldata inside this many execute calls, the innermost to `to` */
function nest(calldata: Hex, depth: number, to: Hex = ADDRESS): Hex {
  for (let i = 0; i < depth; i++) {
    calldata = encodeFunctionData({
      abi: parseAbi(['function execute(address,uint256,bytes)']),
      args: [i === 0 ? to : ADDRESS, 0n, calldata],
    })
  }
  return calldata
}

function word(value: number): string {
  return value.toString(16).padStart(64, '0')
}
