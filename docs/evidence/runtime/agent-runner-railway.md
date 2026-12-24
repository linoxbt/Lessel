# Agent runner on Railway

The demo runner (`demo/runner`) hosts both agents, Brook at `/a2a/brook` and Atlas at `/a2a/atlas`. It polls Jira for work items assigned to the agents' accounts. It is deployed from this repo (`main`, root `/demo/runner`).

## Where it ran

| Period | Railway project | URL | State on 2026-12-24 |
|---|---|---|---|
| 2026-11-19 to 2026-12-16 | `lessel-demo` on the original Railway account | `agent-runner-production-b1b73150.up.railway.app` | Retired: answers 404 "Application not found". That account is no longer connected, so its logs can't be exported from here. |
| 2026-12-17 onward | `lessel-demo` (f299c877) in the current account | `agent-runner-production-c7ec8e3d.up.railway.app` | Up: `/healthz` answers 204; the A2A endpoints refuse unsigned calls with 401 (see [../live/live-checks.md](../live/live-checks.md)). |

## Deployments of the current runner (Railway API, read 2026-12-24)

| Deployment | Created (UTC) | Status | Commit |
|---|---|---|---|
| `5bc476ed` | 2026-12-18 08:43 | SUCCESS (live) | `09cab13` Runner moved to a new Railway project: point the agents app and docs at it |
| `26d70401` | 2026-12-17 10:49 | REMOVED (replaced by the one above) | `73a968b` Feed: assign PAY-55 to PAY-58 to Atlas |

## Runtime log of the current runner, verbatim (Railway, 2026-12-17 to 2026-12-24, oldest first)

```
2026-12-17 10:49:34.757 info  Mounting volume on: /var/lib/containers/railwayapp/bind-mounts/220f0c40-…/vol_8lntenkll04o70mk
2026-12-17 10:49:35.808 info  Starting Container
2026-12-17 10:49:36.339 error npm warn config production Use `--omit=dev` instead.
2026-12-17 10:49:36.339 info  > lessel-demo-runner@0.1.0 start
2026-12-17 10:49:36.339 info  > node src/server.js
2026-12-17 10:49:36.339 info  Polling Jira for work items assigned to the agents' accounts.
2026-12-17 10:49:36.339 info  Lessel demo runner on :8080 — Brook at /a2a/brook, Atlas at /a2a/atlas
2026-12-18 08:43:35.436 error npm error path /app
2026-12-18 08:43:35.436 error npm error command failed
2026-12-18 08:43:35.436 error npm error signal SIGTERM
2026-12-18 08:43:35.436 error npm error command sh -c node src/server.js
2026-12-18 08:43:35.436 error npm error A complete log of this run can be found in: /root/.npm/_logs/2026-12-17T10_49_35_279Z-debug-0.log
2026-12-18 08:43:35.530 info  Stopping Container
2026-12-18 08:43:35.530 info  Mounting volume on: /var/lib/containers/railwayapp/bind-mounts/6b9b4667-…/vol_8lntenkll04o70mk
2026-12-18 08:43:36.615 info  Starting Container
2026-12-18 08:43:37.366 error npm warn config production Use `--omit=dev` instead.
2026-12-18 08:43:37.366 info  > lessel-demo-runner@0.1.0 start
2026-12-18 08:43:37.366 info  > node src/server.js
2026-12-18 08:43:37.366 info  Polling Jira for work items assigned to the agents' accounts.
2026-12-18 08:43:37.366 info  Lessel demo runner on :8080 — Brook at /a2a/brook, Atlas at /a2a/atlas
```

The `SIGTERM` lines on 12-18 are Railway stopping the old container when the new deployment took over. Nothing has been logged since: the runner polls, but the agents' credentials were never added on the new project, so it has had no work to report.
