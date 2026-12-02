import {
  type AbiFunction,
  type AbiParameter,
  decodeFunctionData,
  encodeFunctionData,
  type Hex,
  parseAbiItem,
} from 'viem'

/**
 * How a smart account method passes the calls it makes, for the shapes a
 * counting rule can be drafted for without reading the account's code
 */
export type CallShape = 'single call' | 'list of calls' | 'lists of targets'

export interface UnreadCallAnalysis {
  /**
   * A signature from public databases that decodes the example and encodes
   * it back to the same bytes
   */
  signature?: string
  shape?: CallShape
  /**
   * Signatures public databases list for the selector that do not reproduce
   * the example, as when an account reads its calldata its own way
   */
  unverifiedSignatures?: string[]
  /** The calls the account makes in the example */
  calls: { to: string; selector: string }[]
  /**
   * A draft counting rule for ERC4337_methods. It only reads the calls the way
   * the signature suggests, so check it against the account's code first
   */
  rule?: string
  /** An entry to add to EXAMPLES in the ERC4337_methods test */
  testEntry?: string
}

interface Shape {
  name: CallShape
  /** The parameter holding the calls, when they are tuples */
  input?: number
  /** The target address: a parameter, or a field of the `input` tuple */
  to: number
  /** The calldata: a parameter, or a field of the `input` tuple */
  data: number
}

export function analyzeUnreadCall(
  candidates: string[],
  calldata: Hex,
  example: { chain: string; txHash: string },
): UnreadCallAnalysis {
  const decoded = findExactSignature(candidates, calldata)
  if (!decoded) {
    return candidates.length > 0
      ? {
          unverifiedSignatures: candidates.map((c) =>
            c.replace(/^function /, ''),
          ),
          calls: [],
        }
      : { calls: [] }
  }
  const { fn, args } = decoded
  const signature = `${fn.name}(${fn.inputs.map(formatType).join(',')})`
  const shape = isCallMethod(fn.name) ? findShape(fn) : undefined
  if (!shape) {
    return { signature, calls: [] }
  }

  const calls = getCalls(shape, args)
  if (!calls) {
    return { signature, calls: [] }
  }
  return {
    signature,
    shape: shape.name,
    calls,
    rule: writeRule(fn, shape),
    testEntry: writeTestEntry(calldata, calls.length, example),
  }
}

function findExactSignature(
  candidates: string[],
  calldata: Hex,
): { fn: AbiFunction; args: readonly unknown[] } | undefined {
  for (const candidate of candidates) {
    try {
      const item = parseAbiItem(
        candidate.startsWith('function ') ? candidate : `function ${candidate}`,
      )
      if (item.type !== 'function') continue
      const { args = [] } = decodeFunctionData({ abi: [item], data: calldata })
      const encoded = encodeFunctionData({ abi: [item], args })
      if (encoded.toLowerCase() === calldata.toLowerCase()) {
        return { fn: item, args }
      }
    } catch {
      // A signature that does not parse or decode is not this method's
    }
  }
}

/**
 * A method named for making calls. Others with an address and bytes, as
 * addOwner(address,bytes) or an initializer, pass a signature or settings
 * rather than a call, and counting them as calls would inflate UOPS
 */
const CALL_METHOD_NAME = /^(execute|exec|batch|multicall|call|perform)/i

function isCallMethod(name: string): boolean {
  return CALL_METHOD_NAME.test(name)
}

function findShape(fn: AbiFunction): Shape | undefined {
  const shapes: Shape[] = []
  const inputs = fn.inputs

  const addresses = indexesOf(inputs, 'address')
  const datas = indexesOf(inputs, 'bytes')
  if (addresses.length === 1 && datas.length === 1) {
    shapes.push({ name: 'single call', to: addresses[0], data: datas[0] })
  }
  const targetLists = indexesOf(inputs, 'address[]')
  const dataLists = indexesOf(inputs, 'bytes[]')
  if (targetLists.length === 1 && dataLists.length === 1) {
    shapes.push({
      name: 'lists of targets',
      to: targetLists[0],
      data: dataLists[0],
    })
  }
  inputs.forEach((input, index) => {
    const fields = getCallFields(input)
    if (fields && input.type === 'tuple') {
      shapes.push({ name: 'single call', input: index, ...fields })
    }
    if (fields && input.type === 'tuple[]') {
      shapes.push({ name: 'list of calls', input: index, ...fields })
    }
  })

  // Several ways to read the calls means only the account's code can tell
  return shapes.length === 1 ? shapes[0] : undefined
}

function getCallFields(
  input: AbiParameter,
): { to: number; data: number } | undefined {
  if (!('components' in input)) return undefined
  const to = indexesOf(input.components, 'address')
  const data = indexesOf(input.components, 'bytes')
  return to.length === 1 && data.length === 1
    ? { to: to[0], data: data[0] }
    : undefined
}

function indexesOf(params: readonly AbiParameter[], type: string): number[] {
  return params.flatMap((param, index) => (param.type === type ? [index] : []))
}

