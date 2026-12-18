import { assert, type Bytes, EthereumAddress } from '@l2beat/shared-pure'
import {
  DUP1,
  DUP16,
  OPCODES,
  opcodeAt,
  PUSH1,
  PUSH32,
  SWAP1,
  SWAP16,
} from './evmOpcodes'

const PRECOMPILE_ADDRESSES = [
  [0x01n, 'ecrecover'],
  [0x05n, 'modexp'],
  [0x06n, 'bn254Add'],
  [0x07n, 'bn254Mul'],
  [0x08n, 'bn254Pairing'],
  [0x0an, 'kzgPointEvaluation'],
  [0x0bn, 'bls12G1Add'],
  [0x0cn, 'bls12G1Msm'],
  [0x0dn, 'bls12G2Add'],
  [0x0en, 'bls12G2Msm'],
  [0x0fn, 'bls12PairingCheck'],
  [0x10n, 'bls12MapFpToG1'],
  [0x11n, 'bls12MapFp2ToG2'],
  [0x100n, 'p256Verify'],
] as const

export type PrecompileName = (typeof PRECOMPILE_ADDRESSES)[number][1]

const PRECOMPILES = new Map<bigint, PrecompileName>(PRECOMPILE_ADDRESSES)
const PRECOMPILE_ADDRESS_MAX = 0x100n

export interface PrecompileCall {
  precompile: PrecompileName
  pc: number
}

export interface PrecompileCalls {
  calls: PrecompileCall[]
  complete: boolean
}

export interface BytecodePrecompileScan extends PrecompileCalls {
  delegateCallTargets: EthereumAddress[]
}

const PUSH16 = PUSH1 + 15
const PUSH20 = PUSH1 + 19

const STATES_MAX = 100_000
const STACK_SIZE_MAX = 1024
const RETURN_ADDRESS_REPEATS_MAX = 3
const ADDRESS_MASK = (1n << 160n) - 1n
const WORD_MASK = (1n << 256n) - 1n

type Value = bigint | undefined

interface State {
  pc: number
  stack: Value[]
}

interface Program {
  code: Uint8Array
  codeSize: bigint
  pushValues: Value[]
  isJumpdest: Uint8Array
  addressLiterals: Set<bigint>
}

export function findPrecompileCalls(
  bytecode: Bytes,
  statesMax = STATES_MAX,
): PrecompileCalls {
  const { calls, complete } = analyzePrecompileCalls(bytecode, statesMax)
  return { calls, complete }
}

export function scanPrecompileCalls(
  bytecode: Bytes,
  statesMax = STATES_MAX,
): BytecodePrecompileScan {
  const { calls, delegateCallTargets, complete } = analyzePrecompileCalls(
    bytecode,
    statesMax,
  )
  return { calls, delegateCallTargets, complete }
}

export function hasOnlyPrecompileStaticCalls(
  bytecode: Bytes,
  statesMax = STATES_MAX,
): boolean {
  const { complete, hasNonPrecompileStaticCall } = analyzePrecompileCalls(
    bytecode,
    statesMax,
    true,
  )
  return complete && !hasNonPrecompileStaticCall
}

function analyzePrecompileCalls(
  bytecode: Bytes,
  statesMax = STATES_MAX,
  widenUnkeyed = false,
): BytecodePrecompileScan & { hasNonPrecompileStaticCall: boolean } {
  const program = decode(bytecode.toBuffer())
  const calls = new Map<string, PrecompileCall>()
  const delegateCallTargets = new Set<EthereumAddress>()
  const seen = new Set<string>()
  const pending: State[] = [{ pc: 0, stack: [] }]
  let complete = true
  let hasNonPrecompileStaticCall = false

  while (pending.length > 0) {
    const rawState = pending.pop()
    assert(rawState !== undefined)
    if (rawState.stack.length > STACK_SIZE_MAX) {
      continue
    }
    // When proving that every STATICCALL targets a precompile, widen every
    // stack slot omitted from `stateKey` to `undefined` before exploring so
    // `stateKey` is exact on the abstract state and never merges distinct
    // non-precompile targets under a precompile-only state.
    const state = widenUnkeyed ? widenState(program, rawState) : rawState
    const key = stateKey(program, state, widenUnkeyed)
    if (seen.has(key)) {
      continue
    }
    if (isDeepRecursion(program, state.stack)) {
      complete = false
      continue
    }
    if (seen.size >= statesMax) {
      complete = false
      break
    }
    seen.add(key)

    const result = runBlock(program, state)
    for (const call of result.calls) {
      calls.set(`${call.pc}:${call.precompile}`, call)
    }
    for (const target of result.delegateCallTargets) {
      delegateCallTargets.add(target)
    }
    pending.push(...result.next)
    if (result.unresolvedJump) {
      complete = false
    }
    if (result.hasNonPrecompileStaticCall) {
      hasNonPrecompileStaticCall = true
    }
  }
  const sortedCalls = [...calls.values()].sort(
    (a, b) => a.pc - b.pc || a.precompile.localeCompare(b.precompile),
  )
  const sortedDelegateCallTargets = [...delegateCallTargets].sort()
  return {
    calls: sortedCalls,
    delegateCallTargets: sortedDelegateCallTargets,
    complete,
    hasNonPrecompileStaticCall,
  }
}

