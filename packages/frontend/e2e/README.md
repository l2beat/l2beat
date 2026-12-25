# Frontend e2e tests

How the suites here are split across CI runners, and how to keep the split
even when you add tests.

## Why the tests are split

A GitHub runner has four CPUs, and the tests share them with the frontend
server they test. Running more workers on one runner makes each test slower
and the timing-sensitive ones flaky, so CI adds runners instead. Each runner
spends about 35 s on setup (install, Playwright, frontend build) before the
first test, so a job is only worth it if it holds about 30 s of tests or more.

The aim is for every job to finish at about the same time, as CI waits for the
slowest one. That is about 1.5 min now.

## Where the split is set

- `../playwright.config.ts` sorts the tests into projects:
  - `chromium`: the functional tests, everything outside a `*-perf` folder.
  - `perf`: the ratchets in `resize-perf` and `hydration-perf`, which count
    how much work a page does while resizing and while loading, in
    `nav-perf`, which count the JS chunks a page loads when someone navigates
    to it, in `token-graph-perf`, which count what dragging and pinching the
    token graph costs on a phone and check that a pinch leaves it sharp, and
    in `blobs-webkit-perf`, which runs in WebKit to catch what only Safari
    slows down on. Tests running beside them push those counts up, so they
    run one at a time (`workers: 1`) after the rest. CI splits them over
    two runners by folder (see below); the second installs WebKit
    (`webkit: true` in its matrix entry). Locally, run
    `pnpm exec playwright install webkit` once. `project-page-webkit-perf`
    is no ratchet: it is here for WebKit, and checks that Safari does not
    scroll a project page by itself.
  - `blobs perf`: the ratchet in `blobs-perf`. It watches the chain for a few
    12 s slots, up to a minute's worth. Usually the first one passes, and it
    takes about 20 s.
- The `test-e2e-shard` job in `/.github/workflows/ci.yml` has one matrix entry
  per runner, each with the Playwright arguments that runner gets.
- The `test-e2e` job, named "E2E tests", is the check branch protection
  requires. It passes once every matrix entry has, so you can add or remove
  entries without touching the repository's settings. Do not rename it.

The current runners:

| Runner            | Arguments                                          |
| ----------------- | -------------------------------------------------- |
| Chromium 1/2, 2/2 | `--project chromium --shard N/2`                   |
| perf 1/2          | `--project perf --no-deps --grep-invert "$PERF_2"` |
| perf 2/2          | `--project perf --no-deps --grep "$PERF_2"`        |
| blobs perf        | `--project "blobs perf" --no-deps`                 |

`PERF_2` lists the perf folders the second perf runner takes
(`token-graph-perf/|webkit-perf/`, about 40 s); the first takes every
other perf folder (`hydration-perf`, `nav-perf`, `resize-perf`, about 35 s). The perf tests run one at a time, so `--shard` would split them by
count, not time; the folders were split by their measured times instead. A
new perf folder lands on perf 1/2, so check the two still finish together.

The perf runners pass `--no-deps` because locally the perf projects wait for
`chromium` to finish, and on CI those tests already run on other runners.

## How `--shard` splits

Playwright splits by **test count**, not by time. It cuts the list of tests,
in file order, into runs of about equal length. Tests that must stay together
are never cut apart:

- In a file with `test.describe.configure({ mode: 'parallel' })`, or in a
  project with `fullyParallel: true`, each test is its own unit.
- Otherwise the whole file is one unit, and lands on one shard.

So shards balance only when the tests are about as long as each other. A file
of slow serial tests can tip one shard over.

## What a ratchet measures

A count of the work a page does (layouts, restyled elements, chart rerenders,
boxes, layers) does not depend on the machine. Some are the same on every run
and get a ceiling at the count itself; others move with what the page happens
to animate (how many batches a slot lands, whether a step stalls) and get a
margin sized to that, 1.25–2× in the tests here. Gate on counts.

