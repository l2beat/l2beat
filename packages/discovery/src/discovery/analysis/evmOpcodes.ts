export interface Opcode {
  code: number
  inputs: number
  outputs: number
}

// Stack effects from https://www.evm.codes/. An opcode missing here ends the path.
export const OPCODES = {
  ADD: { code: 0x01, inputs: 2, outputs: 1 },
  MUL: { code: 0x02, inputs: 2, outputs: 1 },
  SUB: { code: 0x03, inputs: 2, outputs: 1 },
  DIV: { code: 0x04, inputs: 2, outputs: 1 },
  SDIV: { code: 0x05, inputs: 2, outputs: 1 },
  MOD: { code: 0x06, inputs: 2, outputs: 1 },
  SMOD: { code: 0x07, inputs: 2, outputs: 1 },
  ADDMOD: { code: 0x08, inputs: 3, outputs: 1 },
  MULMOD: { code: 0x09, inputs: 3, outputs: 1 },
  EXP: { code: 0x0a, inputs: 2, outputs: 1 },
  SIGNEXTEND: { code: 0x0b, inputs: 2, outputs: 1 },
  LT: { code: 0x10, inputs: 2, outputs: 1 },
  GT: { code: 0x11, inputs: 2, outputs: 1 },
  SLT: { code: 0x12, inputs: 2, outputs: 1 },
  SGT: { code: 0x13, inputs: 2, outputs: 1 },
  EQ: { code: 0x14, inputs: 2, outputs: 1 },
  ISZERO: { code: 0x15, inputs: 1, outputs: 1 },
  AND: { code: 0x16, inputs: 2, outputs: 1 },
  OR: { code: 0x17, inputs: 2, outputs: 1 },
  XOR: { code: 0x18, inputs: 2, outputs: 1 },
  NOT: { code: 0x19, inputs: 1, outputs: 1 },
  BYTE: { code: 0x1a, inputs: 2, outputs: 1 },
  SHL: { code: 0x1b, inputs: 2, outputs: 1 },
  SHR: { code: 0x1c, inputs: 2, outputs: 1 },
  SAR: { code: 0x1d, inputs: 2, outputs: 1 },
  CLZ: { code: 0x1e, inputs: 1, outputs: 1 },
  KECCAK256: { code: 0x20, inputs: 2, outputs: 1 },
  ADDRESS: { code: 0x30, inputs: 0, outputs: 1 },
  BALANCE: { code: 0x31, inputs: 1, outputs: 1 },
  ORIGIN: { code: 0x32, inputs: 0, outputs: 1 },
  CALLER: { code: 0x33, inputs: 0, outputs: 1 },
  CALLVALUE: { code: 0x34, inputs: 0, outputs: 1 },
  CALLDATALOAD: { code: 0x35, inputs: 1, outputs: 1 },
  CALLDATASIZE: { code: 0x36, inputs: 0, outputs: 1 },
  CALLDATACOPY: { code: 0x37, inputs: 3, outputs: 0 },
  CODESIZE: { code: 0x38, inputs: 0, outputs: 1 },
  CODECOPY: { code: 0x39, inputs: 3, outputs: 0 },
  GASPRICE: { code: 0x3a, inputs: 0, outputs: 1 },
  EXTCODESIZE: { code: 0x3b, inputs: 1, outputs: 1 },
  EXTCODECOPY: { code: 0x3c, inputs: 4, outputs: 0 },
  RETURNDATASIZE: { code: 0x3d, inputs: 0, outputs: 1 },
  RETURNDATACOPY: { code: 0x3e, inputs: 3, outputs: 0 },
  EXTCODEHASH: { code: 0x3f, inputs: 1, outputs: 1 },
  BLOCKHASH: { code: 0x40, inputs: 1, outputs: 1 },
  COINBASE: { code: 0x41, inputs: 0, outputs: 1 },
  TIMESTAMP: { code: 0x42, inputs: 0, outputs: 1 },
  NUMBER: { code: 0x43, inputs: 0, outputs: 1 },
  PREVRANDAO: { code: 0x44, inputs: 0, outputs: 1 },
  GASLIMIT: { code: 0x45, inputs: 0, outputs: 1 },
  CHAINID: { code: 0x46, inputs: 0, outputs: 1 },
  SELFBALANCE: { code: 0x47, inputs: 0, outputs: 1 },
  BASEFEE: { code: 0x48, inputs: 0, outputs: 1 },
  BLOBHASH: { code: 0x49, inputs: 1, outputs: 1 },
  BLOBBASEFEE: { code: 0x4a, inputs: 0, outputs: 1 },
  POP: { code: 0x50, inputs: 1, outputs: 0 },
  MLOAD: { code: 0x51, inputs: 1, outputs: 1 },
  MSTORE: { code: 0x52, inputs: 2, outputs: 0 },
  MSTORE8: { code: 0x53, inputs: 2, outputs: 0 },
  SLOAD: { code: 0x54, inputs: 1, outputs: 1 },
  SSTORE: { code: 0x55, inputs: 2, outputs: 0 },
  JUMP: { code: 0x56, inputs: 1, outputs: 0 },
  JUMPI: { code: 0x57, inputs: 2, outputs: 0 },
  PC: { code: 0x58, inputs: 0, outputs: 1 },
  MSIZE: { code: 0x59, inputs: 0, outputs: 1 },
  GAS: { code: 0x5a, inputs: 0, outputs: 1 },
  JUMPDEST: { code: 0x5b, inputs: 0, outputs: 0 },
  TLOAD: { code: 0x5c, inputs: 1, outputs: 1 },
  TSTORE: { code: 0x5d, inputs: 2, outputs: 0 },
  MCOPY: { code: 0x5e, inputs: 3, outputs: 0 },
  PUSH0: { code: 0x5f, inputs: 0, outputs: 1 },
  LOG0: { code: 0xa0, inputs: 2, outputs: 0 },
  LOG1: { code: 0xa1, inputs: 3, outputs: 0 },
  LOG2: { code: 0xa2, inputs: 4, outputs: 0 },
  LOG3: { code: 0xa3, inputs: 5, outputs: 0 },
  LOG4: { code: 0xa4, inputs: 6, outputs: 0 },
  CREATE: { code: 0xf0, inputs: 3, outputs: 1 },
  CALL: { code: 0xf1, inputs: 7, outputs: 1 },
  CALLCODE: { code: 0xf2, inputs: 7, outputs: 1 },
  DELEGATECALL: { code: 0xf4, inputs: 6, outputs: 1 },
  CREATE2: { code: 0xf5, inputs: 4, outputs: 1 },
  STATICCALL: { code: 0xfa, inputs: 6, outputs: 1 },
} as const satisfies Record<string, Opcode>

export const PUSH1 = 0x60
export const PUSH32 = 0x7f
export const DUP1 = 0x80
export const DUP16 = 0x8f
export const SWAP1 = 0x90
export const SWAP16 = 0x9f

const BY_CODE: (Opcode | undefined)[] = new Array(256)
for (const opcode of Object.values(OPCODES)) {
  BY_CODE[opcode.code] = opcode
}

export function opcodeAt(code: number): Opcode | undefined {
  return BY_CODE[code]
}
