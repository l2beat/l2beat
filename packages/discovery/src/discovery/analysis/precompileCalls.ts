import { assert, type Bytes } from '@l2beat/shared-pure'

export type PrecompileName =
  | 'ecrecover'
  | 'modexp'
  | 'bn254Add'
  | 'bn254Mul'
  | 'bn254Pairing'
  | 'kzgPointEvaluation'
  | 'bls12G1Add'
  | 'bls12G1Msm'
  | 'bls12G2Add'
  | 'bls12G2Msm'
  | 'bls12PairingCheck'
  | 'bls12MapFpToG1'
  | 'bls12MapFp2ToG2'
  | 'p256Verify'

export interface PrecompileCall {
  precompile: PrecompileName
  pc: number
}

export interface PrecompileCalls {
  calls: PrecompileCall[]
  complete: boolean
}

const PRECOMPILES = new Map<bigint, PrecompileName>([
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
])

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
  pushValues: Value[]
  isJumpdest: Uint8Array
}

export function findPrecompileCalls(
  bytecode: Bytes,
  statesMax = STATES_MAX,
): PrecompileCalls {
  const program = decode(bytecode.toBuffer())
  const calls = new Map<string, PrecompileCall>()
  const seen = new Set<string>()
  const pending: State[] = [{ pc: 0, stack: [] }]
  let complete = true

  while (pending.length > 0) {
    const state = pending.pop()
    assert(state !== undefined)
    if (state.stack.length > STACK_SIZE_MAX) {
      continue
    }
    if (isDeepRecursion(program, state.stack)) {
      complete = false
      continue
    }
    const key = stateKey(program, state)
    if (seen.has(key)) {
      continue
    }
    if (seen.size >= statesMax) {
      return { calls: sortCalls(calls), complete: false }
    }
    seen.add(key)

    const result = runBlock(program, state)
    for (const call of result.calls) {
      calls.set(`${call.pc}:${call.precompile}`, call)
    }
    pending.push(...result.next)
    if (result.unresolvedJump) {
      complete = false
    }
  }
  return { calls: sortCalls(calls), complete }
}

function decode(code: Uint8Array): Program {
  const pushValues: Value[] = new Array(code.length)
  const isJumpdest = new Uint8Array(code.length)
  for (let pc = 0; pc < code.length; pc++) {
    const op = code[pc]
    assert(op !== undefined)
    if (op === 0x5b) {
      isJumpdest[pc] = 1
    }
    if (op >= 0x60 && op <= 0x7f) {
      const size = op - 0x5f
      let value = 0n
      for (let i = 1; i <= size; i++) {
        value = (value << 8n) | BigInt(code[pc + i] ?? 0)
      }
      pushValues[pc] = value
      pc += size
    }
  }
  return { code, pushValues, isJumpdest }
}

function isJumpTarget(program: Program, value: Value): value is bigint {
  return (
    value !== undefined &&
    value < BigInt(program.code.length) &&
    program.isJumpdest[Number(value)] === 1
  )
}

