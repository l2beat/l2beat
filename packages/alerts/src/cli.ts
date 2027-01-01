import { existsSync, mkdirSync, rmSync, writeFileSync } from 'fs'
import { dirname, join } from 'path'
import { parseArgs } from 'util'
import { getRuleChange } from './changedRules'
import { KibanaClient } from './KibanaClient'
import { isSameRule, planChanges, type Step } from './plan'
import {
  getRunFailure,
  type KibanaRule,
  type RuleFile,
  toRuleFile,
} from './RuleFile'
import {
  DATA_VIEWS_PATH,
  defaultRulePath,
  PACKAGE_DIR,
  readKibanaOnly,
  readRules,
} from './ruleFiles'

const USAGE = `Usage:
  pnpm pull                    rewrite rules/ to what Kibana has
  pnpm apply [--base <commit>] show what would change in Kibana to bring it
                               in line with the rule files, and fail if
                               anything would, or if a rule's last run failed.
                               <commit> is the one whose rules Kibana was last
                               given; without it every rule counts as new
  pnpm apply ... --write       make those changes
  pnpm rekey                   make every rule that has a file run with the
                               key of this call, after the key was replaced`

main().catch((error) => {
  console.error(error)
  process.exit(1)
})

async function main() {
  const { positionals, values } = parseArgs({
    allowPositionals: true,
    options: { base: { type: 'string' }, write: { type: 'boolean' } },
  })
  const [command] = positionals

  if (command === 'pull') {
    await pull(KibanaClient.fromEnv(process.env))
  } else if (command === 'apply') {
    const ok = await apply(
      KibanaClient.fromEnv(process.env),
      values.base,
      values.write === true,
    )
    process.exitCode = ok ? 0 : 1
  } else if (command === 'rekey') {
    const ok = await rekey(KibanaClient.fromEnv(process.env))
    process.exitCode = ok ? 0 : 1
  } else {
    console.error(USAGE)
    process.exitCode = 1
  }
}

/**
 * Brings Kibana in line with the rule files, given the commit whose rules it
 * was last given. Returns false when something is left for a person to sort
 * out. Without `write` that is anything in which Kibana differs from the
 * files, and any rule that Kibana could not run.
 */
async function apply(
  kibana: KibanaClient,
  base: string | undefined,
  write: boolean,
) {
  const { before, after } = getRuleChange(base)
  const ids = new Set([...before, ...after].map((x) => x.id))
  const kibanaOnly = new Set(readKibanaOnly().map((x) => x.id))
  const live = await kibana.listRules()
  const plan = planChanges({
    before,
    after,
    // A rule listed as Kibana-only may use what a rule file cannot hold.
    live: toRuleFiles(
      live.filter((x) => !kibanaOnly.has(x.id)),
      ids,
    ),
    kibanaOnly,
  })
  // Made in Kibana and never pulled, or left by a run that failed after it
  // created the rule and before its file was removed again.
  const strays = live.filter((x) => !ids.has(x.id) && !kibanaOnly.has(x.id))

  console.log(
    `${after.length} rules, compared with ${base ?? 'no earlier commit'}: ${plan.steps.length} to ${write ? 'apply' : 'apply (dry run, pass --write to do it)'}, ${plan.conflicts.length} left alone, ${strays.length} in Kibana without a file.`,
  )
  for (const { rule, reason } of plan.conflicts) {
    console.error(`  left alone: ${rule.name} (${rule.id}). ${reason}`)
  }
  for (const { id, name } of strays) {
    console.error(
      `  not in the repo: ${name} (${id}). Run \`pnpm pull\` to add its file, delete it in Kibana, or list it in kibana-only.json.`,
    )
  }

  // Only a comparison reports these. A run that writes may be the fix for
  // the rule that failed, and `live` was read before it.
  const cannotRun = write
    ? []
    : live.flatMap((x) => {
        const reason = ids.has(x.id) ? getRunFailure(x) : undefined
        return reason === undefined ? [] : [{ rule: x, reason }]
      })
  for (const { rule, reason } of cannotRun) {
    console.error(
      `  cannot run: ${rule.name} (${rule.id}). Its last run in Kibana failed: ${reason}`,
    )
  }

  // A rule whose update failed must not go on to be switched on.
  const failed = new Set<string>()
  for (const step of plan.steps) {
    const { type, rule } = step
    if (failed.has(rule.id)) {
      console.error(`  skipped ${type}: ${rule.name} (${rule.id})`)
      continue
    }
    console.log(`  ${type}: ${rule.name} (${rule.id})`)
    if (!write) {
      continue
    }
    try {
      await execute(kibana, step)
    } catch (error) {
      failed.add(rule.id)
      console.error('  failed:', error)
    }
  }

  let ok =
    plan.conflicts.length === 0 &&
    strays.length === 0 &&
    failed.size === 0 &&
    cannotRun.length === 0 &&
    (write || plan.steps.length === 0)
  if (write && plan.steps.length > 0) {
    ok = (await verify(kibana, plan.steps)) && ok
  }
  return ok
}

