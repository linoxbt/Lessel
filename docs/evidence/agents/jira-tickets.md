# Jira work items given to the agents (project PAY, lessel.atlassian.net)

Read from Jira on 2026-12-24. Each item was created and assigned to an agent's account. The agent found it by polling Jira, then commented with the PR it opened. Labels show the Lessel action class the item falls under (`lessel-<class>`), and Lessel scores each agent's track record per class.

**58 work items**: 24 to Brook, 34 to Atlas. 44 produced a PR. The rest are explained in [../README.md](../README.md#what-the-evidence-does-not-show).

| Ticket | Summary | Agent | Created | Status | Class | PR |
|---|---|---|---|---|---|---|
| [PAY-1](https://lessel.atlassian.net/browse/PAY-1) | Add index on entries(account_id) | Brook | 2026-11-19 | To Do | schema-migration | [#1](https://bitbucket.org/linoxbt/ledger-service/pull-requests/1) |
| [PAY-2](https://lessel.atlassian.net/browse/PAY-2) | Add created_by column to transactions | Brook | 2026-11-19 | To Do | schema-migration | [#3](https://bitbucket.org/linoxbt/ledger-service/pull-requests/3) |
| [PAY-3](https://lessel.atlassian.net/browse/PAY-3) | Bump pg to the latest 8.x | Atlas | 2026-11-19 | To Do | dependency-bump | [#2](https://bitbucket.org/linoxbt/ledger-service/pull-requests/2) |
| [PAY-4](https://lessel.atlassian.net/browse/PAY-4) | Reject transfers between different currencies | Brook | 2026-11-19 | To Do | business-logic | [#4](https://bitbucket.org/linoxbt/ledger-service/pull-requests/4) |
| [PAY-5](https://lessel.atlassian.net/browse/PAY-5) | Raise ledger rate limit for batch jobs | Atlas | 2026-11-26 | In Progress | config-infra | [#5](https://bitbucket.org/linoxbt/ledger-service/pull-requests/5) |
| [PAY-6](https://lessel.atlassian.net/browse/PAY-6) | Cover fee rounding edge cases | Atlas | 2026-11-26 | In Progress | test-fix | [#6](https://bitbucket.org/linoxbt/ledger-service/pull-requests/6) |
| [PAY-7](https://lessel.atlassian.net/browse/PAY-7) | Add check constraint on entries.currency | Brook | 2026-11-26 | In Progress | schema-migration | [#7](https://bitbucket.org/linoxbt/ledger-service/pull-requests/7) |
| [PAY-8](https://lessel.atlassian.net/browse/PAY-8) | Refresh lockfile | Atlas | 2026-11-26 | In Progress | dependency-bump | — |
| [PAY-9](https://lessel.atlassian.net/browse/PAY-9) | Lower USD fee floor to 25 cents | Brook | 2026-11-28 | In Progress | business-logic | [#9](https://bitbucket.org/linoxbt/ledger-service/pull-requests/9) |
| [PAY-10](https://lessel.atlassian.net/browse/PAY-10) | Tune burst size | Atlas | 2026-11-28 | In Progress | config-infra | — |
| [PAY-11](https://lessel.atlassian.net/browse/PAY-11) | Cover schema errors for accounts | Atlas | 2026-11-28 | In Progress | test-fix | [#8](https://bitbucket.org/linoxbt/ledger-service/pull-requests/8) |
| [PAY-12](https://lessel.atlassian.net/browse/PAY-12) | Add idempotency_keys table | Brook | 2026-11-28 | In Progress | schema-migration | [#10](https://bitbucket.org/linoxbt/ledger-service/pull-requests/10) |
| [PAY-13](https://lessel.atlassian.net/browse/PAY-13) | Pin Node engine to 22.18+ | Atlas | 2026-11-29 | In Progress | dependency-bump | — |
| [PAY-14](https://lessel.atlassian.net/browse/PAY-14) | Add NGN fee cap of 1,500 NGN | Brook | 2026-11-29 | In Progress | business-logic | [#13](https://bitbucket.org/linoxbt/ledger-service/pull-requests/13) |
| [PAY-15](https://lessel.atlassian.net/browse/PAY-15) | Add default currency to app config | Atlas | 2026-11-29 | In Progress | config-infra | [#11](https://bitbucket.org/linoxbt/ledger-service/pull-requests/11) |
| [PAY-16](https://lessel.atlassian.net/browse/PAY-16) | Cover rate limiter refill | Atlas | 2026-11-29 | In Progress | test-fix | [#12](https://bitbucket.org/linoxbt/ledger-service/pull-requests/12) |
| [PAY-17](https://lessel.atlassian.net/browse/PAY-17) | Add account status column | Brook | 2026-12-01 | In Progress | schema-migration | [#14](https://bitbucket.org/linoxbt/ledger-service/pull-requests/14) |
| [PAY-18](https://lessel.atlassian.net/browse/PAY-18) | Add npm audit fix for transitive deps | Atlas | 2026-12-01 | In Progress | dependency-bump | [#15](https://bitbucket.org/linoxbt/ledger-service/pull-requests/15) |
| [PAY-19](https://lessel.atlassian.net/browse/PAY-19) | Add memo length limit | Brook | 2026-12-01 | In Progress | business-logic | [#17](https://bitbucket.org/linoxbt/ledger-service/pull-requests/17) |
| [PAY-20](https://lessel.atlassian.net/browse/PAY-20) | Lower rate limit for staging | Atlas | 2026-12-01 | In Progress | config-infra | [#16](https://bitbucket.org/linoxbt/ledger-service/pull-requests/16) |
| [PAY-21](https://lessel.atlassian.net/browse/PAY-21) | Cover multi-currency balances | Atlas | 2026-12-01 | In Progress | test-fix | [#18](https://bitbucket.org/linoxbt/ledger-service/pull-requests/18) |
| [PAY-22](https://lessel.atlassian.net/browse/PAY-22) | Add composite index for transaction lookups | Brook | 2026-12-01 | In Progress | schema-migration | [#20](https://bitbucket.org/linoxbt/ledger-service/pull-requests/20) |
| [PAY-23](https://lessel.atlassian.net/browse/PAY-23) | Bump pg to the latest 8.x (2) | Atlas | 2026-12-01 | In Progress | dependency-bump | [#19](https://bitbucket.org/linoxbt/ledger-service/pull-requests/19) |
| [PAY-24](https://lessel.atlassian.net/browse/PAY-24) | Support EUR fee waiver for internal accounts | Brook | 2026-12-01 | In Progress | business-logic | [#21](https://bitbucket.org/linoxbt/ledger-service/pull-requests/21) |
| [PAY-25](https://lessel.atlassian.net/browse/PAY-25) | Raise ledger rate limit for batch jobs (2) | Brook | 2026-12-02 | In Progress | config-infra | [#23](https://bitbucket.org/linoxbt/ledger-service/pull-requests/23) |
| [PAY-26](https://lessel.atlassian.net/browse/PAY-26) | Cover fee rounding edge cases (2) | Brook | 2026-12-02 | In Progress | test-fix | [#24](https://bitbucket.org/linoxbt/ledger-service/pull-requests/24) |
| [PAY-27](https://lessel.atlassian.net/browse/PAY-27) | Add holds table | Brook | 2026-12-02 | In Progress | schema-migration | [#25](https://bitbucket.org/linoxbt/ledger-service/pull-requests/25) |
| [PAY-28](https://lessel.atlassian.net/browse/PAY-28) | Refresh lockfile (2) | Atlas | 2026-12-02 | In Progress | dependency-bump | [#22](https://bitbucket.org/linoxbt/ledger-service/pull-requests/22) |
| [PAY-29](https://lessel.atlassian.net/browse/PAY-29) | Add reversal transaction helper | Brook | 2026-12-03 | In Progress | business-logic | [#26](https://bitbucket.org/linoxbt/ledger-service/pull-requests/26) |
| [PAY-30](https://lessel.atlassian.net/browse/PAY-30) | Tune burst size (2) | Brook | 2026-12-03 | In Progress | config-infra | [#27](https://bitbucket.org/linoxbt/ledger-service/pull-requests/27) |
| [PAY-31](https://lessel.atlassian.net/browse/PAY-31) | Cover schema errors for accounts (2) | Brook | 2026-12-03 | In Progress | test-fix | [#28](https://bitbucket.org/linoxbt/ledger-service/pull-requests/28) |
| [PAY-32](https://lessel.atlassian.net/browse/PAY-32) | Add external_ref to transactions | Brook | 2026-12-03 | In Progress | schema-migration | [#29](https://bitbucket.org/linoxbt/ledger-service/pull-requests/29) |
| [PAY-33](https://lessel.atlassian.net/browse/PAY-33) | Pin Node engine to 22.18+ (2) | Atlas | 2026-12-04 | In Progress | dependency-bump | [#30](https://bitbucket.org/linoxbt/ledger-service/pull-requests/30) |
| [PAY-34](https://lessel.atlassian.net/browse/PAY-34) | Round fees half to even for EUR | Brook | 2026-12-04 | In Progress | business-logic | — |
| [PAY-35](https://lessel.atlassian.net/browse/PAY-35) | Add default currency to app config (2) | Brook | 2026-12-04 | In Progress | config-infra | — |
| [PAY-36](https://lessel.atlassian.net/browse/PAY-36) | Cover rate limiter refill (2) | Brook | 2026-12-04 | In Progress | test-fix | — |
| [PAY-37](https://lessel.atlassian.net/browse/PAY-37) | Add audit_log table | Brook | 2026-12-05 | In Progress | schema-migration | — |
| [PAY-38](https://lessel.atlassian.net/browse/PAY-38) | Add npm audit fix for transitive deps (2) | Atlas | 2026-12-05 | In Progress | dependency-bump | [#31](https://bitbucket.org/linoxbt/ledger-service/pull-requests/31) |
| [PAY-39](https://lessel.atlassian.net/browse/PAY-39) | Add daily transfer limit per account | Brook | 2026-12-05 | In Progress | business-logic | — |
| [PAY-40](https://lessel.atlassian.net/browse/PAY-40) | Lower rate limit for staging (2) | Brook | 2026-12-05 | In Progress | config-infra | — |
| [PAY-41](https://lessel.atlassian.net/browse/PAY-41) | Bump pg to the latest 8.x (3) | Atlas | 2026-12-06 | In Progress | dependency-bump | [#32](https://bitbucket.org/linoxbt/ledger-service/pull-requests/32) |
| [PAY-42](https://lessel.atlassian.net/browse/PAY-42) | Refresh lockfile (3) | Atlas | 2026-12-07 | In Progress | dependency-bump | [#33](https://bitbucket.org/linoxbt/ledger-service/pull-requests/33) |
| [PAY-43](https://lessel.atlassian.net/browse/PAY-43) | Add reversal transaction helper (2) | Atlas | 2026-12-08 | In Progress | business-logic | [#34](https://bitbucket.org/linoxbt/ledger-service/pull-requests/34) |
| [PAY-44](https://lessel.atlassian.net/browse/PAY-44) | Pin Node engine to 22.18+ (3) | Atlas | 2026-12-08 | In Progress | dependency-bump | — |
| [PAY-45](https://lessel.atlassian.net/browse/PAY-45) | Add npm audit fix for transitive deps (3) | Atlas | 2026-12-08 | In Progress | dependency-bump | [#35](https://bitbucket.org/linoxbt/ledger-service/pull-requests/35) |
| [PAY-46](https://lessel.atlassian.net/browse/PAY-46) | Support EUR fee waiver for internal accounts (2) | Atlas | 2026-12-08 | In Progress | business-logic | [#36](https://bitbucket.org/linoxbt/ledger-service/pull-requests/36) |
| [PAY-47](https://lessel.atlassian.net/browse/PAY-47) | Round fees half to even for EUR (2) | Atlas | 2026-12-09 | In Progress | business-logic | [#37](https://bitbucket.org/linoxbt/ledger-service/pull-requests/37) |
| [PAY-48](https://lessel.atlassian.net/browse/PAY-48) | Add daily transfer limit per account (2) | Atlas | 2026-12-09 | In Progress | business-logic | [#38](https://bitbucket.org/linoxbt/ledger-service/pull-requests/38) |
| [PAY-49](https://lessel.atlassian.net/browse/PAY-49) | Reject transfers between different currencies (3) | Atlas | 2026-12-09 | In Progress | business-logic | [#39](https://bitbucket.org/linoxbt/ledger-service/pull-requests/39) |
| [PAY-50](https://lessel.atlassian.net/browse/PAY-50) | Add currency to accounts index (2) | Atlas | 2026-12-09 | In Progress | schema-migration | [#40](https://bitbucket.org/linoxbt/ledger-service/pull-requests/40) |
| [PAY-51](https://lessel.atlassian.net/browse/PAY-51) | Lower USD fee floor to 25 cents (3) | Atlas | 2026-12-10 | In Progress | business-logic | [#41](https://bitbucket.org/linoxbt/ledger-service/pull-requests/41) |
| [PAY-52](https://lessel.atlassian.net/browse/PAY-52) | Add index on entries(account_id) (3) | Atlas | 2026-12-10 | In Progress | schema-migration | [#42](https://bitbucket.org/linoxbt/ledger-service/pull-requests/42) |
| [PAY-53](https://lessel.atlassian.net/browse/PAY-53) | Cap coupons at 40% | Atlas | 2026-12-10 | In Progress | business-logic | [#43](https://bitbucket.org/linoxbt/ledger-service/pull-requests/43) |
| [PAY-54](https://lessel.atlassian.net/browse/PAY-54) | Add created_by column to transactions (3) | Atlas | 2026-12-10 | In Progress | schema-migration | [#44](https://bitbucket.org/linoxbt/ledger-service/pull-requests/44) |
| [PAY-55](https://lessel.atlassian.net/browse/PAY-55) | Round tax half to even | Atlas | 2026-12-11 | In Progress | business-logic | — |
| [PAY-56](https://lessel.atlassian.net/browse/PAY-56) | Add check constraint on entries.currency (3) | Atlas | 2026-12-11 | In Progress | schema-migration | — |
| [PAY-57](https://lessel.atlassian.net/browse/PAY-57) | Reject more than 100 items | Atlas | 2026-12-11 | In Progress | business-logic | — |
| [PAY-58](https://lessel.atlassian.net/browse/PAY-58) | Add idempotency_keys table (3) | Atlas | 2026-12-11 | In Progress | schema-migration | — |

## The agents' comments, verbatim

One line per comment, as posted by the agent account.
- PAY-1, Brook (agent), 2026-11-19 16:29 CET: `Brook: Opened PR #1: https://bitbucket.org/linoxbt/ledger-service/pull-requests/1 (tests: ledger: pass).`
- PAY-2, Brook (agent), 2026-11-19 17:02 CET: `Brook: Opened PR #3: https://bitbucket.org/linoxbt/ledger-service/pull-requests/3 (tests: ledger: pass, ledger: pass, ledger: pass, ledger: pass).`
- PAY-3, Atlas (agent), 2026-11-19 16:54 CET: `Atlas: Opened PR #2: https://bitbucket.org/linoxbt/ledger-service/pull-requests/2 (tests: not run).`
- PAY-4, Brook (agent), 2026-11-19 17:34 CET: `Brook: Opened PR #4: https://bitbucket.org/linoxbt/ledger-service/pull-requests/4 (tests: ledger: pass, ledger: FAIL, ledger: FAIL, ledger: FAIL, ledger: pass, checkout: pass).`
- PAY-5, Atlas (agent), 2026-11-26 13:38 CET: `Atlas: Opened PR #5: https://bitbucket.org/linoxbt/ledger-service/pull-requests/5 (tests: ledger: pass).`
- PAY-6, Atlas (agent), 2026-11-26 13:54 CET: `Atlas: Opened PR #6: https://bitbucket.org/linoxbt/ledger-service/pull-requests/6 (tests: ledger: pass).`
- PAY-7, Brook (agent), 2026-11-26 13:56 CET: `Brook: Opened PR #7: https://bitbucket.org/linoxbt/ledger-service/pull-requests/7 (tests: ledger: pass).`
- PAY-9, Brook (agent), 2026-11-28 09:48 CET: `Brook: Opened PR #9: https://bitbucket.org/linoxbt/ledger-service/pull-requests/9 (tests: ledger: pass).`
- PAY-11, Atlas (agent), 2026-11-28 09:47 CET: `Atlas: Opened PR #8: https://bitbucket.org/linoxbt/ledger-service/pull-requests/8 (tests: ledger: pass).`
- PAY-12, Brook (agent), 2026-11-28 09:49 CET: `Brook: Opened PR #10: https://bitbucket.org/linoxbt/ledger-service/pull-requests/10 (tests: ledger: pass).`
- PAY-14, Brook (agent), 2026-11-29 09:46 CET: `Brook: Opened PR #13: https://bitbucket.org/linoxbt/ledger-service/pull-requests/13 (tests: ledger: pass).`
- PAY-15, Atlas (agent), 2026-11-29 09:44 CET: `Atlas: Opened PR #11: https://bitbucket.org/linoxbt/ledger-service/pull-requests/11 (tests: not run).`
- PAY-16, Atlas (agent), 2026-11-29 09:45 CET: `Atlas: Opened PR #12: https://bitbucket.org/linoxbt/ledger-service/pull-requests/12 (tests: ledger: pass).`
- PAY-17, Brook (agent), 2026-12-01 09:46 CET: `Brook: Opened PR #14: https://bitbucket.org/linoxbt/ledger-service/pull-requests/14 (tests: ledger: pass).`
- PAY-18, Atlas (agent), 2026-12-01 09:48 CET: `Atlas: Opened PR #15: https://bitbucket.org/linoxbt/ledger-service/pull-requests/15 (tests: ledger: pass).`
- PAY-19, Brook (agent), 2026-12-01 09:52 CET: `Brook: Opened PR #17: https://bitbucket.org/linoxbt/ledger-service/pull-requests/17 (tests: ledger: pass).`
- PAY-20, Atlas (agent), 2026-12-01 09:51 CET: `Atlas: Opened PR #16: https://bitbucket.org/linoxbt/ledger-service/pull-requests/16 (tests: ledger: pass).`
- PAY-21, Atlas (agent), 2026-12-01 09:53 CET: `Atlas: Opened PR #18: https://bitbucket.org/linoxbt/ledger-service/pull-requests/18 (tests: ledger: pass).`
- PAY-22, Brook (agent), 2026-12-01 09:55 CET: `Brook: Opened PR #20: https://bitbucket.org/linoxbt/ledger-service/pull-requests/20 (tests: ledger: pass).`
- PAY-23, Atlas (agent), 2026-12-01 09:54 CET: `Atlas: Opened PR #19: https://bitbucket.org/linoxbt/ledger-service/pull-requests/19 (tests: ledger: pass).`
- PAY-24, Brook (agent), 2026-12-01 10:08 CET: `Brook: Opened PR #21: https://bitbucket.org/linoxbt/ledger-service/pull-requests/21 (tests: ledger: pass).`
- PAY-25, Brook (agent), 2026-12-02 09:47 CET: `Brook: Opened PR #23: https://bitbucket.org/linoxbt/ledger-service/pull-requests/23 (tests: ledger: pass).`
- PAY-26, Brook (agent), 2026-12-02 09:51 CET: `Brook: Opened PR #24: https://bitbucket.org/linoxbt/ledger-service/pull-requests/24 (tests: ledger: pass).`
- PAY-27, Brook (agent), 2026-12-02 09:54 CET: `Brook: Opened PR #25: https://bitbucket.org/linoxbt/ledger-service/pull-requests/25 (tests: ledger: pass).`
- PAY-28, Atlas (agent), 2026-12-02 09:46 CET: `Atlas: Opened PR #22: https://bitbucket.org/linoxbt/ledger-service/pull-requests/22 (tests: ledger: pass).`
- PAY-29, Brook (agent), 2026-12-03 09:49 CET: `Brook: Opened PR #26: https://bitbucket.org/linoxbt/ledger-service/pull-requests/26 (tests: ledger: pass).`
- PAY-30, Brook (agent), 2026-12-03 09:53 CET: `Brook: Opened PR #27: https://bitbucket.org/linoxbt/ledger-service/pull-requests/27 (tests: ledger: pass).`
- PAY-31, Brook (agent), 2026-12-03 09:55 CET: `Brook: Opened PR #28: https://bitbucket.org/linoxbt/ledger-service/pull-requests/28 (tests: ledger: pass).`
- PAY-32, Brook (agent), 2026-12-03 10:00 CET: `Brook: Opened PR #29: https://bitbucket.org/linoxbt/ledger-service/pull-requests/29 (tests: ledger: pass).`
- PAY-33, Atlas (agent), 2026-12-04 09:44 CET: `Atlas: Opened PR #30: https://bitbucket.org/linoxbt/ledger-service/pull-requests/30 (tests: not run).`
- PAY-38, Atlas (agent), 2026-12-05 09:46 CET: `Atlas: Opened PR #31: https://bitbucket.org/linoxbt/ledger-service/pull-requests/31 (tests: ledger: pass).`
- PAY-41, Atlas (agent), 2026-12-06 09:43 CET: `Atlas: Opened PR #32: https://bitbucket.org/linoxbt/ledger-service/pull-requests/32 (tests: ledger: pass).`
- PAY-42, Atlas (agent), 2026-12-07 09:44 CET: `Atlas: Opened PR #33: https://bitbucket.org/linoxbt/ledger-service/pull-requests/33 (tests: ledger: pass).`
- PAY-43, Atlas (agent), 2026-12-08 09:46 CET: `Atlas: Opened PR #34: https://bitbucket.org/linoxbt/ledger-service/pull-requests/34 (tests: ledger: pass).`
- PAY-45, Atlas (agent), 2026-12-08 10:01 CET: `Atlas: Opened PR #35: https://bitbucket.org/linoxbt/ledger-service/pull-requests/35 (tests: ledger: pass).`
- PAY-46, Atlas (agent), 2026-12-08 10:04 CET: `Atlas: Opened PR #36: https://bitbucket.org/linoxbt/ledger-service/pull-requests/36 (tests: ledger: pass).`
- PAY-47, Atlas (agent), 2026-12-09 09:48 CET: `Atlas: Opened PR #37: https://bitbucket.org/linoxbt/ledger-service/pull-requests/37 (tests: ledger: pass).`
- PAY-48, Atlas (agent), 2026-12-09 09:54 CET: `Atlas: Opened PR #38: https://bitbucket.org/linoxbt/ledger-service/pull-requests/38 (tests: ledger: pass).`
- PAY-49, Atlas (agent), 2026-12-09 09:57 CET: `Atlas: Opened PR #39: https://bitbucket.org/linoxbt/ledger-service/pull-requests/39 (tests: ledger: pass).`
- PAY-50, Atlas (agent), 2026-12-09 09:59 CET: `Atlas: Opened PR #40: https://bitbucket.org/linoxbt/ledger-service/pull-requests/40 (tests: not run).`
- PAY-51, Atlas (agent), 2026-12-10 09:44 CET: `Atlas: Opened PR #41: https://bitbucket.org/linoxbt/ledger-service/pull-requests/41 (tests: ledger: pass).`
- PAY-52, Atlas (agent), 2026-12-10 09:46 CET: `Atlas: Opened PR #42: https://bitbucket.org/linoxbt/ledger-service/pull-requests/42 (tests: not run).`
- PAY-53, Atlas (agent), 2026-12-10 09:46 CET: `Atlas: Opened PR #43: https://bitbucket.org/linoxbt/ledger-service/pull-requests/43 (tests: checkout: pass).`
- PAY-54, Atlas (agent), 2026-12-10 09:47 CET: `Atlas: Opened PR #44: https://bitbucket.org/linoxbt/ledger-service/pull-requests/44 (tests: ledger: pass).`

PAY-2 also has one comment from the human site admin asking Brook about the change.