function decode(code: Uint8Array): Program {
  const pushValues: Value[] = new Array(code.length)
  const isJumpdest = new Uint8Array(code.length)
  const addressLiterals = new Set<bigint>()
  for (let pc = 0; pc < code.length; pc++) {
    const op = code[pc]
    assert(op !== undefined)
    if (op === OPCODES.JUMPDEST.code) {
      isJumpdest[pc] = 1
    }
    if (op >= PUSH1 && op <= PUSH32) {
      const size = op - PUSH1 + 1
      let value = 0n
      for (let i = 1; i <= size; i++) {
        value = (value << 8n) | BigInt(code[pc + i] ?? 0)
      }
      pushValues[pc] = value
      if (
        ((op >= PUSH16 && op <= PUSH20) || op === PUSH32) &&
        value > PRECOMPILE_ADDRESS_MAX &&
        value < ADDRESS_MASK
      ) {
        addressLiterals.add(value)
      }
      pc += size
    }
  }
  return {
    code,
    codeSize: BigInt(code.length),
    pushValues,
    isJumpdest,
    addressLiterals,
  }
}

function isJumpTarget(program: Program, value: Value): value is bigint {
  return (
    value !== undefined &&
    value < program.codeSize &&
    program.isJumpdest[Number(value)] === 1
  )
}

function widenState(program: Program, state: State): State {
  return {
    pc: state.pc,
    stack: state.stack.map((value) =>
      isJumpTarget(program, value) || isAnyPrecompileAddress(value)
        ? value
        : undefined,
    ),
  }
}

function stateKey(
  program: Program,
  state: State,
  includeAllPrecompiles: boolean,
): string {
  let key = `${state.pc}:${state.stack.length}`
  for (let i = 0; i < state.stack.length; i++) {
    const value = state.stack[i]
    const keep = includeAllPrecompiles
      ? isJumpTarget(program, value) || isAnyPrecompileAddress(value)
      : isJumpTarget(program, value) ||
        isPrecompile(value) ||
        (value !== undefined &&
          program.addressLiterals.has(value & ADDRESS_MASK))
    if (keep && value !== undefined) {
      key += `,${i}=${value.toString(16)}`
    }
  }
  return key
}

function isPrecompile(value: Value): value is bigint {
  return precompileAt(value) !== undefined
}

function isDeepRecursion(program: Program, stack: Value[]): boolean {
  const repeats = new Map<bigint, number>()
  for (const value of stack) {
    if (!isJumpTarget(program, value)) {
      continue
    }
    const count = (repeats.get(value) ?? 0) + 1
    if (count > RETURN_ADDRESS_REPEATS_MAX) {
      return true
    }
    repeats.set(value, count)
  }
  return false
}

interface BlockResult {
  next: State[]
  calls: PrecompileCall[]
  delegateCallTargets: EthereumAddress[]
  unresolvedJump: boolean
  hasNonPrecompileStaticCall: boolean
}

