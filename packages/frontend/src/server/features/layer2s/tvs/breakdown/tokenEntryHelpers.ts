import type {
  CalculationFormula,
  ChainConfig,
  Formula,
  ProjectContract,
  TvsTokenAddress,
} from '@l2beat/config'
import {
  assertUnreachable,
  ChainSpecificAddress,
  type UnixTime,
} from '@l2beat/shared-pure'
import { formatTimestamp } from '~/utils/dates'

export type AddressData = {
  address: string
  url?: string
  name?: string
}

// Every formula is serialized into the page, so it carries only what the
// expanded table row shows
export type DisplayFormula =
  | {
      type: 'balanceOfEscrow' | 'starknetBalanceOf'
      addressMeta: AddressData
      escrowAddressMeta: AddressData
    }
  | { type: 'ethLockboxShare'; escrowAddressMeta: AddressData }
  | { type: 'balanceOfEscrows'; addressMeta: AddressData; escrowCount: number }
  | { type: 'circulatingSupply'; addressMeta: AddressData }
  | { type: 'totalSupply' | 'starknetTotalSupply'; addressMeta: AddressData }
  | {
      type: 'calculation'
      operator: CalculationFormula['operator']
      arguments: DisplayFormula[]
    }
  | { type: 'value'; amount: DisplayFormula }
  | { type: 'const'; value: string; decimals: number }

export function toDisplayFormula(
  formula: Formula,
  chains: ChainConfig[],
  projectContracts: Record<string, ProjectContract[]> | undefined,
): DisplayFormula {
  const toMeta = (address: string, chain: string) =>
    processAddress({ address, chain }, chains, projectContracts)

  switch (formula.type) {
    case 'balanceOfEscrow':
    case 'starknetBalanceOf':
      return {
        type: formula.type,
        addressMeta: toMeta(formula.address, formula.chain),
        escrowAddressMeta: toMeta(formula.escrowAddress, formula.chain),
      }
    case 'ethLockboxShare':
      return {
        type: formula.type,
        escrowAddressMeta: toMeta(formula.escrowAddress, formula.chain),
      }
    case 'balanceOfEscrows':
      return {
        type: formula.type,
        addressMeta: toMeta(formula.address, formula.chain),
        escrowCount: formula.escrowAddresses.length,
      }
    case 'circulatingSupply':
    case 'totalSupply':
    case 'starknetTotalSupply':
      return {
        type: formula.type,
        addressMeta: toMeta(formula.address, formula.chain),
      }
    case 'calculation':
      return {
        type: formula.type,
        operator: formula.operator,
        arguments: formula.arguments.map((arg) =>
          toDisplayFormula(arg, chains, projectContracts),
        ),
      }
    case 'value':
      return {
        type: formula.type,
        amount: toDisplayFormula(formula.amount, chains, projectContracts),
      }
    case 'const':
      return {
        type: formula.type,
        value: formula.value,
        decimals: formula.decimals,
      }
    default:
      assertUnreachable(formula)
  }
}

export function processAddresses(
  addresses: TvsTokenAddress[],
  chains: ChainConfig[],
  projectContracts: Record<string, ProjectContract[]> | undefined,
): AddressData | 'multiple' | undefined {
  if (addresses.length > 1) {
    return 'multiple'
  }
  if (addresses.length === 1 && addresses[0]) {
    const address = addresses[0]
    return processAddress(address, chains, projectContracts)
  }
  return undefined
}

function processAddress(
  address: TvsTokenAddress,
  chains: ChainConfig[],
  projectContracts: Record<string, ProjectContract[]> | undefined,
): AddressData {
  const contractName = projectContracts?.[address.chain]?.find(
    (c) =>
      ChainSpecificAddress.address(c.address).toLowerCase() ===
      address.address.toLowerCase(),
  )?.name
  const explorer = chains.find((c) => c.name === address.chain)?.explorerUrl

  return {
    address: address.address,
    url: explorer ? `${explorer}/address/${address.address}` : undefined,
    name: contractName,
  }
}

export function getSyncStatus(
  valueTimestamp: UnixTime,
  targetTimestamp: UnixTime,
) {
  if (valueTimestamp < targetTimestamp) {
    return `No token data since ${formatTimestamp(valueTimestamp, {
      mode: 'datetime',
    })}.`
  }
}
