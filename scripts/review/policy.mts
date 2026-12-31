import { type CodexReview, isCodexClean } from './codex.mts'

/**
 * Decides who still has to approve a pull request. The files it changes set
 * the tier, never its author:
 *
 * - high: a file with an owner in CODEOWNERS. One of its owners approves.
 * - low: only files from LOW_RISK. The author is enough once Codex is clean.
 * - medium: everything else. Any teammate approves.
 */
export interface PullRequest extends CodexReview {
  author: Account
  body: string
  files: string[]
  /** GitHub lists at most 3000 files, so the list can be cut short. */
  allFilesListed: boolean
  reviews: Review[]
}

export interface Account {
  login: string
  isTeammate: boolean
}

export interface Review extends Account {
  state: string
}

export interface Decision {
  tier: 'low' | 'medium' | 'high'
  waitingFor: string[]
}

export interface OwnerRule {
  glob: string
  owners: string[]
}

const LOW_RISK = [
  'docs/**',
  '**/README.md',
  '**/*.test.ts',
  '**/*.test.tsx',
  'packages/discoui/**',
  'packages/tools/**',
]

const ASSESSMENTS = 'packages/config/src/**'
const WILDCARDS: Record<string, string> = {
  '**/': '(?:.*/)?',
  '**': '.*',
  '*': '[^/]*',
}

export function decide(pr: PullRequest, rules: OwnerRule[]): Decision {
  const approvers = getApprovers(pr)
  const ownerGroups = getOwnerGroups(pr.files, rules)

  if (ownerGroups.length > 0 || !pr.allFilesListed) {
    const waitingFor = ownerGroups
      .filter((owners) => !owners.some((owner) => approvers.includes(owner)))
      .map((owners) => {
        const others = owners.filter((owner) => owner !== pr.author.login)
        return `approval from ${others.map((o) => `@${o}`).join(' or ')}`
      })
    if (ownerGroups.length === 0 && approvers.length === 0) {
      waitingFor.push('approval from a teammate')
    }
    const changesAssessment = pr.files.some(
      (file) => matches(file, ASSESSMENTS) && getOwners(file, rules).length > 0,
    )
    if (changesAssessment && !hasSection(pr.body, 'Evidence')) {
      waitingFor.push('"Evidence" in the description')
    }
    if (!hasSection(pr.body, 'How to revert')) {
      waitingFor.push('"How to revert" in the description')
    }
    return { tier: 'high', waitingFor }
  }

  const isLow = pr.files.every((file) =>
    LOW_RISK.some((glob) => matches(file, glob)),
  )
  const tier = isLow ? 'low' : 'medium'
  if (approvers.length > 0) {
    return { tier, waitingFor: [] }
  }
  if (!isLow || !pr.author.isTeammate) {
    return { tier, waitingFor: ['approval from a teammate'] }
  }
  return {
    tier,
    waitingFor: isCodexClean(pr)
      ? []
      : ['a clean Codex review of the last commit, or a teammate'],
  }
}

/** Supports the CODEOWNERS patterns we use: absolute files, folders, globs. */
export function parseCodeowners(text: string): OwnerRule[] {
  return text
    .split('\n')
    .map((line) => line.replace(/#.*/, '').trim())
    .filter((line) => line !== '')
    .map((line) => {
      const [pattern, ...owners] = line.split(/\s+/)
      if (!pattern?.startsWith('/')) {
        throw new Error('CODEOWNERS patterns must start with "/"', {
          cause: { line },
        })
      }
      const path = pattern.slice(1)
      return {
        glob: path.endsWith('/') ? `${path}**` : path,
        owners: owners.map((owner) => owner.replace('@', '')),
      }
    })
}

/** Unlike `matchesGlob` from node:path, wildcards match dotfiles, as on GitHub. */
function matches(file: string, glob: string): boolean {
  const pattern = glob
    .split(/(\*\*\/|\*\*|\*)/)
    .map(
      (part) => WILDCARDS[part] ?? part.replace(/[.+?^${}()|[\]\\]/g, '\\$&'),
    )
    .join('')
  return new RegExp(`^${pattern}$`).test(file)
}

function getOwners(file: string, rules: OwnerRule[]): string[] {
  return rules.findLast((rule) => matches(file, rule.glob))?.owners ?? []
}

function getOwnerGroups(files: string[], rules: OwnerRule[]): string[][] {
  const groups = files.map((file) => getOwners(file, rules))
  const unique = new Map(groups.map((owners) => [owners.join(), owners]))
  return [...unique.values()].filter((owners) => owners.length > 0)
}

function getApprovers(pr: PullRequest): string[] {
  const latest = new Map<string, Review>()
  for (const review of pr.reviews) {
    // A later comment does not take an approval back
    if (review.state !== 'COMMENTED' && review.state !== 'PENDING') {
      latest.set(review.login, review)
    }
  }
  return [...latest.values()]
    .filter((review) => review.state === 'APPROVED')
    .filter((review) => review.isTeammate && review.login !== pr.author.login)
    .map((review) => review.login)
}

function hasSection(body: string, title: string): boolean {
  const text = body.replace(/<!--[\s\S]*?-->/g, '')
  const sections = text.split(/^#{1,6}[ \t]+/m).slice(1)
  return sections.some((section) => {
    const [heading, ...content] = section.split('\n')
    return (
      heading?.trim().toLowerCase() === title.toLowerCase() &&
      content.join('').trim() !== ''
    )
  })
}
