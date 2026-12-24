# Evidence

The record that Lessel and the demo agents ran for real, gathered on 2026-12-24 from the systems themselves: test runners, GitHub Actions, Jira, Bitbucket, Railway, Atlassian and the live endpoints. Every file says where its data came from and when it was read.

## Summary

| What | Result | File |
|---|---|---|
| Lessel Forge app: unit + end-to-end tests against MariaDB 10.11 | **97 / 97 pass** | [tests/01-lessel-unit-and-e2e.txt](tests/01-lessel-unit-and-e2e.txt) |
| Forge manifests (Lessel, Lessel for Bitbucket, Demo Agents) match the Forge schema | **3 / 3 valid** | [tests/02-manifests.txt](tests/02-manifests.txt) |
| UI Kit screens bundle (board, panel, admin) | **3 / 3 build** | [tests/03-ui-bundles.txt](tests/03-ui-bundles.txt) |
| Forge linters, offline, all 3 apps | **No issues found** | [tests/04-forge-lint.txt](tests/04-forge-lint.txt) |
| Demo agent runner (A2A server, Qwen agent loop, Forge token checks) | **51 / 51 pass** | [tests/05-demo-runner.txt](tests/05-demo-runner.txt) |
| Demo ledger-service (ledger 9, checkout 2, scripts parse) | **11 / 11 pass** | [tests/06-ledger-service.txt](tests/06-ledger-service.txt) |
| GitHub Actions CI, every run since the workflow was added (2026-11-18 to 2026-12-18) | **80 / 80 succeeded** | [ci/github-actions-runs.md](ci/github-actions-runs.md), plus full job logs `ci/job-*.log` |
| Jira work items given to the agents (project PAY) | **58 items**, Brook 24 / Atlas 34 | [agents/jira-tickets.md](agents/jira-tickets.md) |
| Pull requests the agents opened on `linoxbt/ledger-service` | **44 PRs** (Brook 18 / Atlas 26), **44 approved by a person** | [agents/pull-requests.md](agents/pull-requests.md) |
| Agent runner on Railway: where it ran, deployments, runtime log | Up, `/healthz` 204 | [runtime/agent-runner-railway.md](runtime/agent-runner-railway.md) |
| Atlassian Forge usage alerts during the agent runs | Both apps used up their free December allocation | [runtime/forge-usage.md](runtime/forge-usage.md) |
| Live endpoint checks (re-runnable script) | Runner up; agents refuse unsigned calls (401); website 200 | [live/live-checks.md](live/live-checks.md), [live/live-checks.sh](live/live-checks.sh) |

The test files in `tests/` were produced by running each suite on commit `09cab13` (Node 22, Linux) exactly as `.github/workflows/ci.yml` runs it. The same suites pass in CI on every push.

## How the pieces connect

1. A work item in Jira project PAY is assigned to an agent account (Brook or Atlas). The daily feed that created them is `demo/ledger-service/tickets/schedule.json`.
2. The runner (`demo/runner`, on Railway) polls Jira, picks up the item, and asks Lessel whether the agent may act at its current autonomy level for that action class (the ticket's `lessel-<class>` label).
3. The agent writes the change, runs the service's tests, opens a PR in Bitbucket and comments the link and test result on the ticket ([agents/jira-tickets.md](agents/jira-tickets.md)).
4. Lessel for Bitbucket runs the merge check on the PR. A person approves or merges; agents never do ([agents/pull-requests.md](agents/pull-requests.md)).
5. That traffic is what used up the Forge allocations in [runtime/forge-usage.md](runtime/forge-usage.md).

Screenshots of Lessel's own screens (autonomy levels, the Jira panel, the Bitbucket gate, an incident, Clean Room) are in [`../../submission/`](../../submission/).

## What the evidence does not show

All of these are stated plainly so nothing here overclaims.

- **14 of the 58 work items have no PR:** PAY-8, 10, 13, 34, 35, 36, 37, 39, 40, 44, 55, 56, 57, 58.
  - Brook's Bitbucket login stopped working on 2026-12-04 and Atlas's on 2026-12-11. The runner log showed `could not read Username for 'https://bitbucket.org'` on each attempt, which covers PAY-34 to PAY-40 (Brook) and PAY-55 to PAY-58 (Atlas).
  - The reason for PAY-8, 10, 13 and 44 was in the same runner log.
- **The first runner's logs (2026-11-19 to 2026-12-16) could not be exported.** They lived in a Railway project on a different account, which is no longer connected. This also means the earlier failure lines above are quoted from when they were read, not exported.
- **The current runner has done no agent work.** It was redeployed on 2026-12-17 but has had nothing to do since, because the agents' new credentials were never added.
- **Approved is not the same as merged.** Bitbucket sent an approval notice for all 44 PRs on 2026-12-12, but no merge notice was found.
- **Lessel's own decision records were not exported.** These are the autonomy-gate decisions and evidence entries per action. They are stored in the Forge app's storage on the Jira site, and you see them in Lessel's screens (see `submission/`).
- **The Bitbucket repository is private.** PR links need a Bitbucket login with access.
