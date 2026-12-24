#!/usr/bin/env bash
# Re-runs the live checks in live-checks.md. No credentials needed.
set -u
R=https://agent-runner-production-c7ec8e3d.up.railway.app
check() { printf '%-55s ' "$1"; curl -s -o /dev/null -w '%{http_code}\n' "${@:2}"; }
check "Runner health (expect 204)"                 "$R/healthz"
check "Brook refuses unsigned A2A call (expect 401)" -X POST -H 'content-type: application/json' -d '{"jsonrpc":"2.0","id":1,"method":"message/send","params":{}}' "$R/a2a/brook"
check "Atlas refuses unsigned A2A call (expect 401)" -X POST -H 'content-type: application/json' -d '{"jsonrpc":"2.0","id":1,"method":"message/send","params":{}}' "$R/a2a/atlas"
check "Website (expect 200)"                        https://lessel.netlify.app/
