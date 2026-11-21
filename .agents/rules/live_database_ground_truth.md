# Live Database & Ground Truth Freshness Protocol

This rule applies to ALL agents, tools, scripts, and workflows across this system (including Agent CEO, PropertySpy, and related property repositories).

---

## 1. Zero-Tolerance Stale Cache Protocol

Never rely on stale offline database caches, outdated CSV exports, or un-synchronized local files when performing transaction analysis, property valuation, direct mailer generation, or answering user queries:

1. **Mandatory Live Sync Before Generation**:
   - Before generating direct mail CSVs, running portfolio valuation engines, or producing market reports, scripts and agents **MUST ALWAYS** synchronize local databases (`crawler.db`) with the live source of truth.
   - The master live source for landed transactions is the **Manual Transactions Google Sheet** (`1F_ecrYJAM3OPcbyKZmL4utSZjX7I1xb0fnidm5hwyDw`).
   - Call `ManualMatcher.sync_sheet_to_local_cache()` and `ManualMatcher.enrich_database_with_manual_transactions()` to ensure the local SQLite cache mirrors the live Google Sheet down to the latest minute.

2. **No Assumptions on Local Cache Currency**:
   - Do NOT assume that `crawler/crawler.db` or any `.csv` file in `data/` contains the latest transactions.
   - Always verify the maximum contract date against live data sources before quoting metrics, running fallback algorithms, or presenting transaction stats to the user.

3. **Incoming Transaction Alerts (SRI BigData & agentlandedtxn)**:
   - Real-time transaction alert emails from `bigdata@sri.com.sg` (`agentlandedtxn` for landed, `shophouse` for commercial) represent the cutting edge of real estate transaction feeds.
   - When new transaction alerts arrive, verify that they are incorporated into the live Google Sheet tabs and re-synced to local SQLite caches immediately.

---

## 2. Codebase Enforcement Standards

1. **Automated Pre-Run Sync**:
   - All export and generation scripts (such as `crawler/build_enriched_enclave_csvs.py`) must include automated live synchronization with the master Google Sheet as their default first step (unless an explicit `--no-sync` flag is provided for offline testing).

2. **Cross-Repo Applicability**:
   - Any service or repository consuming transaction data (`agentceo`, `propertyspy`, API endpoints, Cloud Run jobs) must pull from the live upstream data source (live Google Sheets, Upstash KV, or freshly synced database), avoiding stale static snapshots.