A time is not the same on every run. GitHub's runners come with different
CPUs, and the same commit measures up to 2.5× apart: the WebKit table layout
took 3.4 ms a change on an AMD EPYC 9V45 and 8.1 ms on an EPYC 7763, and
`scriptMs` on `/scaling/projects/arbitrum` ranges 56–131 ms over 22 runs.
Neither escape works on these runners:

- **CPU time** splits the same way. The WebKit main thread's CPU time matched
  its wall time within 5%, with no time stolen by the host: the runner is
  slow, not interrupted.
- **Instruction counts** need the CPU's hardware counters, which the VMs do
  not expose. `perf_event_open` fails with `ENOENT` even with
  `kernel.perf_event_paranoid` lowered.

So times are logged, never asserted. A ceiling set from a local run lands
inside the CI spread and fails at random, as the WebKit one did at 4× a Mac's
time; one wide enough to never fail, as `scriptMs` was at 2–7× above the
slowest CI run, only catches a regression bigger than that.

To catch a new kind of slowness, find it by time where time is steady: a
profile on a device or the iOS Simulator. Fix it, then ratchet what caused it
as a count, and check once that the count moves with the time (the `h-full`
bars: 31 ms a change, 3 ms fixed; boxes under a percent height, 68 and 0).

## Best of a few runs

A ratchet that varies from run to run measures a few times and compares the
lowest count, as a regression shows up in every run and a busy runner in one.
Once a run is under every ceiling, more runs can only lower the counts, so the
result is settled and `isUnderCeiling` stops there. A page over its ceiling
still gets every run, and so does `UPDATE_CEILINGS=1`, which needs the lowest
count and not just a passing one.

## Adding tests

- **A functional test**: put it anywhere outside a `*-perf` folder and it
  joins `chromium`. Then check the split (below). If one Chromium job is now
  the slowest in the workflow by a lot, add a third shard: add a
  `Chromium 3/3` entry and change the others to `--shard N/3`.
- **A long test of its own**: give its file `mode: 'parallel'` if its tests
  do not depend on each other, so the shards can spread them.
- **A resize ceiling**: it joins `perf 1/2`. That job has room for a few more.
- **A blobs ceiling** (a key in `blobs-perf/ceilings.json`): it adds a test
  of 20 s, or 50 s when it fails, to `blobs perf`, which holds one. Give it a runner of its own: add
  `blobs perf N/M` entries with `--shard N/M` and set
  `fullyParallel: true` on the project, so a shard can take one test of the
  file. Otherwise two tests share a runner and take twice as long.
- **A test in WebKit**: end its folder's name in `webkit-perf`, which sends it
  to `perf 2/2`, the only runner with WebKit, and import `test` from
  `../webkit`, as closing WebKit the usual way sometimes hangs for 30 s.
- **A new perf folder** (`*-perf`): it is picked up by `perf`. If it runs as
  long as the blobs ratchets, give it a project and runners of its own, as
  `blobs perf` has.

## Checking the split

List what each shard would run, without running anything:

```sh
pnpm exec playwright test --list --project chromium --shard 1/2
pnpm exec playwright test --list --project chromium --shard 2/2
```

Then compare the jobs' times on a CI run of your branch:

```sh
gh run view <run-id> --json jobs \
  -q '.jobs[] | select(.name | test("E2E")) | "\(.name) \(.startedAt) \(.completedAt)"'
```

The log of each job ends with the tests' own time, e.g. `16 passed (38.4s)`.

## How the blobs ratchet counts

Mock mode makes each slot's block from the slot's number, so which blocks a
run sees depends on when it runs. A block of five posters restyles about four
times what a block of one does, as each poster's row in the table washes and
counts up. So the ratchet divides restyles by the rows the block washed, read
from the page's own feed, and takes the best of up to three slots.

It also stops what moves on its own clock, not the slots': the live dot's
ping and the logo's beat. Each lays out or restyles on every frame it runs,
and a slot would meet more or less of it by chance.

## DiscoUI

`packages/discoui` works the same way in the `test-e2e-discoui` job: its
page suite runs as `--shard N/2`, and the second runner also runs the `l2b`
backend suite, which takes about 10 s.
