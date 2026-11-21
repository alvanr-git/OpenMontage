# PropertyGuru Scraping Proxy Protocol

This rule applies to ALL PropertyGuru scrapers, crawlers, and ingestion pipelines across the ecosystem (primarily `agentceo/crawler/`).

---

## 1. Strict Rotating Residential Proxy Mandate

1. **Rotating Residential Proxy Only**:
   - All PropertyGuru scraping requests and browser sessions **MUST strictly use the rotating residential proxy**.
   - If the rotating residential proxy connection fails, times out, or is unavailable, the scraper must retry via the rotating residential proxy pool or fail closed and log/report the proxy error.

2. **Zero Fallback to Chrome Commercial Proxy**:
   - **NEVER fallback to a Chrome commercial proxy** (or any commercial/datacenter/direct Chrome fallback proxy) under any circumstance.
   - Do not implement or retain fallback chains that switch from the rotating residential proxy to a commercial proxy when errors, blocks, or timeouts occur.
