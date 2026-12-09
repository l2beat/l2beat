export type Operation = StaticOperation | RecursiveOperation | TransferOperation

export interface StaticOperation {
  type: 'static'
  name?: string
  count: number
}

export interface TransferOperation {
  type: 'transfer'
  name: string
  to: string
  count: number
}

export interface RecursiveOperation {
  type: 'recursive'
  calldata: string
  to?: string
}

export interface Method {
  name?: string
  contractName?: string
  selector: string
  signature?: string
  /**
   * Throws on calldata it cannot read, so the counter tries the next rule for
   * the selector and reports the user operation when none reads it. A decoder
   * that can read part of the calldata, as `defaultAbiCoder.decode` ignores
   * bytes left over, has to check that it encodes back to the same bytes.
   */
  count(calldata: string): Operation[]
}

export type StarknetTransaction = {
  hash: string
  data: string[]
  type: string
  from: string
  to?: string
}
