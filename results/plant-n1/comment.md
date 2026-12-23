<!-- pairrun -->
## pairrun · ⛔ 2 regressions · ❔ 2 inconclusive · ✅ 23 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⛔ | dashboard · open | Database | 0× | 8× · 8 ms | `select "documents_tag"."id", "documents_tag"."owner_id", "documents_tag"."name", "documents_tag"."match", "documents_ … documents_tag" inner join "d … #cd2c5f75` · during `GET /^api/documents/$` | N+1 queries (SQLite) |
| ⛔ | documents · open | Database | 0× | 50× · 67 ms | `select "documents_tag"."id", "documents_tag"."owner_id", "documents_tag"."name", "documents_tag"."match", "documents_ … documents_tag" inner join "d … #cd2c5f75` · during `GET /^api/documents/$` | N+1 queries (SQLite) |
| ❔ | documents | LCP | 748 ms | 796 ms | +7% (+49 ms) (+4% … +11%) | Inconclusive |
| ❔ | documents | TTFB | 12 ms | 12 ms | +5% (+1 ms) (±0% … +11%) | Inconclusive |

📍 **dashboard · open** · N+1 queries (SQLite) `select "documents_tag"."id", "documents_tag"."owner_id", "documents_tag"."name", "documents_tag"."match", "documents_tag"."matching_algorithm", "documents_tag"…` → `src/documents/views.py:1195` *(likely)*, seen at line 1349
📍 **documents · open** · N+1 queries (SQLite) `select "documents_tag"."id", "documents_tag"."owner_id", "documents_tag"."name", "documents_tag"."match", "documents_tag"."matching_algorithm", "documents_tag"…` → `src/documents/views.py:1195` *(likely)*, seen at line 1357

🐢 **documents** · slower on the server: `GET /^api/documents/$` (`UnifiedSearchViewSet.list`, `src/documents/views.py:2678`) 97 ms → 139 ms

<details><summary>23 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | dashboard | LCP | ±0% (±0 ms) (−2% … +1%) | 5.0% |
| ✅ | dashboard | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | dashboard | FCP | ±0% (±0 ms) (−4% … +7%) | 10.0% |
| ✅ | dashboard | TTFB | +3% (±0 ms) (−1% … +7%) | 10.0% |
| ✅ | dashboard | Main-thread CPU | ±0% (−1 ms) (−2% … +2%) | 5.0% |
| ✅ | dashboard | Server CPU | ±0% (±0 ms) (−3% … +7%) | 13.1% |
| ✅ | dashboard | Requests in all | 13, unchanged (every run) | any change in every run |
| ✅ | dashboard | Queries in all | 77 → 83 (see the table above) | +5 queries or +20% in a step, in every run |
| ✅ | documents | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | documents | FCP | +4% (+4 ms) (±0% … +8%) | 10.0% |
| ✅ | documents | Main-thread CPU | +1% (+5 ms) (−1% … +2%) | 5.0% |
| ✅ | documents | Server CPU | +2% (+30 ms) (±0% … +4%) | 10.0% |
| ✅ | documents | Requests in all | 66, unchanged (every run) | any change in every run |
| ✅ | documents | Queries in all | 449 → 497 (see the table above) | +5 queries or +20% in a step, in every run |
| ✅ | document | LCP | +1% (+3 ms) (−2% … +6%) | 6.5% |
| ✅ | document | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | document | FCP | ±0% (±0 ms) (−4% … +7%) | 10.0% |
| ✅ | document | TTFB | −1% (±0 ms) (−9% … +3%) | 17.0% |
| ✅ | document | Main-thread CPU | −1% (−6 ms) (−2% … ±0%) | 5.0% |
| ✅ | document | Server CPU | +1% (+5 ms) (−1% … +4%) | 10.0% |
| ✅ | document | Requests in all | 20, unchanged (every run) | any change in every run |
| ✅ | document | Queries in all | 115 → 114, fewer (every run) | +5 queries or +20% in a step, in every run |
| ✅ | dashboard | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs (checked at 20: a blocking regression found, so more pairs could only add detail), alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 161.0.8219.4.
All flows ran: there's no flow coverage for this merge base yet (the warm workflow on the default branch records it).
Base: `02000ef1435f0e180080e9da8a168223a07bbc9d` at merge base `02000ef`; PR: `ddcb92f0b8c45f85fe195754e155b1d1ca7a55a5` at `ddcb92f`. Started with plain commands; the side not being measured was paused.
Server spans: SQLite queries from OpenTelemetry (the app's own OpenTelemetry).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "dashboard" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
The diagnostic runs also recorded CPU profiles (a sample every 250 µs, browser and Node server). A function counts as slower when both PR runs spent more time in it than both base runs, by at least 5 ms and 20%; it explains a CPU result but never decides one. Those runs record coverage too, which keeps V8 from optimizing, so a function's times there are larger than in the timed runs: compare base's with the PR's.
Database queries are counted per flow step from the server spans above (and from Postgres's statement log for a Postgres database); a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
A query is slower when its time per execution is at least 50% longer over the pairs (the interval's lower end) and costs at least 2 ms more per run; that warns, and blocks when Postgres's plan for it has a new full scan.
Took 16 min 57 s · raw samples: `result.json in the pairrun-results artifact`
</details>
