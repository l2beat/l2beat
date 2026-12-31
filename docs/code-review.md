# Code review

Codex looks for mistakes in every PR of ours. A person decides whether the change is right, and how many people that takes depends on what the change can break. The files set the risk, not the author.

| Risk | Files | Who approves |
|---|---|---|
| High | Those with an owner in [CODEOWNERS](../.github/CODEOWNERS): assessments, TVS, migrations, public URLs and APIs, CI, review rules | One of the owners, who opens the evidence and checks it |
| Medium | Everything else, `discovered.json` included | Any teammate |
| Low | Docs, tests, internal viewers (`LOW_RISK` in [policy.mts](../scripts/review/policy.mts)) | Nobody else, once Codex is clean on the last commit |

An author never counts as their own approver, and neither does a bot. Codex never approves an assessment: a named person stands behind each one.

The **Review policy** status on a PR says what it still waits for. High risk also needs "How to revert" filled in, and "Evidence" when an assessment changes.

## The Codex bot

[codex-review.yml](../.github/workflows/codex-review.yml) comments `@codex review` for you:

- **When a PR is opened or leaves draft**, if its author can push to this repo. For a PR from outside, a teammate reads it first and then comments `/codex-review`.
- **After you push fixes and resolve every Codex thread**, within about 10 minutes. If you only resolve threads, nothing new needs a review, so it does not ask again.
- **When a teammate comments `/codex-review`**, at any time. Use this too when a review failed, for example on a usage limit.

It stops asking by itself after three reviews with findings. By then the approach is usually the problem, so talk to someone before you go on. `/codex-review` still works.

Fix each finding, or resolve its thread and say why it is wrong. When Codex keeps making the same mistake, change the "Code Review Rules" in the closest `AGENTS.md`, or write a [lint rule](../lint/README.md).

CodeRabbit and Greptile no longer review on their own. Comment `@coderabbitai review` or `@greptileai` for a second opinion.

## When a mistake gets through

Fix it, then ask which step should have caught it. If it was visible in the diff, add it to [misses.json](../scripts/review/misses.json) with the commit that introduced it. After you change the review rules, replay the cases and read whether Codex reports each known bug:

```
node scripts/review/replay.mts                 # all, uses your own Codex quota
node scripts/review/replay.mts tvs-test-assigns
```

## Settings outside this repo

1. **Bot token** (once): a fine-grained token of a person whose GitHub is connected to Codex, for `l2beat/l2beat` only, with only "Issues: read and write". Save it as the Actions secret `CODEX_REVIEW_TOKEN`. The bot's comments appear under that person's name and use their Codex quota. Without it, the workflow only logs a warning.
2. **Codex**: turn on code review for the repo and turn off automatic review. The bot replaces it, and both together review each PR twice.
3. **Branch protection on `main`** (admin):
   - Require review from Code Owners, dismiss stale approvals, and require conversations to be resolved.
   - Require the `Review policy` status.
   - Only then lower the required approvals to 0. The status asks for them instead, which is what lets low-risk changes merge on a clean Codex review.

On a PR from a fork, comment `/review-policy` after you approve: GitHub gives reviews on forks a read-only token, so the status cannot update by itself.
