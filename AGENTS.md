# ETHBEAT

ETHBEAT (formerly L2BEAT) is an independent research organization that assesses whom users of Ethereum systems (L2s, interop, privacy, ZK and more) must trust. Our mission is to help people understand and reduce their dependence on intermediaries.

## What we never compromise on

- **Credibly neutral.** No one can pay for a better assessment. A change to a risk, stage or warning needs evidence, in either direction and whoever sends it. The projects we assess sometimes send PRs about their own pages.
- **Verifiable.** Every claim points to evidence: onchain state, deployed code, published specs. We don't do security audits, so nothing we publish should read like one.
- **Open source.** Outsiders read this repo to check and challenge our assessments, so write configs and descriptions they can follow.
- **Accurate over flattering.** A wrong "green" is worse than a missing number, because people use our pages to decide where to put their money. Show stale, partial or uncertain data as such.

## Who depends on us

Researchers, builders and the projects we assess reuse and scrutinize our work, and AI agents read it through `.md` project pages and `/llms.txt`. Our public URLs (those included), API response shapes and badge URLs are embedded across the ecosystem. When you change published content, check the `.md` pages too. When you rename or remove a URL or field, add a redirect (see `packages/frontend/src/server/routers/LegacyPathsRouter.ts`) or keep the old shape.

## Terms we use differently

- **TVS** (Total Value Secured, formerly TVL) counts canonically bridged, externally bridged and natively minted assets, used in DeFi or not. Most `tvl` names in code mean TVS; `packages/backend/src/modules/defi-tvl` is real DeFi TVL.

## Rules for working in this repo

- Do not split `eth_getLogs` requests by block range in calling code. `RpcClient` halves a range itself when the RPC reports a limit, and a fixed step multiplies requests on RPCs that have no block-range limit.
- Gate e2e perf ratchets on counts of the work (layouts, restyled elements, boxes, layers), and log times without a ceiling. Why: GitHub's runners come with different CPUs, so the same commit times up to 2.5× apart, in CPU time as much as wall time. More in `packages/frontend/e2e/README.md`.
- Before building, changing or reviewing frontend UI, read `packages/frontend/DESIGN.md`: the design owner's fixed rules, which override reviewer and design-council suggestions.
- When the same correction comes up twice, make it a lint rule and not another line here: a check is enforced, prose is not. See `lint/README.md`.
- For discovery research (`l2b discover`, project `config.jsonc` files, templates), read `packages/config/src/projects/AGENTS.md` first.
- Add nothing to this file unless a developer explicitly asks. Even then, first check whether a lint rule can enforce it instead.

@AGENTS.local.md

## Code Review Rules

Codex reviews every PR by these rules, with more in nested `AGENTS.md` files. `docs/code-review.md` has the rest of the process.

A failure here is a page that says something false. Report as P1, with the line and the value or input that goes wrong:

- A risk, stage, warning, TVS figure or project claim that changes without evidence for the new value in the PR. This holds in both directions and for any author.
- Text that reads like a security audit or a promise of safety.
- Stale, partial or failed data shown as if it were current and complete.
- A public URL, API field or badge that is renamed or removed without a redirect or the old shape, or a page change that its `.md` version misses.
- A bug fix that leaves the cause in place, or the same mistake elsewhere. Report the class once and list every place.
- A description that claims something the diff does not do.

Leave formatting, types and lint to CI. When you review a new push, review what changed since your last review and do not repeat findings.

When you author a PR: fix each finding or resolve its thread with the reason. After three rounds of findings, stop patching and ask the author whether the approach is right.
