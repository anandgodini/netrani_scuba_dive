# Old Site Config & Redirect Conflict Report (`old-site-config-report.md`)

Audit of `netrani_scuba_dive` (`https://www.netraniscubadive.in`) prior to adding merge redirects.

---

## 1. Current Configuration Snapshot

| Item | Current Value / Status |
| :--- | :--- |
| **`next.config.ts`** | `compress: true`; `images` (`avif`/`webp`, custom `deviceSizes`/`imageSizes`, `minimumCacheTTL: 2592000`); global security `headers()` on `/(.*)`; `46` `redirects()` entries; **`rewrites`**: none; **`trailingSlash`**: not set (defaults to `false`); **`basePath`**: not set |
| **Middleware / Proxy** | None (`src/middleware.ts`, `middleware.ts`, `src/proxy.ts`, `proxy.ts` do not exist) |
| **`vercel.json`** | Not present |
| **Code-level `redirect()` / `permanentRedirect()`** | None (`0` occurrences in `src/`) |
| **`noindex` directives** | None (`0` occurrences of `noindex` or `robots:` metadata blocking pages in `src/`) |
| **`src/app/sitemap.ts`** | `65` URLs on `https://www.netraniscubadive.in` (`12` static routes + `53` blog posts) |
| **`src/app/robots.ts`** | `allow: "/"`, `disallow: ["/api/"]` for `*` and AI/search bots (`GPTBot`, `ChatGPT-User`, `Google-Extended`, `PerplexityBot`, `ClaudeBot`, `Applebot-Extended`, `Amazonbot`, `cohere-ai`, `CCBot`, `Googlebot`, `Bingbot`); `sitemap: "https://www.netraniscubadive.in/sitemap.xml"`. Nothing blocks any of the 67 pages. |

### Why `trailingSlash` Matters for 1-Hop Redirects
- `trailingSlash` is unset (`false`). By default in Next.js (`node_modules/next/dist/lib/load-custom-routes.js`), Next.js runs `redirects.unshift({ source: "/:path+/", destination: "/:path+", permanent: true })` **before** custom `redirects()`.
- Without handling this, requesting `/contact/` would trigger `308 /contact/` -> `/contact` **first**, creating a 2-hop chain before reaching `https://www.murudeshwarscubadive.in/contact`.
- Setting `skipTrailingSlashRedirect: true` in `next.config.ts`, generating both `/page` and `/page/` entries in `src/data/merge-redirects.ts`, and placing `{ source: "/:path+/", destination: "/:path+", permanent: true }` after the merge + apex redirects ensures both `/page` and `/page/` redirect in **1 hop** on `netraniscubadive.in` and `www.netraniscubadive.in` while keeping trailing-slash normalization for other hosts/routes.

---

## 2. Existing Redirects (`46` Total in `next.config.ts`)

