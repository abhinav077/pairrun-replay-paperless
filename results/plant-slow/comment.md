<!-- pairrun -->
## pairrun · ⛔ 3 regressions · ✅ 22 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⛔ | dashboard | LCP | 384 ms | 800 ms | +107% (+412 ms) (+102% … +110%) | Regression |
| ⛔ | documents | LCP | 800 ms | 1,210 ms | +51% (+408 ms) (+48% … +55%) | Regression |
| ⛔ | document | LCP | 630 ms | 1,008 ms | +62% (+389 ms) (+58% … +66%) | Regression |

📍 **dashboard** · LCP +107% (+412 ms) (+102% … +110%) → `src/documents/views.py:4310` *(in your diff)*, near line 4309
📍 **documents** · LCP +51% (+408 ms) (+48% … +55%) → `src/documents/views.py:4310` *(in your diff)*, near line 4309
📍 **document** · LCP +62% (+389 ms) (+58% … +66%) → `src/documents/views.py:4310` *(in your diff)*, near line 4309

🖼️ **dashboard:** LCP element `div.row.pt-3 > div.col-md.text-truncate > h3.d-flex.align-items-center > span.page-subtitle.h6` (the same on base)

🖼️ **documents:** LCP element `div.col.p-2 > div.card.h-100 > div.border-bottom.doc-img-container > img.card-img.doc-img` · `/api/documents/3/thumb/` (base: `div.col.p-2 > div.card.h-100 > div.border-bottom.doc-img-container > img.card-img.doc-img` · `/api/documents/3/thumb/`)

🖼️ **document:** LCP element `div.row > div.col-md-6.col-xl-7 > div.thumb-preview.position-absolute > img.mx-auto` · `/api/documents/20/thumb/` (base: `div.row > div.col-md-6.col-xl-7 > div.thumb-preview.position-absolute > img.mx-auto` · `/api/documents/20/thumb/`)

🐢 **dashboard** · slower on the server: `GET /^api/ui_settings/` (`UiSettingsView.get`, `src/documents/views.py:4309`) 14 ms → 428 ms

🐢 **documents** · slower on the server: `GET /^api/ui_settings/` (`UiSettingsView.get`, `src/documents/views.py:4309`) 14 ms → 428 ms

🐢 **documents** · slower on the server: `GET /^api/storage_paths/$` (`StoragePathViewSet`, `src/documents/views.py:4226`) 76 ms → 93 ms

🐢 **document** · slower on the server: `GET /^api/ui_settings/` (`UiSettingsView.get`, `src/documents/views.py:4309`) 14 ms → 428 ms

🐢 **document** · slower on the server: `GET /^api/documents/(?P<pk>[^/.]+)/metadata/$` (`DocumentViewSet.metadata`, `src/documents/views.py:1488`) 58 ms → 77 ms

🐢 **document** · slower on the server: `GET /^api/documents/$` (`UnifiedSearchViewSet.list`, `src/documents/views.py:2679`) 74 ms → 91 ms

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | dashboard | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | dashboard | FCP | ±0% (±0 ms) (−4% … +3%) | 10.0% |
| ✅ | dashboard | TTFB | +4% (+1 ms) (±0% … +10%) | 10.0% |
| 🟢 | dashboard | Main-thread CPU | −9% (−35 ms) (−10% … −8%) | 5.0% |
| ✅ | dashboard | Server CPU | −4% (−10 ms) (−6% … −2%) | 10.0% |
| ✅ | dashboard | Requests in all | 13, unchanged (every run) | any change in every run |
| ✅ | dashboard | Queries in all | 77, unchanged (every run) | +5 queries or +20% in a step, in every run |
| ✅ | documents | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | documents | FCP | −2% (−2 ms) (−5% … +2%) | 10.0% |
| ✅ | documents | TTFB | −3% (±0 ms) (−9% … +3%) | 10.4% |
| ✅ | documents | Main-thread CPU | −1% (−6 ms) (−2% … +1%) | 5.0% |
| ✅ | documents | Server CPU | ±0% (+5 ms) (−1% … +2%) | 10.0% |
| ✅ | documents | Requests in all | 66, unchanged (every run) | any change in every run |
| ✅ | documents | Queries in all | 449, unchanged (every run) | +5 queries or +20% in a step, in every run |
| ✅ | document | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | document | FCP | ±0% (±0 ms) (−4% … +4%) | 10.0% |
| ✅ | document | TTFB | ±0% (±0 ms) (−4% … +5%) | 10.0% |
| 🟢 | document | Main-thread CPU | −8% (−45 ms) (−9% … −7%) | 5.0% |
| ✅ | document | Server CPU | ±0% (±0 ms) (−3% … +4%) | 10.0% |
| ✅ | document | Requests in all | 20, unchanged (every run) | any change in every run |
| ✅ | document | Queries in all | 115, unchanged (every run) | +5 queries or +20% in a step, in every run |
| ✅ | dashboard | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>Screenshots of the slower flows</summary>

In the results folder, next to result.json:

- dashboard · open: base `diagnostics/dashboard-base-126.step-1.png`, PR `diagnostics/dashboard-pr-127.step-1.png`
- documents · open: base `diagnostics/documents-base-130.step-1.png`, PR `diagnostics/documents-pr-131.step-1.png`
- document · open: base `diagnostics/document-base-134.step-1.png`, PR `diagnostics/document-pr-135.step-1.png`
</details>

<details><summary>How this was measured</summary>

20 pairs (checked at 20: every blocking metric decided), alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 161.0.8219.4.
All flows ran: there's no flow coverage for this merge base yet (the warm workflow on the default branch records it).
Base: `02000ef1435f0e180080e9da8a168223a07bbc9d` at merge base `02000ef`; PR: `d960ba43a574ddade3f34ede3607759fbbb42a39` at `d960ba4`. Started with plain commands; the side not being measured was paused.
Server spans: SQLite queries from OpenTelemetry (the app's own OpenTelemetry).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "dashboard" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
The diagnostic runs also recorded CPU profiles (a sample every 250 µs, browser and Node server). A function counts as slower when both PR runs spent more time in it than both base runs, by at least 5 ms and 20%; it explains a CPU result but never decides one. Those runs record coverage too, which keeps V8 from optimizing, so a function's times there are larger than in the timed runs: compare base's with the PR's.
Database queries are counted per flow step from the server spans above (and from Postgres's statement log for a Postgres database); a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
A query is slower when its time per execution is at least 50% longer over the pairs (the interval's lower end) and costs at least 2 ms more per run; that warns, and blocks when Postgres's plan for it has a new full scan.
Took 17 min 46 s · raw samples: `result.json in the pairrun-results artifact`
</details>