function stateKey(program: Program, state: State): string {
  let key = `${state.pc}:`
  for (const value of state.stack) {
    if (isJumpTarget(program, value) || isPrecompile(value)) {
      key += value.toString(16)
    }
    key += ','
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

function sortCalls(calls: Map<string, PrecompileCall>): PrecompileCall[] {
  return [...calls.values()].sort(
    (a, b) => a.pc - b.pc || a.precompile.localeCompare(b.precompile),
  )
}

interface BlockResult {
  next: State[]
  calls: PrecompileCall[]
  unresolvedJump: boolean
}

function runBlock(program: Program, state: State): BlockResult {
  const { code, pushValues } = program
  const stack = [...state.stack]
  const next: State[] = []
  const calls: PrecompileCall[] = []
  let unresolvedJump = false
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
    if (op === 0x5f) {
      stack.push(0n)
    } else if (op >= 0x60 && op <= 0x7f) {
      stack.push(pushValues[pc])
      pc += op - 0x5f
    } else if (op >= 0x80 && op <= 0x8f) {
      const depth = op - 0x7f
      if (stack.length < depth) break
      stack.push(stack[stack.length - depth])
    } else if (op >= 0x90 && op <= 0x9f) {
      const depth = op - 0x8f
      if (stack.length < depth + 1) break
      const top = stack.length - 1
      const swapped = stack[top]
      stack[top] = stack[top - depth]
      stack[top - depth] = swapped
    } else if (CALL_INPUTS[op] !== 0) {
      const inputs = CALL_INPUTS[op]
      assert(inputs !== undefined)
      if (stack.length < inputs) break
      const precompile = precompileAt(stack[stack.length - 2])
      if (precompile !== undefined) {
        calls.push({ precompile, pc })
      }
      stack.length -= inputs
      stack.push(undefined)
    } else if (op === 0x56) {
      if (stack.length < 1) break
      jumpTo(stack.pop())
      break
    } else if (op === 0x57) {
      if (stack.length < 2) break
      const target = stack.pop()
      stack.pop()
      jumpTo(target)
    } else if (!applyOpcode(op, stack)) {
      break
    }
  }
  return { next, calls, unresolvedJump }
}

function precompileAt(target: Value): PrecompileName | undefined {
  if (target === undefined) {
    return undefined
  }
  return PRECOMPILES.get(target & ADDRESS_MASK)
}

function applyOpcode(op: number, stack: Value[]): boolean {
  const inputs = OPCODE_INPUTS[op]
  const outputs = OPCODE_OUTPUTS[op]
  assert(inputs !== undefined)
  assert(outputs !== undefined)
  if (inputs === HALTS || stack.length < inputs) {
    return false
  }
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
  if (op === 0x16) {
    return left & right
  }
  if (op === 0x03) {
    return (left - right) & WORD_MASK
  }
  if (op === 0x1b) {
    return left < 256n ? (right << left) & WORD_MASK : 0n
  }
  if (op === 0x0a && left === 2n) {
    return right < 256n ? 1n << right : 0n
  }
  return undefined
}

const HALTS = -1
const OPCODE_INPUTS = new Int8Array(256).fill(HALTS)
const OPCODE_OUTPUTS = new Int8Array(256)
const CALL_INPUTS = new Int8Array(256)

function defineOpcodes(opcodes: number[], inputs: number, outputs: number) {
  for (const op of opcodes) {
    OPCODE_INPUTS[op] = inputs
    OPCODE_OUTPUTS[op] = outputs
  }
}

defineOpcodes([0x5b], 0, 0)
defineOpcodes(
  [
    0x01, 0x02, 0x03, 0x04, 0x05, 0x06, 0x07, 0x0a, 0x0b, 0x10, 0x11, 0x12,
    0x13, 0x14, 0x16, 0x17, 0x18, 0x1a, 0x1b, 0x1c, 0x1d, 0x20,
  ],
  2,
  1,
)
defineOpcodes([0x08, 0x09], 3, 1)
defineOpcodes(
  [0x15, 0x19, 0x1e, 0x31, 0x35, 0x3b, 0x3f, 0x40, 0x49, 0x51, 0x54, 0x5c],
  1,
  1,
)
defineOpcodes(
  [
    0x30, 0x32, 0x33, 0x34, 0x36, 0x38, 0x3a, 0x3d, 0x41, 0x42, 0x43, 0x44,
    0x45, 0x46, 0x47, 0x48, 0x4a, 0x58, 0x59, 0x5a,
  ],
  0,
  1,
)
defineOpcodes([0x37, 0x39, 0x3e, 0x5e], 3, 0)
defineOpcodes([0x3c], 4, 0)
defineOpcodes([0x50], 1, 0)
defineOpcodes([0x52, 0x53, 0x55, 0x5d], 2, 0)
defineOpcodes([0xa0], 2, 0)
defineOpcodes([0xa1], 3, 0)
defineOpcodes([0xa2], 4, 0)
defineOpcodes([0xa3], 5, 0)
defineOpcodes([0xa4], 6, 0)
defineOpcodes([0xf0], 3, 1)
defineOpcodes([0xf5], 4, 1)
CALL_INPUTS[0xf1] = 7
CALL_INPUTS[0xf2] = 7
CALL_INPUTS[0xf4] = 6
CALL_INPUTS[0xfa] = 6
