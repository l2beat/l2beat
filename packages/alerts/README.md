# Alert rules

The Kibana alert rules that watch our services, one file per rule in `rules/`. Kibana runs them on our logs. When one fires, the alerts bot in Discord picks it up and a person is asked only if something has to be done.

The files are here so that anyone can see what is watched without access to Kibana, and so that a feature and its alert arrive in the same pull request.

## Does my change need a rule?

Most backend work is watched already, because the shared classes write the logs that the general rules read:

- Every `Indexer` logs `Heartbeat`, `Metrics`, `Tick failed` and `Update failed`. The rules in `rules/backend/` and `rules/tvs/` named "silent", "stuck", "no heartbeats" and "failing" read those for every indexer, by logger name. Some name indexers they leave out; read the query.
- Every `TimeLoop` logs `Run failed`, which `rules/backend/loop-runs-failing-10-or-more-in-1h.json` counts per loop.
  A loop that runs every 10 minutes or slower can never fail 10 times in an hour, so `rules/backend/slow-loop-runs-failing.json` names those. Add a new slow loop there.
- Every `Indexer` is also checked for falling behind while it still moves (`indexer-falling-behind.json`), for failing to start (`indexer-cannot-start.json`) and for no longer sending `Heartbeat` at all (`indexer-disappeared.json`).
- A `TimeLoop` run that never returns logs `Run still going` after 30 minutes or 10 intervals, whichever is longer, which `rules/backend/loop-run-not-returning.json` lists per loop.
- A process that dies of an uncaught error logs `Process crashed` as `CRITICAL` first, in the backend, the website, the public API and TokenDB. A new service gets this by calling `logCrashesBeforeExit` from `@l2beat/backend-tools` where it starts.
- A `CRITICAL` log from the backend fires `rules/backend/critical-errors.json`, and an `ERROR` from the website or the public API fires a rule in their folders.

A change needs its own rule when it can break without any of those noticing:

- **It can stop without an error.** A loop that should store something every few seconds and stores nothing logs no failure. Watch for the missing success log (`rules/live-blobs/outage.json`).
- **It can run and be wrong or late.** Data that is stored on time but old, partial or behind the chain (`rules/live-blobs/behind.json`, `rules/interop/partial-lanes.json`).
- **Another service has to read it.** The backend stores, the website cannot read (`rules/live-blobs/website-cant-read.json`).
- **It leans on something outside.** An API quota, a third-party endpoint, a deployment we only probe (`rules/crops-api/`).

A rule can only count logs. So the feature has to log a fixed message for each finished unit of work, with the numbers a rule would compare in its parameters, and a fixed message when it fails.

## Adding or changing a rule

A rule file holds what Kibana's API takes for a rule (`name`, `tags`, `rule_type_id`, `schedule`, `params`), plus its `id` and `enabled`. An ES|QL query is a list of lines.

A rule's definition changes in its file and nowhere else:

- **A new rule:** copy the file of a similar rule, keep every field, set a new UUID as `id` and change the name and the query.
- **An existing rule:** edit its file.

If you have access to Kibana, try the query there first: Discover runs a rule's ES|QL or KQL on the real logs.

Name a rule `[Area] What is wrong`, with the threshold when there is one: `[Public API] Slow responses (p95 > 3s)`. A new file goes to `rules/<area>/`.

A rule that fires when a log is missing, and whose log is new in the same pull request, fires from the merge until the service has deployed and logged once. Give it an `alert_delay` that covers a deploy (`rules/backend/live-activity-outage.json`). A rule must also read only fields that some log has already written: an ES|QL query that names a field Elastic has never seen fails, and does not count as zero.

When the pull request is merged, the `Deploy alert rules` workflow creates, updates or deletes rules in Kibana until it has what the files say. Once a day it also compares every rule in Kibana with its file, so a rule that was switched off or edited there is found within a day. A failed run of either kind posts to Discord.

A run fails, and leaves the rule alone, when Kibana has a rule that the repo did not give it, or has one differently:

