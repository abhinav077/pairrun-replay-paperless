<!-- pairrun -->
## pairrun · ❔ 2 inconclusive · ✅ 23 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | documents | TTFB | 11 ms | 12 ms | +5% (+1 ms) (−3% … +14%) | Inconclusive |
| ❔ | document | Server CPU | 340 ms | 340 ms | +1% (+5 ms) (±0% … +11%) | Inconclusive |

🐢 **documents** · slower on the server: `GET /^api/correspondents/$` (`CorrespondentViewSet.list`, `src/documents/views.py:586`) 63 ms → 78 ms

🐢 **document** · slower on the server: `GET /^api/workflows/$` (`WorkflowViewSet`, `src/documents/views.py:5457`) 49 ms → 61 ms

<details><summary>23 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | dashboard | LCP | +1% (+2 ms) (−1% … +2%) | 5.0% |
| ✅ | dashboard | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | dashboard | FCP | −2% (−2 ms) (−5% … +2%) | 10.0% |
| ✅ | dashboard | TTFB | +2% (±0 ms) (−2% … +9%) | 10.0% |
| ✅ | dashboard | Main-thread CPU | ±0% (±0 ms) (−1% … +2%) | 5.0% |
| ✅ | dashboard | Server CPU | ±0% (±0 ms) (−7% … +5%) | 10.9% |
| ✅ | dashboard | Requests in all | 13, unchanged (every run) | any change in every run |
| ✅ | dashboard | Queries in all | 77, unchanged (every run) | +5 queries or +20% in a step, in every run |
| ✅ | documents | LCP | +2% (+12 ms) (±0% … +4%) | 5.0% |
| ✅ | documents | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | documents | FCP | −2% (−2 ms) (−5% … ±0%) | 10.0% |
| ✅ | documents | Main-thread CPU | ±0% (+2 ms) (−1% … +1%) | 5.0% |
| ✅ | documents | Server CPU | −1% (−10 ms) (−3% … +1%) | 10.0% |
| ✅ | documents | Requests in all | 66, unchanged (every run) | any change in every run |
| ✅ | documents | Queries in all | 449, unchanged (every run) | +5 queries or +20% in a step, in every run |
| ✅ | document | LCP | +1% (+4 ms) (−3% … +6%) | 7.5% |
| ✅ | document | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | document | FCP | +5% (+4 ms) (±0% … +7%) | 10.0% |
| ✅ | document | TTFB | ±0% (±0 ms) (−3% … +2%) | 10.0% |
| ✅ | document | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | document | Requests in all | 20, unchanged (every run) | any change in every run |
| ✅ | document | Queries in all | 115, unchanged (every run) | +5 queries or +20% in a step, in every run |
| ✅ | dashboard | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs (checked at 20: every blocking metric decided), alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, INTEL(R) XEON(R) PLATINUM 8573C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 161.0.8219.4.
All flows ran: there's no flow coverage for this merge base yet (the warm workflow on the default branch records it).
Base: `5870709dea5e6252a60c83bc68c9c94d4121ad0a` at merge base `5870709`; PR: `1672f51c4d23c4b344e92650b5b986ad714fedf2` at `1672f51`. Started with plain commands; the side not being measured was paused.
Server spans: SQLite queries from OpenTelemetry (the app's own OpenTelemetry).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "dashboard" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
The diagnostic runs also recorded CPU profiles (a sample every 250 µs, browser and Node server). A function counts as slower when both PR runs spent more time in it than both base runs, by at least 5 ms and 20%; it explains a CPU result but never decides one. Those runs record coverage too, which keeps V8 from optimizing, so a function's times there are larger than in the timed runs: compare base's with the PR's.
Database queries are counted per flow step from the server spans above (and from Postgres's statement log for a Postgres database); a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
A query is slower when its time per execution is at least 50% longer over the pairs (the interval's lower end) and costs at least 2 ms more per run; that warns, and blocks when Postgres's plan for it has a new full scan.
Took 16 min 21 s · raw samples: `result.json in the pairrun-results artifact`
</details>