### A. Host Canonicalization Redirect (`1` entry — **DIRECT CONFLICT**)
- `source: "/:path*"`, `has: [{ type: "host", value: "netraniscubadive.in" }]` -> `"https://www.netraniscubadive.in/:path*"` (`permanent: true`).
- **Conflict with `redirect-map.csv`:** If kept at index 0 before the 67 merge redirects, every `https://netraniscubadive.in/<old_path>` request hits this rule first and redirects to `https://www.netraniscubadive.in/<old_path>` (extra hop instead of 1-hop direct redirect to `https://www.murudeshwarscubadive.in/...`). This apex redirect + trailing-slash stripping + legacy redirects also explains Search Console `"Page with redirect"` / `"Redirect error"` observations on old URLs/hosts.
- **Resolution:** Place `mergeRedirects` **before** this rule so all 67 URLs (and trailing-slash variants) on `netraniscubadive.in` redirect directly in 1 hop to `https://www.murudeshwarscubadive.in/...`. Keep this rule **after** `mergeRedirects` for unlisted paths (preserving today's apex -> `www` behavior for `/sitemap.xml`, `/robots.txt`, and 404 URLs).

### B. Legacy Internal Redirects (`45` entries — `0` source conflicts; `2-hop chain` flagged)
- **Source collisions with `redirect-map.csv`:** **`0`** (none of the 45 `source` paths are in `redirect-map.csv`).
- **Chain note (`0` loops):** All `45` existing redirects point `destination` to one of the `67` `old_path` values in `redirect-map.csv` (see full list below). Any visitor hitting one of these 45 older legacy slugs will hop `legacy_source -> old_path -> https://www.murudeshwarscubadive.in/...` (2 hops, 0 loops). Kept intact per `"Do not remove unrelated redirects"`.

1. `/scuba-diving` -> `/` (`permanent: true`)
2. `/netrani-island-scuba-diving` -> `/netrani-scuba-diving` (`permanent: true`)
3. `/beginner-scuba-diving` -> `/intro-scuba-diving` (`permanent: true`)
4. `/scuba-diving-packages` -> `/netrani-scuba-diving` (`permanent: true`)
5. `/about-us` -> `/team` (`permanent: true`)
6. `/blog/murudeshwar-trip-from-bangalore` -> `/blog/bangalore-to-murudeshwar-travel-guide` (`permanent: true`)
7. `/blog/bangalore-to-murudeshwar-by-cab` -> `/blog/bangalore-to-murudeshwar-travel-guide` (`permanent: true`)
8. `/murudeshwar-railway-station-to-temple-taxi` -> `/blog/murudeshwar-railway-station-to-temple-transit-guide` (`permanent: true`)
9. `/blog/scuba-diving-murudeshwar-non-swimmers` -> `/blog/can-non-swimmers-do-scuba-diving-in-murudeshwar` (`permanent: true`)
10. `/blog/murudeshwar-scuba-diving-guide` -> `/blog/murudeshwar-scuba-diving-complete-guide-netrani-island` (`permanent: true`)
11. `/blog/murudeshwar-scuba-dive-guide` -> `/blog/murudeshwar-scuba-diving-complete-guide-netrani-island` (`permanent: true`)
12. `/blog/scuba-diving-murudeshwar-guide` -> `/blog/murudeshwar-scuba-diving-complete-guide-netrani-island` (`permanent: true`)
13. `/blog/scuba-diving-in-murudeshwar-guide` -> `/blog/murudeshwar-scuba-diving-complete-guide-netrani-island` (`permanent: true`)
14. `/blog/scuba-murudeshwar-guide` -> `/blog/murudeshwar-scuba-diving-complete-guide-netrani-island` (`permanent: true`)
15. `/blog/deep-blue-karnataka` -> `/blog/murudeshwar-scuba-diving-complete-guide-netrani-island` (`permanent: true`)
16. `/blog/netrani-scuba-diving-complete-guide` -> `/blog/netrani-island-scuba-diving` (`permanent: true`)
17. `/blog/netrani-scuba-dive-experience-guide` -> `/blog/netrani-island-scuba-diving` (`permanent: true`)
18. `/blog/netrani-island-guide` -> `/blog/netrani-island-scuba-diving` (`permanent: true`)
19. `/blog/scuba-diving-booking-murudeshwar` -> `/blog/murudeshwar-scuba-dive-booking-guide` (`permanent: true`)
20. `/blog/netrani-island-scuba-diving-booking-guide` -> `/blog/murudeshwar-scuba-dive-booking-guide` (`permanent: true`)
21. `/blog/netrani-island-scuba-diving-booking-how-to-book` -> `/blog/murudeshwar-scuba-dive-booking-guide` (`permanent: true`)
22. `/blog/netrani-island-scuba-diving-booking-complete-guide` -> `/blog/murudeshwar-scuba-dive-booking-guide` (`permanent: true`)
23. `/blog/best-scuba-dive-in-murudeshwar-netrani-island` -> `/blog/best-scuba-diving-in-murudeshwara` (`permanent: true`)
24. `/blog/best-scuba-dive-in-netrani-island-explorer-guide` -> `/blog/best-scuba-diving-in-murudeshwara` (`permanent: true`)
25. `/blog/how-to-choose-the-best-scuba-diving-in-murudeshwar` -> `/blog/best-scuba-diving-in-murudeshwara` (`permanent: true`)
26. `/blog/best-scuba-diving-netrani-island` -> `/blog/best-scuba-diving-in-murudeshwara` (`permanent: true`)
27. `/blog/best-scuba-dive-in-murudeshwar` -> `/blog/best-scuba-diving-in-murudeshwara` (`permanent: true`)
28. `/blog/netrani-scuba-diving-timings-schedule-guide` -> `/blog/scuba-diving-timings` (`permanent: true`)
29. `/blog/best-time-scuba-diving-netrani-island` -> `/blog/best-time-scuba-diving-murudeshwar` (`permanent: true`)
30. `/blog/murudeshwar-scuba-dive-packages-guide` -> `/blog/murudeshwar-scuba-diving-packages` (`permanent: true`)
31. `/blog/murudeshwar-scuba-diving-packages-prices` -> `/blog/murudeshwar-scuba-diving-packages` (`permanent: true`)
32. `/blog/scuba-diving-packages-murudeshwar` -> `/blog/murudeshwar-scuba-diving-packages` (`permanent: true`)
33. `/blog/beginner-scuba-diving-guide` -> `/blog/murudeshwar-scuba-diving-first-timer-guide` (`permanent: true`)
34. `/blog/netrani-scuba-dive-first-time-guide` -> `/blog/murudeshwar-scuba-diving-first-timer-guide` (`permanent: true`)
35. `/blog/murudeshwar-scuba-dive-for-beginners` -> `/blog/murudeshwar-scuba-diving-first-timer-guide` (`permanent: true`)
36. `/blog/murudeshwar-scuba-dive-price-guide` -> `/blog/murudeshwar-scuba-diving-price-cost` (`permanent: true`)
37. `/blog/affordable-murudeshwar-scuba-dive` -> `/blog/murudeshwar-scuba-diving-price-cost` (`permanent: true`)
38. `/blog/murudeshwar-scuba-diving-photos-videos` -> `/blog/netrani-island-scuba-diving-photos-and-videos` (`permanent: true`)
39. `/blog/murudeshwar-to-netrani-island` -> `/blog/murudeshwar-to-netrani-island-distance-boat-journey` (`permanent: true`)
40. `/blog/water-sports-murudeshwar` -> `/blog/murudeshwar-water-sports-guide` (`permanent: true`)
41. `/blog/water-sports-murudeshwar-beach-activities` -> `/blog/murudeshwar-water-sports-guide` (`permanent: true`)
42. `/blog/gandhada-gudi-netrani-scuba-diving-puneeth-rajkumar` -> `/blog/scuba-dive-in-murdeshwar` (`permanent: true`)
43. `/blog/scuba-diving-near-gokarna` -> `/blog/gokarna-to-murudeshwar-travel-guide` (`permanent: true`)
44. `/blog/scuba-spirit-murudeshwar` -> `/blog/netrani-island-scuba-diving` (`permanent: true`)
45. `/blog/murudeshwar-scuba-diving-operator` -> `/blog/murudeshwar-scuba-diving-complete-guide-netrani-island` (`permanent: true`)
