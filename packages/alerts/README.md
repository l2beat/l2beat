# Alert rules

The Kibana alert rules that watch our services, one file per rule in `rules/`. Kibana runs them on our logs. When one fires, the alerts bot in Discord picks it up and a person is asked only if something has to be done.

The files are here so that anyone can see what is watched without access to Kibana, and so that a feature and its alert arrive in the same pull request.

## Does my change need a rule?

Most backend work is watched already, because the shared classes write the logs that the general rules read:

- Every `Indexer` logs `Heartbeat`, `Metrics`, `Tick failed` and `Update failed`. The rules in `rules/backend/` and `rules/tvs/` named "silent", "stuck", "no heartbeats" and "failing" read those for every indexer, by logger name. Some name indexers they leave out; read the query.
- Every `TimeLoop` logs `Run failed`, which `rules/backend/loop-runs-failing-10-or-more-in-1h.json` counts per loop.
- A `CRITICAL` log from the backend fires `rules/backend/critical-errors.json`, and an `ERROR` from the website or the public API fires a rule in their folders.

A change needs its own rule when it can break without any of those noticing:

- **It can stop without an error.** A loop that should store something every few seconds and stores nothing logs no failure. Watch for the missing success log (`rules/live-blobs/outage.json`).
- **It can run and be wrong or late.** Data that is stored on time but old, partial or behind the chain (`rules/live-blobs/behind.json`, `rules/interop/partial-lanes.json`).
- **Another service has to read it.** The backend stores, the website cannot read (`rules/live-blobs/website-cant-read.json`).
- **It leans on something outside.** An API quota, a third-party endpoint, a deployment we only probe (`rules/crops-api/`).

A rule can only count logs. So the feature has to log a fixed message for each finished unit of work, with the numbers a rule would compare in its parameters, and a fixed message when it fails.

## Adding or changing a rule

A rule file holds what Kibana's API takes for a rule (`name`, `tags`, `rule_type_id`, `schedule`, `params`), plus its `id` and `enabled`. An ES|QL query is a list of lines.

- **With access to Kibana:** make or edit the rule there, where you can try it on real logs, then run `pnpm pull` and commit what changed.
- **Without:** copy the file of a similar rule, keep every field, set a new UUID as `id` and change the name and the query. Edit an existing rule in its file.

Name a rule `[Area] What is wrong`, with the threshold when there is one: `[Public API] Slow responses (p95 > 3s)`. A new file goes to `rules/<area>/`.

When the pull request is merged, the `Deploy alert rules` workflow creates, updates or deletes rules in Kibana until it has what the files say. A run is green only when every rule matches its file. It fails, and leaves the rule alone, when Kibana has a rule that the repo did not give it, or has one differently:

- Someone edited the rule in Kibana. Run `pnpm pull` and commit, then make your own change to the file again.
- Someone made a rule in Kibana that has no file here. `pnpm pull` adds it.
- Kibana filled in settings that the file left out. The rule is live by then; `pnpm pull` writes them down.
- An earlier run failed halfway. Rerun it. If the files changed since, `pnpm pull` shows what Kibana ended up with.

One gap remains: Kibana cannot refuse a write over a newer version of a rule, so an edit made there in the seconds between a run's read and its write is overwritten.

Mutes and snoozes are not in the files. They stay in Kibana and outlive every change here.

## What the test checks

`pnpm test` reads every rule's query for the log messages and logger names it matches (`message.keyword == "Stored live blocks"`, `service.name.keyword LIKE "LiveBlobsIndexer*"`) and looks for each in the source. A rule whose message was renamed keeps running and matches nothing: it never fires again, or fires for good if it watches for silence. So the test fails until the rule's query follows the rename in the same pull request.

`src/logSources.ts` says which service writes each index. The search covers that service's package and the packages it depends on, and nothing else. A new index has to be added there. Rules on logs that other repos write cannot be checked.

The search finds the text as a string anywhere in that source, not only in a log call. A common word such as `Started` can therefore pass on another string or another module's log in the same service.

## Rules that are not here

`kibana-only.json` lists rules that live in Kibana alone, each with the reason. This repo is public, so an abuse limit stays out: its threshold would tell an abuser how far they can go.

## Commands

Run in `packages/alerts`. `KIBANA_URL` and `KIBANA_API_KEY` come from the environment or from `.env` here. Any key that can read rules and data views will do for `pull` and for `apply` without `--write`.

| Command | What it does |
|---|---|
| `pnpm pull` | Rewrites `rules/` and `data-views.json` to what Kibana has. |
| `pnpm apply` | Lists the rules that Kibana lacks, has differently than their files, or has without a file. |
| `pnpm apply --base <commit>` | Lists what would change in Kibana, given that it was last given the rules of `<commit>`. |
| `pnpm apply ... --write` | Makes those changes. The workflow runs this; it needs a key that may write rules. |

`data-views.json` maps the data view ids that some rules have as `index` to the index patterns they stand for.