/** Undefined when targets and calldata do not pair up */
function getCalls(
  shape: Shape,
  args: readonly unknown[],
): { to: string; selector: string }[] | undefined {
  const call = (to: unknown, data: unknown) => ({
    to: String(to),
    selector: String(data).slice(0, 10),
  })
  if (shape.input === undefined && shape.name === 'single call') {
    return [call(args[shape.to], args[shape.data])]
  }
  if (shape.input === undefined) {
    const targets = args[shape.to] as unknown[]
    const datas = args[shape.data] as unknown[]
    if (targets.length !== datas.length) return undefined
    return datas.map((data, index) => call(targets[index], data))
  }
  const field = (tuple: unknown, index: number) =>
    Array.isArray(tuple) ? tuple[index] : Object.values(tuple as object)[index]
  const tuples =
    shape.name === 'single call'
      ? [args[shape.input]]
      : (args[shape.input] as unknown[])
  return tuples.map((tuple) =>
    call(field(tuple, shape.to), field(tuple, shape.data)),
  )
}

/** Written like the rules in packages/shared/src/uops/protocols/erc-4337 */
function writeRule(fn: AbiFunction, shape: Shape): string {
  const names = new Map<number, string>()
  const componentNames = new Map<number, string>()
  let pattern: string
  let body: string

  if (shape.input === undefined && shape.name === 'single call') {
    names.set(shape.to, 'to').set(shape.data, 'data')
    pattern = destructure(names)
    body = "[{ type: 'recursive', calldata: data, to }]"
  } else if (shape.input === undefined) {
    names.set(shape.to, 'targets').set(shape.data, 'datas')
    pattern = destructure(names)
    // A call with no target would count, so the rule fails instead, which
    // counts the user operation as one and reports it
    body = [
      '{',
      '  if (targets.length !== datas.length) {',
      "    throw new Error('Targets and calldata do not pair up')",
      '  }',
      '  return datas.map((data: string, index: number) => ({',
      "    type: 'recursive',",
      '    calldata: data,',
      '    to: targets[index],',
      '  }))',
      '}',
    ].join('\n    ')
  } else {
    componentNames.set(shape.to, 'to').set(shape.data, 'data')
    if (shape.name === 'single call') {
      names.set(shape.input, 'call')
      pattern = destructure(names)
      body = "[{ type: 'recursive', calldata: call.data, to: call.to }]"
    } else {
      names.set(shape.input, 'calls')
      pattern = destructure(names)
      body = [
        'calls.map((call: Call) => ({',
        "  type: 'recursive',",
        '  calldata: call.data,',
        '  to: call.to,',
        '}))',
      ].join('\n    ')
    }
  }

  const params = fn.inputs
    .map((input, index) =>
      formatParam(
        input,
        names.get(index) ?? defaultName(fn.inputs, index, 'arg'),
        index === shape.input ? componentNames : undefined,
      ),
    )
    .join(', ')

  return [
    'defineMethod(',
    `  'function ${fn.name}(${params})',`,
    ...(body.startsWith('{')
      ? [`  ([${pattern}]) => ${body.replaceAll('\n    ', '\n  ')},`]
      : [`  ([${pattern}]) =>`, `    ${body},`]),
    "  'SmartAccount',",
    '),',
  ].join('\n')
}

function destructure(names: Map<number, string>): string {
  const last = Math.max(...names.keys())
  return Array.from({ length: last + 1 }, (_, i) => names.get(i) ?? '').join(
    ', ',
  )
}

/** In the human-readable ABI ethers reads, with names for every field */
function formatParam(
  param: AbiParameter,
  name: string,
  componentNames?: Map<number, string>,
): string {
  if (!('components' in param)) {
    return `${param.type} ${name}`
  }
  const components = param.components
    .map((component, index) =>
      formatParam(
        component,
        componentNames?.get(index) ??
          defaultName(param.components, index, 'field'),
      ),
    )
    .join(', ')
  return `tuple(${components})${param.type.slice('tuple'.length)} ${name}`
}

/** `value` for the one amount next to a call, a numbered name otherwise */
function defaultName(
  params: readonly AbiParameter[],
  index: number,
  prefix: string,
): string {
  const isOnlyAmount =
    params[index]?.type === 'uint256' &&
    indexesOf(params, 'uint256').length === 1
  return isOnlyAmount ? 'value' : `${prefix}${index}`
}

/** The canonical type, as in the selector's signature */
function formatType(param: AbiParameter): string {
  if (!('components' in param)) {
    return param.type
  }
  const components = param.components.map(formatType).join(',')
  return `(${components})${param.type.slice('tuple'.length)}`
}

function writeTestEntry(
  calldata: Hex,
  count: number,
  example: { chain: string; txHash: string },
): string {
  return [
    '{',
    `  // ${example.chain} ${example.txHash}`,
    `  calldata: '${calldata}',`,
    `  count: ${count},`,
    '},',
  ].join('\n')
}
