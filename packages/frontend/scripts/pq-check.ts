/**
 * Read-only freshness check for /pqai, /pqai/frame-transactions, and
 * /pqai/leansphincs.
 *
 *   pnpm --filter @l2beat/frontend exec tsx scripts/pq-check.ts
 *
 * Reads every pinned commit and snapshot date directly from the repo, then
 * queries GitHub (public API, or GITHUB_TOKEN / `gh auth token` if available)
 * for upstream changes since `TRACKER_UPDATED_AT`.
 */
import { execSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import path from 'node:path'

const ROOT = path.join(__dirname, '..')
const PQAI_DIR = path.join(ROOT, 'src/pages/pqai')

const TRACKED_EIPS = [8081, 8141, 8504, 8298, 8151, 7851, 8483, 8288]
const DISCORD_CHANNELS = new Set([
  'pq-el',
  'pq-cl',
  'pq-general',
  'pq-networking',
  '8141-frames',
  '7805-focil',
  'allcoredevs',
])

function read(rel: string): string {
  return readFileSync(path.join(ROOT, rel), 'utf8')
}

function extract(text: string, re: RegExp, label: string): string {
  const m = text.match(re)
  if (!m?.[1]) throw new Error(`Could not extract ${label}`)
  return m[1]
}

function getGithubToken(): string | undefined {
  if (process.env.GITHUB_TOKEN) return process.env.GITHUB_TOKEN
  try {
    const t = execSync('gh auth token', {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim()
    return t || undefined
  } catch {
    return undefined
  }
}

const TOKEN = getGithubToken()

async function fetchWithRetry(
  url: string,
  init: RequestInit = {},
  attempts = 3,
): Promise<Response> {
  let lastError: unknown
  for (let i = 0; i < attempts; i++) {
    try {
      const res = await fetch(url, {
        ...init,
        signal: AbortSignal.timeout(20_000),
      })
      if (res.status >= 500 && i + 1 < attempts) {
        await new Promise((r) => setTimeout(r, 1_500 * (i + 1)))
        continue
      }
      return res
    } catch (err) {
      lastError = err
      if (i + 1 < attempts) {
        await new Promise((r) => setTimeout(r, 1_500 * (i + 1)))
      }
    }
  }
  throw lastError
}

async function gh<T>(endpoint: string): Promise<T> {
  const headers: Record<string, string> = {
    'User-Agent': 'ethbeat-pq-check',
    Accept: 'application/vnd.github+json',
  }
  if (TOKEN) headers.Authorization = `Bearer ${TOKEN}`
  const res = await fetchWithRetry(`https://api.github.com/${endpoint}`, {
    headers,
  })
  if (!res.ok) {
    throw new Error(`GitHub ${endpoint}: HTTP ${res.status}`)
  }
  return (await res.json()) as T
}

interface Commit {
  sha: string
  commit: { message: string; committer: { date: string } }
}

interface Pull {
  number: number
  state: string
  merged?: boolean
  updated_at: string
  title: string
}

function daysBetween(isoDate: string, today: string): number {
  const a = Date.parse(`${isoDate}T00:00:00Z`)
  const b = Date.parse(`${today}T00:00:00Z`)
  return Math.round((b - a) / 86_400_000)
}

async function checkPin(
  label: string,
  repo: string,
  pinnedSha: string,
  filePath?: string,
) {
  const pinnedCommit = await gh<Commit>(`repos/${repo}/commits/${pinnedSha}`)
  const since = pinnedCommit.commit.committer.date
  const qs = filePath
    ? `commits?path=${encodeURIComponent(filePath)}&since=${encodeURIComponent(since)}&per_page=10`
    : `commits?since=${encodeURIComponent(since)}&per_page=10`
  const commits = await gh<Commit[]>(`repos/${repo}/${qs}`)
  const newer = commits.filter(
    (c) =>
      !c.sha.startsWith(pinnedSha) &&
      !pinnedSha.startsWith(c.sha) &&
      c.commit.committer.date > since,
  )
  if (newer.length === 0) {
    console.log(
      `  OK    ${label} (${filePath ?? 'repo'} unchanged since ${pinnedSha.slice(0, 10)})`,
    )
    return
  }
  console.log(
    `  STALE ${label} (${filePath ?? 'repo'} changed since ${pinnedSha.slice(0, 10)}, ${newer.length} commit(s)):`,
  )
  for (const c of newer.slice(0, 5)) {
    console.log(
      `        ${c.sha.slice(0, 10)} ${c.commit.committer.date.slice(0, 10)} ${c.commit.message.split('\n')[0]}`,
    )
  }
}

async function main() {
  const today = new Date().toISOString().slice(0, 10)
  console.log(`PQ freshness check (${today}, auth=${TOKEN ? 'yes' : 'none'})\n`)

  // 1. Local snapshots and dates
  const trackerSrc = read('src/pages/pqai/content/tracker.ts')
  const updatedAt = extract(
    trackerSrc,
    /TRACKER_UPDATED_AT\s*=\s*'(\d{4}-\d{2}-\d{2})'/,
    'TRACKER_UPDATED_AT',
  )
  const sinceIso = `${updatedAt}T00:00:00Z`

  const census = JSON.parse(read('src/pages/pqai/census/census.json'))
  const exposure = JSON.parse(read('src/pages/pqai/census/exposure.json'))
  const costs = JSON.parse(read('src/pages/pqai/costs/costs.json'))

  const unassessed = census.topContracts.filter(
    (c: { key: { holders: string[] } }) => c.key.holders.length === 0,
  ).length
  const unknownUpgrade = census.topContracts.filter(
    (c: { upgradeability: { upgradeable?: boolean } }) =>
      c.upgradeability.upgradeable === undefined,
  ).length

  console.log('1. Local snapshots & dates')
  console.log(
    `  tracker.ts    updated ${updatedAt} (${daysBetween(updatedAt, today)}d ago)`,
  )
  console.log(
    `  census.json   generated ${census.generatedAt} (${census.daily.length}/${census.coverage.targetDays}d, complete=${census.coverage.complete}, unassessed=${unassessed}, unknownUpgrade=${unknownUpgrade})`,
  )
  const exposureAge = daysBetween(exposure.measuredAt, today)
  console.log(
    `  exposure.json measured ${exposure.measuredAt} (${exposureAge}d ago${exposureAge > 30 ? ', DUE FOR MONTHLY REFRESH' : ''})`,
  )
  console.log(
    `  costs.json    measured ${costs.measuredAt} (block ${costs.block})`,
  )

  const pastDue = [...trackerSrc.matchAll(/date:\s*'(\d{4}-\d{2}-\d{2})'/g)]
    .map((m) => m[1] as string)
    .filter((d) => d < today)
  if (pastDue.length > 0) {
    console.log(
      `  PAST DATES in tracker.ts DECISIONS_DUE: ${pastDue.join(', ')}`,
    )
  }

  // 2. Pinned commits across files
  console.log('\n2. Pinned commits')
  const eip8141Src = read('src/pages/pqai/content/eip8141.ts')
  const eip8141Sha = extract(
    eip8141Src,
    /SPEC_COMMIT\s*=\s*'([0-9a-f]{40})'/,
    'EIP-8141 SPEC_COMMIT',
  )
  const sphincsSources = read('src/pages/pqai/leansphincs/content/sources.ts')
  const sphincsLeanVmSha = extract(
    sphincsSources,
    /LEANVM_COMMIT\s*=\s*'([0-9a-f]{40})'/,
    'LEANVM_COMMIT',
  )
  const costsSrc = read('scripts/pq-costs/costs.ts')
  const costsEip8141Sha = extract(
    costsSrc,
    /EIP-8141 at ethereum\/EIPs ([0-9a-f]{40})/,
    'costs.ts EIP-8141 commit',
  )
  const costsLeanVmSha = extract(
    costsSrc,
    /leanEthereum\/leanVM at ([0-9a-f]{40})/,
    'costs.ts leanVM commit',
  )
  const sepoliaSha = extract(
    costsSrc,
    /metadata\/config\.yaml at ([0-9a-f]{40})/,
    'sepolia config commit',
  )

  await checkPin('EIP-8141', 'ethereum/EIPs', eip8141Sha, 'EIPS/eip-8141.md')
  console.log(
    costsEip8141Sha === eip8141Sha
      ? '  OK   costs.ts EIP-8141 pin matches eip8141.ts'
      : `  CHECK costs.ts EIP-8141 pin ${costsEip8141Sha.slice(0, 10)} differs from eip8141.ts ${eip8141Sha.slice(0, 10)}: update its constants and rerun it`,
  )
  await checkPin(
    'leanVM lean_sphincs crate',
    'leanEthereum/leanVM',
    sphincsLeanVmSha,
    'crates/lean_sphincs',
  )
  await checkPin(
    'leanVM formal/lean_sphincs',
    'leanEthereum/leanVM',
    sphincsLeanVmSha,
    'formal/lean_sphincs',
  )
  await checkPin(
    'leanVM formal/Statement/LeanSphincs.lean',
    'leanEthereum/leanVM',
    sphincsLeanVmSha,
    'formal/Statement/LeanSphincs.lean',
  )
  await checkPin(
    'leanVM doc/lean_sphincs',
    'leanEthereum/leanVM',
    sphincsLeanVmSha,
    'doc/lean_sphincs',
  )
  if (costsLeanVmSha !== sphincsLeanVmSha) {
    await checkPin(
      'costs.ts leanVM pin',
      'leanEthereum/leanVM',
      costsLeanVmSha,
      'crates/lean_sphincs/src/lib.rs',
    )
  }
  await checkPin(
    'sepolia config.yaml',
    'eth-clients/sepolia',
    sepoliaSha,
    'metadata/config.yaml',
  )

  const mainnetRes = await fetchWithRetry(
    'https://raw.githubusercontent.com/eth-clients/mainnet/main/metadata/config.yaml',
  )
  if (!mainnetRes.ok) {
    console.log(
      `  FAIL mainnet config.yaml Glamsterdam gas schedule: HTTP ${mainnetRes.status}`,
    )
  } else {
    const hasMainnetGasSchedule = /GLAMSTERDAM|GAS_LIMIT/i.test(
      await mainnetRes.text(),
    )
    console.log(
      `  ${hasMainnetGasSchedule ? 'CHECK' : 'OK  '} mainnet config.yaml Glamsterdam gas schedule: ${hasMainnetGasSchedule ? 'FOUND (check costs.ts)' : 'none yet'}`,
    )
  }

  // 3. Tracked EIPs and referenced PRs
  console.log(`\n3. Tracked EIPs & PRs (since ${updatedAt})`)
  for (const num of TRACKED_EIPS) {
    const commits = await gh<Commit[]>(
      `repos/ethereum/EIPs/commits?path=EIPS/eip-${num}.md&since=${sinceIso}&per_page=5`,
    )
    if (commits.length > 0) {
      console.log(`  EIP-${num}: ${commits.length} commit(s)`)
      for (const c of commits) {
        console.log(
          `    ${c.sha.slice(0, 10)} ${c.commit.committer.date.slice(0, 10)} ${c.commit.message.split('\n')[0]}`,
        )
      }
    }
  }

  const prNums = [
    ...new Set([...trackerSrc.matchAll(/\bpr\((\d+)/g)].map((m) => m[1])),
  ]
  for (const num of prNums) {
    const pr = await gh<Pull>(`repos/ethereum/EIPs/pulls/${num}`)
    if (pr.merged || pr.state === 'closed' || pr.updated_at >= sinceIso) {
      console.log(
        `  PR #${pr.number} [${pr.merged ? 'MERGED' : pr.state}] ${pr.updated_at.slice(0, 10)} ${pr.title}`,
      )
    }
  }

  const prGroups = [
    '8141 OR 8504 OR 8483 OR 8081',
    '8298 OR 8151 OR 7851 OR sphincs',
  ]
  const seenPrs = new Map<number, Pull>()
  for (const terms of prGroups) {
    const res = await gh<{ items: Pull[] }>(
      `search/issues?q=${encodeURIComponent(`repo:ethereum/EIPs is:pr is:open updated:>=${updatedAt} (${terms})`)}&per_page=15`,
    )
    for (const p of res.items) seenPrs.set(p.number, p)
  }
  const recentPrs = [...seenPrs.values()].sort((a, b) =>
    b.updated_at.localeCompare(a.updated_at),
  )
  if (recentPrs.length > 0) {
    console.log(`  Open EIP PRs updated since ${updatedAt}:`)
    for (const p of recentPrs) {
      console.log(`    #${p.number} ${p.updated_at.slice(0, 10)} ${p.title}`)
    }
  }

  // 4. Forkcast calls & ethereum/pm upcoming agendas
  console.log(`\n4. Forkcast & ethereum/pm (since ${updatedAt})`)
  const fcCommits = await gh<Commit[]>(
    `repos/ethereum/forkcast/commits?since=${sinceIso}&per_page=15`,
  )
  if (fcCommits.length === 0) {
    console.log('  forkcast: no commits since', updatedAt)
  } else {
    for (const c of fcCommits) {
      console.log(
        `  forkcast ${c.sha.slice(0, 10)} ${c.commit.committer.date.slice(0, 10)} ${c.commit.message.split('\n')[0]}`,
      )
    }
  }

  const pmIssues = await gh<{ items: Pull[] }>(
    `search/issues?q=${encodeURIComponent('repo:ethereum/pm is:issue is:open (ACDE OR ACDC OR ACDT OR PQ OR 8141 OR Hegota)')}&sort=updated&per_page=10`,
  )
  console.log('  Open ethereum/pm agendas:')
  for (const i of pmIssues.items.slice(0, 8)) {
    console.log(`    #${i.number} ${i.updated_at.slice(0, 10)} ${i.title}`)
  }

  // 5. Eth R&D Discord archive (master branch, including _threads/)
  console.log(`\n5. Eth R&D Discord archive (since ${updatedAt})`)
  // Compare from the last commit before the window, so the window's first
  // commit counts too, however many commits it holds.
  const [newestRnd] = await gh<Commit[]>(
    `repos/ethereum/eth-rnd-archive/commits?since=${sinceIso}&per_page=1`,
  )
  const [baseRnd] = await gh<Commit[]>(
    `repos/ethereum/eth-rnd-archive/commits?until=${sinceIso}&per_page=1`,
  )
  if (!newestRnd) {
    console.log('  no new commits')
  } else if (!baseRnd) {
    console.log('  FAIL no archive commit before the window to compare from')
  } else {
    const cmp = await gh<{
      total_commits: number
      files: { filename: string }[]
    }>(
      `repos/ethereum/eth-rnd-archive/compare/${baseRnd.sha}...${newestRnd.sha}`,
    )
    console.log(`  ${cmp.total_commits} commit(s)`)
    if (cmp.files.length >= 300) {
      console.log(
        '  CHECK GitHub lists only the first 300 changed files: read the archive directly',
      )
    }
    const files = cmp.files
      .map((f) => f.filename)
      .filter((f) => {
        if (!f.endsWith('.json')) return false
        const channel = f.split('/')[0] ?? ''
        return DISCORD_CHANNELS.has(channel)
      })
      .sort()
    if (files.length === 0) {
      console.log('  no tracked channels updated')
    } else {
      for (const f of files) console.log(`  ${f}`)
    }
  }

  console.log(
    '\n6. Manual checks (not automated): blog.ethereum.org advisories, NIST/NSA/ONCD notices, and cryptanalysis updates.',
  )
  console.log(`Pages dir: ${PQAI_DIR}`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
