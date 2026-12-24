# Live checks

Run from a cloud shell on 2026-12-24 01:12 UTC with plain `curl` and no credentials. The script is [live-checks.sh](live-checks.sh); re-run it to check again.

| Check | HTTP | Time | Response (first bytes) | What it shows |
|---|---|---|---|---|
| Runner health (new Railway project) | 204 | 0.418506s | `(empty)` | Runner process is up |
| Runner A2A endpoint refuses unsigned call (Brook) | 401 | 0.399024s | `{"error":"invalid Forge Invocation Token"}` | Agents only accept calls signed by Forge (Lessel/Rovo); anonymous calls are refused |
| Runner A2A endpoint refuses unsigned call (Atlas) | 401 | 0.182710s | `{"error":"invalid Forge Invocation Token"}` | Agents only accept calls signed by Forge (Lessel/Rovo); anonymous calls are refused |
| Old runner (previous Railway account, retired) | 404 | 0.216181s | `{"status":"error","code":404,"message":"Application not found","reques…` | The first runner was retired when the project moved accounts |
| Website | 200 | 0.423470s | `<!DOCTYPE html> <html lang="en"> <head> <meta charset="utf-8"> <!-- Th…` | Public site is served |