- Someone edited the rule in Kibana or switched it off, or the alerts bot applied an edit that was approved in Discord. To keep the edit, run `pnpm pull` and commit; otherwise undo it in Kibana.
- Someone made a rule in Kibana that has no file here. `pnpm pull` adds it.
- Kibana filled in settings that the file left out. The rule is live by then; `pnpm pull` writes them down.
- An earlier run failed halfway. Rerun it. If the files changed since, `pnpm pull` shows what Kibana ended up with.

Until that is sorted out, every later run fails too, and a second change to the same rule is reported as an edit made in Kibana.

One gap remains: Kibana cannot refuse a write over a newer version of a rule, so an edit made there in the seconds between a run's read and its write is overwritten.

Mutes and snoozes are not in the files. They stay in Kibana and outlive every change here.

## The key the workflow uses

`KIBANA_URL` and `KIBANA_ALERTS_API_KEY` are secrets of the `kibana-alerts` GitHub Environment. Only `main` may use that Environment, so a workflow on another branch cannot read them.

Kibana runs a rule with the key that last created or edited it. Every rule the workflow writes runs with the workflow's key from then on, so the key needs more than the right to write rules:

- `read` and `view_index_metadata` on every index a rule queries: the patterns in `src/logSources.ts`. Without it, a rule that the workflow wrote fails on every run or finds no logs.
- In Kibana's default space, all on the rules of Stack Rules and of Logs (`feature_stackAlerts.all`, `feature_logs.all`), which own the rules here, and read on data views (`feature_indexPatterns.read`).

The key expires, and a rule stops running when the key it runs with expires or is deleted. So replacing the key takes three steps, in this order:

1. Create the new key with the same privileges and put it in the Environment.
2. Start the `Deploy alert rules` workflow by hand with `rekey` ticked. It makes every rule that has a file run with the new key (`pnpm rekey`).
3. Only then delete the old key, or let it expire.

Nothing warns before a key expires. Whoever creates a key should note its last day.

The daily run also fails when Kibana could not run a rule the last time it tried. That is how a key that is gone, or cannot read an index, shows up.

## What the test checks

`pnpm test` reads every rule's query for the log messages and logger names it matches (`message.keyword == "Stored live blocks"`, `service.name.keyword LIKE "LiveBlobsIndexer*"`) and looks for each in the source. A rule whose message was renamed keeps running and matches nothing: it never fires again, or fires for good if it watches for silence. So the test fails until the rule's query follows the rename in the same pull request.

`src/logSources.ts` says which service writes each index. The search covers that service's package and the packages it depends on, and nothing else. A new index has to be added there, and the workflow's key has to be able to read it. Rules on logs that other repos write cannot be checked.

The search finds the text as a string anywhere in that source, not only in a log call. A common word such as `Started` can therefore pass on another string or another module's log in the same service.

## Rules that are not here

`kibana-only.json` lists rules that live in Kibana alone, each with the reason. This repo is public, so an abuse limit stays out: its threshold would tell an abuser how far they can go.

## Commands

Run in `packages/alerts`. `KIBANA_URL` and `KIBANA_API_KEY` come from the environment or from `.env` here. Any key that can read rules and data views will do for `pull` and for `apply` without `--write`.

| Command | What it does |
|---|---|
| `pnpm pull` | Rewrites `rules/` and `data-views.json` to what Kibana has. |
| `pnpm apply` | Lists the rules that Kibana lacks, has differently than their files, has without a file, or could not run. Fails if it lists any. |
| `pnpm apply --base <commit>` | Lists what would change in Kibana, given that it was last given the rules of `<commit>`. Fails if anything would. |
| `pnpm apply ... --write` | Makes those changes. The workflow runs this with its own key. |
| `pnpm rekey` | Makes every rule that has a file run with the key of this call. For after the key was replaced. |

`data-views.json` maps the data view ids that some rules have as `index` to the index patterns they stand for.
