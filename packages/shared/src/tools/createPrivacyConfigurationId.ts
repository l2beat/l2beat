import { createHash } from 'crypto'

export interface PrivacyAnonymitySetConfigurationIdentity {
  projectId: string
  bucketId: string
  chain: string
  address: string
  event: string
  extractor: string
  params: Record<string, unknown>
}

export function createPrivacyAnonymitySetConfigurationId(
  config: PrivacyAnonymitySetConfigurationIdentity,
): string {
  return createPrivacyConfigurationId([
    'privacy-anonymity-set',
    config.projectId,
    config.bucketId,
    config.chain,
    config.address,
    config.event,
    config.extractor,
    stringifyPrivacyConfigurationParams(config.params),
  ])
}

export interface PrivacyApprovedListConfigurationIdentity {
  projectId: string
  chain: string
  /** The registry the lists are posted to. */
  address: string
  extractor: string
}

/** Shared by the backend, which indexes under it, and the frontend, which reads how far that got. */
export function createPrivacyApprovedListConfigurationId(
  config: PrivacyApprovedListConfigurationIdentity,
): string {
  return createPrivacyConfigurationId([
    'privacy-approved-list',
    config.projectId,
    config.chain,
    config.address,
    config.extractor,
  ])
}

export function createPrivacyConfigurationId(input: string[]): string {
  return createHash('sha1').update(input.join('')).digest('hex').slice(0, 12)
}

export function stringifyPrivacyConfigurationParams(
  params: Record<string, unknown>,
): string {
  return Object.keys(params)
    .sort()
    .map((key) => `${key}=${stringifyParam(params[key])}`)
    .join(',')
}

/** Objects need their own branch: `String` turns each into `[object Object]`. */
function stringifyParam(value: unknown): string {
  if (Array.isArray(value)) return value.map(stringifyParam).join(',')
  if (typeof value === 'object' && value !== null) {
    return `{${stringifyPrivacyConfigurationParams(
      value as Record<string, unknown>,
    )}}`
  }
  return String(value)
}
