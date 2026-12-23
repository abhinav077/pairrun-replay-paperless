<!-- pairrun -->
## pairrun · ✅ 25 passed

ℹ️ LCP in "dashboard" fell with run order on PR only (τ −0.55), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ Environment drift: TTFB in "dashboard" fell with run order on both sides (τ −0.53 base, −0.49 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ LCP in "documents" fell with run order on PR only (τ −0.51), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ LCP in "document" fell with run order on PR only (τ −0.53), not on base: likely PR's own behaviour, such as something that grows with each run.

<details><summary>25 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | dashboard | LCP | −2% (−7 ms) (−4% … ±0%) | 5.0% |
| ✅ | dashboard | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | dashboard | FCP | −3% (−2 ms) (−7% … +2%) | 10.0% |
| ✅ | dashboard | TTFB | −4% (±0 ms) (−9% … +2%) | 13.3% |
| ✅ | dashboard | Main-thread CPU | −2% (−6 ms) (−4% … ±0%) | 5.0% |
| ✅ | dashboard | Server CPU | −5% (−9 ms) (−8% … ±0%) | 12.6% |
| ✅ | dashboard | Requests in all | 13, unchanged (every run) | any change in every run |
| ✅ | dashboard | Queries in all | 77, unchanged (every run) | +5 queries or +20% in a step, in every run |
| ✅ | documents | LCP | −1% (−8 ms) (−6% … +2%) | 6.0% |
| ✅ | documents | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | documents | FCP | +2% (+2 ms) (−2% … +7%) | 10.0% |
| ✅ | documents | TTFB | ±0% (±0 ms) (−6% … +12%) | 11.8% |
| ✅ | documents | Main-thread CPU | +1% (+4 ms) (−2% … +3%) | 5.0% |
| ✅ | documents | Server CPU | +1% (+11 ms) (−2% … +4%) | 10.0% |
| ✅ | documents | Requests in all | 66, unchanged (every run) | any change in every run |
| ✅ | documents | Queries in all | 449, unchanged (every run) | +5 queries or +20% in a step, in every run |
| ✅ | document | LCP | −1% (−4 ms) (−6% … +3%) | 10.0% |
| ✅ | document | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | document | FCP | ±0% (±0 ms) (−7% … +3%) | 10.5% |
| ✅ | document | TTFB | −1% (±0 ms) (−9% … +7%) | 15.4% |
| ✅ | document | Main-thread CPU | ±0% (±0 ms) (−3% … +3%) | 5.0% |
| ✅ | document | Server CPU | +2% (+4 ms) (−3% … +5%) | 13.4% |
| ✅ | document | Requests in all | 20, unchanged (every run) | any change in every run |
| ✅ | document | Queries in all | 115, unchanged (every run) | +5 queries or +20% in a step, in every run |
| ✅ | dashboard | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs (checked at 20: every blocking metric decided), alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 161.0.8219.4.
Base: `02000ef1435f0e180080e9da8a168223a07bbc9d` at merge base `02000ef`; PR: `02000ef1435f0e180080e9da8a168223a07bbc9d` at `02000ef`. Started with plain commands; the side not being measured was paused.
Server spans: SQLite queries from OpenTelemetry (the app's own OpenTelemetry).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "dashboard" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
The diagnostic runs also recorded CPU profiles (a sample every 250 µs, browser and Node server). A function counts as slower when both PR runs spent more time in it than both base runs, by at least 5 ms and 20%; it explains a CPU result but never decides one. Those runs record coverage too, which keeps V8 from optimizing, so a function's times there are larger than in the timed runs: compare base's with the PR's.
Database queries are counted per flow step from the server spans above (and from Postgres's statement log for a Postgres database); a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
A query is slower when its time per execution is at least 50% longer over the pairs (the interval's lower end) and costs at least 2 ms more per run; that warns, and blocks when Postgres's plan for it has a new full scan.
Took 14 min 56 s · raw samples: `result.json in the pairrun-results artifact`
</details>