function runBlock(program: Program, state: State): BlockResult {
  const { code, pushValues } = program
  const stack = [...state.stack]
  const next: State[] = []
  const calls: PrecompileCall[] = []
  const delegateCallTargets: EthereumAddress[] = []
  let unresolvedJump = false
  let hasNonPrecompileStaticCall = false
  const jumpTo = (target: Value) => {
    if (target === undefined) {
      unresolvedJump = true
    } else if (isJumpTarget(program, target)) {
      next.push({ pc: Number(target), stack: [...stack] })
    }
  }

  for (let pc = state.pc; pc < code.length; pc++) {
    const op = code[pc]
    assert(op !== undefined)
    if (op === OPCODES.PUSH0.code) {
      stack.push(0n)
    } else if (op >= PUSH1 && op <= PUSH32) {
      stack.push(pushValues[pc])
      pc += op - PUSH1 + 1
    } else if (op >= DUP1 && op <= DUP16) {
      const depth = op - DUP1 + 1
      if (stack.length < depth) break
      stack.push(stack[stack.length - depth])
    } else if (op >= SWAP1 && op <= SWAP16) {
      const depth = op - SWAP1 + 1
      if (stack.length < depth + 1) break
      const top = stack.length - 1
      const swapped = stack[top]
      stack[top] = stack[top - depth]
      stack[top - depth] = swapped
    } else if (isCall(op)) {
      const target = stack[stack.length - 2]
      const precompile = precompileAt(target)
      const delegateTarget =
        op === OPCODES.DELEGATECALL.code || op === OPCODES.CALLCODE.code
          ? delegateCallAddressAt(target)
          : undefined
      if (op === OPCODES.STATICCALL.code && !isAnyPrecompileAddress(target)) {
        hasNonPrecompileStaticCall = true
      }
      if (!applyOpcode(op, stack)) break
      if (precompile !== undefined) {
        calls.push({ precompile, pc })
      }
      if (delegateTarget !== undefined) {
        delegateCallTargets.push(delegateTarget)
      }
    } else if (op === OPCODES.JUMP.code) {
      if (stack.length < 1) break
      jumpTo(stack.pop())
      break
    } else if (op === OPCODES.JUMPI.code) {
      if (stack.length < 2) break
      const target = stack.pop()
      stack.pop()
      jumpTo(target)
    } else if (!applyOpcode(op, stack)) {
      break
    }
  }
  return {
    next,
    calls,
    delegateCallTargets,
    unresolvedJump,
    hasNonPrecompileStaticCall,
  }
}

function delegateCallAddressAt(target: Value): EthereumAddress | undefined {
  if (target === undefined) {
    return undefined
  }
  const addr = target & ADDRESS_MASK
  if (addr === 0n || isAnyPrecompileAddress(addr)) {
    return undefined
  }
  return EthereumAddress(`0x${addr.toString(16).padStart(40, '0')}`)
}

function isAnyPrecompileAddress(target: Value): boolean {
  if (target === undefined) return false
  const addr = target & ADDRESS_MASK
  return (addr >= 1n && addr <= 0x11n) || addr === 0x100n
}

function isCall(op: number): boolean {
  return (
    op === OPCODES.CALL.code ||
    op === OPCODES.CALLCODE.code ||
    op === OPCODES.DELEGATECALL.code ||
    op === OPCODES.STATICCALL.code
  )
}

function precompileAt(target: Value): PrecompileName | undefined {
  if (target === undefined) {
    return undefined
  }
  if (target <= PRECOMPILE_ADDRESS_MAX) {
    return PRECOMPILES.get(target)
  }
  if (target <= ADDRESS_MASK) {
    return undefined
  }
  return PRECOMPILES.get(target & ADDRESS_MASK)
}

function applyOpcode(op: number, stack: Value[]): boolean {
  const opcode = opcodeAt(op)
  if (opcode === undefined || stack.length < opcode.inputs) {
    return false
  }
  const { inputs, outputs } = opcode
  const right = stack[stack.length - 2]
  const left = stack[stack.length - 1]
  stack.length -= inputs
  const folded = fold(op, left, right)
  if (folded !== undefined) {
    stack.push(folded)
    return true
  }
  for (let i = 0; i < outputs; i++) {
    stack.push(undefined)
  }
  return true
}

function fold(op: number, left: Value, right: Value): Value {
  if (left === undefined || right === undefined) {
    return undefined
  }
  if (op === OPCODES.AND.code) {
    return left & right
  }
  if (op === OPCODES.SUB.code) {
    return (left - right) & WORD_MASK
  }
  if (op === OPCODES.SHL.code) {
    return left < 256n ? (right << left) & WORD_MASK : 0n
  }
  if (op === OPCODES.EXP.code && left === 2n) {
    return right < 256n ? 1n << right : 0n
  }
  return undefined
}