async function execute(kibana: KibanaClient, { type, rule }: Step) {
  if (type === 'create') {
    await kibana.createRule(rule)
  } else if (type === 'update') {
    await kibana.updateRule(rule)
  } else if (type === 'setEnabled') {
    await kibana.setEnabled(rule.id, rule.enabled)
  } else {
    await kibana.deleteRule(rule.id)
  }
}

/**
 * Reads the rules back, and says which ones Kibana does not have as their
 * files say.
 */
async function verify(kibana: KibanaClient, steps: Step[]) {
  // keyed by rule, so an update and its setEnabled are checked once
  const lastSteps = new Map(steps.map((x) => [x.rule.id, x]))
  const live = new Map(
    toRuleFiles(await kibana.listRules(), new Set(lastSteps.keys())).map(
      (x) => [x.id, x],
    ),
  )
  let ok = true
  for (const { type, rule } of lastSteps.values()) {
    const problem = getProblem(
      type === 'delete' ? undefined : rule,
      live.get(rule.id),
    )
    if (problem !== undefined) {
      ok = false
      console.error(`  ${rule.name} (${rule.id}): ${problem}`)
    }
  }
  return ok
}

function getProblem(
  expected: RuleFile | undefined,
  live: RuleFile | undefined,
) {
  if (expected === undefined) {
    return live && 'Kibana still has it.'
  }
  if (live === undefined) {
    return 'Kibana does not have it.'
  }
  if (!isSameRule(live, expected)) {
    return 'Kibana has it, but not exactly as the file says: it fills in settings that a file leaves out. Run `pnpm pull` and commit the result.'
  }
}

function toRuleFiles(rules: KibanaRule[], ids: Set<string>): RuleFile[] {
  return rules.filter((x) => ids.has(x.id)).map(toRuleFile)
}

/**
 * Kibana runs a rule with the key that last wrote it, and the rule stops
 * running when that key expires or is deleted. So after the key is replaced,
 * every rule has to move to the new one before the old one goes.
 */
async function rekey(kibana: KibanaClient) {
  const ids = new Set(readRules().map((x) => x.rule.id))
  const rules = (await kibana.listRules()).filter((x) => ids.has(x.id))

  let failed = 0
  for (const { id, name } of rules) {
    try {
      await kibana.updateApiKey(id)
    } catch (error) {
      failed++
      console.error(`  failed: ${name} (${id})`, error)
    }
  }
  console.log(
    `${rules.length - failed} of ${rules.length} rules now run with this key.`,
  )
  return failed === 0
}

/** Rewrites `rules/` and `data-views.json` to what Kibana has now. */
async function pull(kibana: KibanaClient) {
  const kibanaOnly = new Set(readKibanaOnly().map((x) => x.id))
  const stored = readRules()
  const pathById = new Map(stored.map((x) => [x.rule.id, x.path]))
  const takenPaths = new Set(stored.map((x) => x.path))

  const live = (await kibana.listRules()).filter((x) => !kibanaOnly.has(x.id))
  const allDataViews = await kibana.listDataViews()
  const dataViews: Record<string, string> = {}

  let added = 0
  for (const kibanaRule of live) {
    const rule = toRuleFile(kibanaRule)

    let path = pathById.get(rule.id)
    if (path === undefined) {
      path = defaultRulePath(rule.name)
      if (takenPaths.has(path)) {
        path = path.replace(/\.json$/, `-${rule.id}.json`)
      }
      if (takenPaths.has(path)) {
        throw new Error('Another rule has the path of a new rule', {
          cause: { rule: rule.name, path },
        })
      }
      takenPaths.add(path)
      added++
    }
    writeJson(join(PACKAGE_DIR, path), rule)

    const dataViewId = (
      rule.params.searchConfiguration as { index?: unknown } | undefined
    )?.index
    if (typeof dataViewId === 'string') {
      const pattern = allDataViews[dataViewId]
      if (pattern === undefined) {
        throw new Error('Rule reads a data view that Kibana does not list', {
          cause: { rule: rule.name, dataViewId },
        })
      }
      dataViews[dataViewId] = pattern
    }
  }

  const liveIds = new Set(live.map((x) => x.id))
  const removed = stored.filter((x) => !liveIds.has(x.rule.id))
  for (const { path } of removed) {
    rmSync(join(PACKAGE_DIR, path))
  }

  writeJson(
    DATA_VIEWS_PATH,
    Object.fromEntries(
      Object.entries(dataViews).sort(([, a], [, b]) => a.localeCompare(b)),
    ),
  )

  console.log(
    `Wrote ${live.length} rules (${added} new), removed ${removed.length} that Kibana no longer has, left out ${kibanaOnly.size} listed in kibana-only.json.`,
  )
  for (const { path } of removed) {
    console.log(`  removed ${path}`)
  }
}

function writeJson(path: string, value: unknown) {
  if (!existsSync(dirname(path))) {
    mkdirSync(dirname(path), { recursive: true })
  }
  writeFileSync(path, `${JSON.stringify(value, null, 2)}\n`)
}
