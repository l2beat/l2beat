/**
 * Splits a discovery-generated description back into its parts. Discovery
 * appends permissions to the researcher's prose in a fixed Markdown format
 * (https://docs.ethbeat.org/l2b_specs/permissions.html, written by
 * `PermissionsFromDiscovery` in packages/config):
 *
 *   Member of GnosisSafe, OtherSafe.
 *   * Can upgrade **with no delay**
 *     * Outbox [via: UpgradeExecutor → ArbitrumProxyAdmin]
 *   * Can interact with RollupProxy
 *     * pause the system **7d** [via: UpgradeExecutor]
 *   * Roles:
 *     * **admin**: ProxyAdmin; ultimately Security Council, CoreGovernor
 *
 * Prototype only (ETH-15290): a shipped version should get these as fields
 * from config instead of parsing its Markdown.
 */
export interface ParsedDescription {
  /** Researcher prose, Markdown, with the generated parts taken out. */
  prose: string
  /** "A Multisig with 9/12 threshold." moved into a badge. */
  threshold?: string
  memberOf: string[]
  upgrades: UpgradeGroup[]
  interacts: InteractGroup[]
  roles: RoleEntry[]
}

export interface UpgradeGroup {
  delay: string
  targets: { name: string; via?: string }[]
}

export interface InteractGroup {
  target: string
  actions: { text: string; delay?: string; via?: string }[]
}

export interface RoleEntry {
  role: string
  holders: string[]
  ultimately: string[]
}

const UPGRADE_HEADER = /^\* Can upgrade \*\*(.+)\*\*\s*$/
const INTERACT_HEADER = /^\* Can interact with (.+?)\s*$/
const ROLES_HEADER = /^\* Roles:\s*$/
const SUB_ITEM = /^ {2}\* (.*)$/
const MEMBER_OF = /^Member of (.+)\.\s*$/
const THRESHOLD = /^A Multisig with (\d+\/\d+) threshold\.\s*/

type Mode = 'prose' | 'upgrade' | 'interact' | 'roles'

export function parseDiscoveryDescription(
  description: string | undefined,
): ParsedDescription {
  const result: ParsedDescription = {
    prose: '',
    memberOf: [],
    upgrades: [],
    interacts: [],
    roles: [],
  }
  if (!description) return result

  const prose: string[] = []
  let mode: Mode = 'prose'

  for (const line of description.split('\n')) {
    const upgrade = line.match(UPGRADE_HEADER)
    if (upgrade?.[1]) {
      mode = 'upgrade'
      result.upgrades.push({ delay: upgrade[1], targets: [] })
      continue
    }
    const interact = line.match(INTERACT_HEADER)
    if (interact?.[1]) {
      mode = 'interact'
      result.interacts.push({ target: interact[1], actions: [] })
      continue
    }
    if (ROLES_HEADER.test(line)) {
      mode = 'roles'
      continue
    }
    const sub = line.match(SUB_ITEM)
    if (sub && mode !== 'prose') {
      const text = (sub[1] ?? '').trim()
      if (mode === 'upgrade') {
        const { rest, via } = splitVia(text)
        result.upgrades.at(-1)?.targets.push({ name: rest, via })
      } else if (mode === 'interact') {
        const { rest, via } = splitVia(text)
        const { rest: actionText, delay } = splitDelay(rest)
        result.interacts.at(-1)?.actions.push({ text: actionText, delay, via })
      } else {
        const role = parseRole(text)
        if (role) result.roles.push(role)
      }
      continue
    }
    const member = line.match(MEMBER_OF)
    if (member?.[1] && mode === 'prose') {
      result.memberOf.push(...member[1].split(', '))
      continue
    }
    mode = 'prose'
    prose.push(line)
  }

  let proseText = prose.join('\n').trim()
  const threshold = proseText.match(THRESHOLD)
  if (threshold?.[1]) {
    result.threshold = threshold[1]
    proseText = proseText.slice(threshold[0].length).trim()
  }
  result.prose = proseText
  return result
}

function splitVia(text: string): { rest: string; via?: string } {
  const match = text.match(/^(.*?)\s*\[via: (.*)\]\s*$/)
  if (!match) return { rest: text.trim() }
  return { rest: (match[1] ?? '').trim(), via: match[2]?.trim() }
}

function splitDelay(text: string): { rest: string; delay?: string } {
  const match = text.match(/^(.*?)\s*\*\*(.+?)\*\*\s*$/)
  if (!match) return { rest: text.trim() }
  return { rest: (match[1] ?? '').trim(), delay: match[2]?.trim() }
}

function parseRole(text: string): RoleEntry | undefined {
  const match = text.match(/^\*\*(.+?)\*\*:\s*(.*)$/)
  if (!match) return undefined
  const [direct = '', ultimate = ''] = (match[2] ?? '').split('; ultimately ')
  return {
    role: match[1] ?? '',
    holders: splitNames(direct),
    ultimately: splitNames(ultimate),
  }
}

function splitNames(text: string): string[] {
  return text
    .split(', ')
    .map((s) => s.trim())
    .filter((s) => s !== '')
}

/** "with no delay" → "no delay"; "with 7d delay" → "7d" */
export function shortDelay(delay: string): string {
  return delay
    .replace(/^with /, '')
    .replace(/ delay$/, '')
    .replace(/^no$/, 'no delay')
}

const UNIT_SECONDS: Record<string, number> = { d: 86400, h: 3600, m: 60, s: 1 }

/** "17d 8h", "with 17d 8h delay" → seconds; "no" → 0. */
export function delaySeconds(delay: string): number {
  let total = 0
  for (const [, n, unit] of shortDelay(delay).matchAll(/(\d+)\s*([dhms])/g)) {
    total += Number(n) * (UNIT_SECONDS[unit ?? ''] ?? 0)
  }
  return total
}
