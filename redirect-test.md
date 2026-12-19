# Local Redirect Test Report (`redirect-test.md`)

Tested against local production build (`next start -p 3011`) using `curl.exe -sI` with explicit `Host` headers.

## Summary & Failures

- **`Host: netraniscubadive.in`:** **67 / 67 PASS**
- **`Host: www.netraniscubadive.in`:** **67 / 67 PASS**
- **Trailing-slash variants (`/page/` across both hosts, 132 checks):** **132 / 132 PASS** (1 hop)
- **`Host: www.netraniscubadive.in` `/this-page-does-not-exist-test`:** status `404`, Location `(none)`
- **`Host: netraniscubadive.in` `/this-page-does-not-exist-test`:** status `308`, Location `https://www.netraniscubadive.in/this-page-does-not-exist-test` (existing apex->www rule; does not redirect to `murudeshwarscubadive.in`)
- **`Host: localhost` `/`:** status `200`, Location `(none)`
- **`Host: localhost` `/contact`:** status `200`, Location `(none)`
- **`Host: localhost` `/contact/`:** status `308`, Location `/contact`

**Failures:** None (`0`).

## All 67 Paths × Both Hosts (`134` Checks)

| Host | path | status | Location | matches map | hops |
|---|---|---:|---|---|---:|
| `netraniscubadive.in` | `/` | 308 | `https://www.murudeshwarscubadive.in/` | yes | 1 |
| `www.netraniscubadive.in` | `/` | 308 | `https://www.murudeshwarscubadive.in/` | yes | 1 |
| `netraniscubadive.in` | `/blog` | 308 | `https://www.murudeshwarscubadive.in/blog` | yes | 1 |
| `www.netraniscubadive.in` | `/blog` | 308 | `https://www.murudeshwarscubadive.in/blog` | yes | 1 |
| `netraniscubadive.in` | `/blog/bangalore-to-murudeshwar-travel-guide` | 308 | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-from-bangalore` | yes | 1 |
| `www.netraniscubadive.in` | `/blog/bangalore-to-murudeshwar-travel-guide` | 308 | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-from-bangalore` | yes | 1 |
| `netraniscubadive.in` | `/blog/best-places-to-visit-near-murudeshwar` | 308 | `https://www.murudeshwarscubadive.in/blog/ultimate-murudeshwar-itinerary-guide` | yes | 1 |
| `www.netraniscubadive.in` | `/blog/best-places-to-visit-near-murudeshwar` | 308 | `https://www.murudeshwarscubadive.in/blog/ultimate-murudeshwar-itinerary-guide` | yes | 1 |
| `netraniscubadive.in` | `/blog/best-scuba-diving-in-murudeshwar-from-bangalore` | 308 | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-from-bangalore` | yes | 1 |
| `www.netraniscubadive.in` | `/blog/best-scuba-diving-in-murudeshwar-from-bangalore` | 308 | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-from-bangalore` | yes | 1 |
| `netraniscubadive.in` | `/blog/best-scuba-diving-in-murudeshwara` | 308 | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-packages` | yes | 1 |
| `www.netraniscubadive.in` | `/blog/best-scuba-diving-in-murudeshwara` | 308 | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-packages` | yes | 1 |
| `netraniscubadive.in` | `/blog/best-time-scuba-diving-murudeshwar` | 308 | `https://www.murudeshwarscubadive.in/blog/best-time-scuba-diving-murudeshwar` | yes | 1 |
| `www.netraniscubadive.in` | `/blog/best-time-scuba-diving-murudeshwar` | 308 | `https://www.murudeshwarscubadive.in/blog/best-time-scuba-diving-murudeshwar` | yes | 1 |
| `netraniscubadive.in` | `/blog/bulk-booking-scuba-dive-in-murdeshwar` | 308 | `https://www.murudeshwarscubadive.in/bulk-scuba-booking` | yes | 1 |
| `www.netraniscubadive.in` | `/blog/bulk-booking-scuba-dive-in-murdeshwar` | 308 | `https://www.murudeshwarscubadive.in/bulk-scuba-booking` | yes | 1 |
| `netraniscubadive.in` | `/blog/can-non-swimmers-do-scuba-diving-in-murudeshwar` | 308 | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-first-timer-guide` | yes | 1 |
| `www.netraniscubadive.in` | `/blog/can-non-swimmers-do-scuba-diving-in-murudeshwar` | 308 | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-first-timer-guide` | yes | 1 |
| `netraniscubadive.in` | `/blog/discover-underwater-world-netrani-island` | 308 | `https://www.murudeshwarscubadive.in/blog/netrani-scuba-dive-guide` | yes | 1 |
| `www.netraniscubadive.in` | `/blog/discover-underwater-world-netrani-island` | 308 | `https://www.murudeshwarscubadive.in/blog/netrani-scuba-dive-guide` | yes | 1 |
| `netraniscubadive.in` | `/blog/first-time-scuba-diving-in-murudeshwar` | 308 | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-first-timer-guide` | yes | 1 |
| `www.netraniscubadive.in` | `/blog/first-time-scuba-diving-in-murudeshwar` | 308 | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-first-timer-guide` | yes | 1 |
| `netraniscubadive.in` | `/blog/gokarna-to-murudeshwar-travel-guide` | 308 | `https://www.murudeshwarscubadive.in/blog/gokarna-to-murudeshwar-travel-guide` | yes | 1 |
| `www.netraniscubadive.in` | `/blog/gokarna-to-murudeshwar-travel-guide` | 308 | `https://www.murudeshwarscubadive.in/blog/gokarna-to-murudeshwar-travel-guide` | yes | 1 |
| `netraniscubadive.in` | `/blog/how-to-choose-best-murudeshwar-scuba-dive` | 308 | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-packages` | yes | 1 |
| `www.netraniscubadive.in` | `/blog/how-to-choose-best-murudeshwar-scuba-dive` | 308 | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-packages` | yes | 1 |
| `netraniscubadive.in` | `/blog/how-to-choose-right-scuba-diving-experience-murudeshwar` | 308 | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-packages` | yes | 1 |
| `www.netraniscubadive.in` | `/blog/how-to-choose-right-scuba-diving-experience-murudeshwar` | 308 | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-packages` | yes | 1 |
| `netraniscubadive.in` | `/blog/how-to-plan-netrani-island-scuba-diving` | 308 | `https://www.murudeshwarscubadive.in/blog/best-scuba-diving-netrani-island` | yes | 1 |
| `www.netraniscubadive.in` | `/blog/how-to-plan-netrani-island-scuba-diving` | 308 | `https://www.murudeshwarscubadive.in/blog/best-scuba-diving-netrani-island` | yes | 1 |
| `netraniscubadive.in` | `/blog/murdeshwar-scuba-dive-discover-netrani-island` | 308 | `https://www.murudeshwarscubadive.in/blog/netrani-scuba-dive-guide` | yes | 1 |
| `www.netraniscubadive.in` | `/blog/murdeshwar-scuba-dive-discover-netrani-island` | 308 | `https://www.murudeshwarscubadive.in/blog/netrani-scuba-dive-guide` | yes | 1 |
| `netraniscubadive.in` | `/blog/murdeshwar-scuba-dive-netrani-island` | 308 | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-dive-guide` | yes | 1 |
| `www.netraniscubadive.in` | `/blog/murdeshwar-scuba-dive-netrani-island` | 308 | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-dive-guide` | yes | 1 |
| `netraniscubadive.in` | `/blog/murudeshwar-adventure-activities-things-to-do` | 308 | `https://www.murudeshwarscubadive.in/blog/ultimate-murudeshwar-itinerary-guide` | yes | 1 |
| `www.netraniscubadive.in` | `/blog/murudeshwar-adventure-activities-things-to-do` | 308 | `https://www.murudeshwarscubadive.in/blog/ultimate-murudeshwar-itinerary-guide` | yes | 1 |
| `netraniscubadive.in` | `/blog/murudeshwar-boating-price` | 308 | `https://www.murudeshwarscubadive.in/blog/murudeshwar-boating-price` | yes | 1 |
| `www.netraniscubadive.in` | `/blog/murudeshwar-boating-price` | 308 | `https://www.murudeshwarscubadive.in/blog/murudeshwar-boating-price` | yes | 1 |
| `netraniscubadive.in` | `/blog/murudeshwar-railway-station-to-temple-transit-guide` | 308 | `https://www.murudeshwarscubadive.in/blog/murudeshwar-railway-station-to-temple-transit-guide` | yes | 1 |
| `www.netraniscubadive.in` | `/blog/murudeshwar-railway-station-to-temple-transit-guide` | 308 | `https://www.murudeshwarscubadive.in/blog/murudeshwar-railway-station-to-temple-transit-guide` | yes | 1 |
| `netraniscubadive.in` | `/blog/murudeshwar-scuba-dive-booking-guide` | 308 | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-dive-guide` | yes | 1 |
| `www.netraniscubadive.in` | `/blog/murudeshwar-scuba-dive-booking-guide` | 308 | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-dive-guide` | yes | 1 |
| `netraniscubadive.in` | `/blog/murudeshwar-scuba-dive-discover-underwater-world` | 308 | `https://www.murudeshwarscubadive.in/blog/netrani-scuba-dive-guide` | yes | 1 |
| `www.netraniscubadive.in` | `/blog/murudeshwar-scuba-dive-discover-underwater-world` | 308 | `https://www.murudeshwarscubadive.in/blog/netrani-scuba-dive-guide` | yes | 1 |
| `netraniscubadive.in` | `/blog/murudeshwar-scuba-dive-experience-guide` | 308 | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-dive-guide` | yes | 1 |
| `www.netraniscubadive.in` | `/blog/murudeshwar-scuba-dive-experience-guide` | 308 | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-dive-guide` | yes | 1 |
| `netraniscubadive.in` | `/blog/murudeshwar-scuba-dive-near-netrani-island` | 308 | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-dive-guide` | yes | 1 |
| `www.netraniscubadive.in` | `/blog/murudeshwar-scuba-dive-near-netrani-island` | 308 | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-dive-guide` | yes | 1 |
| `netraniscubadive.in` | `/blog/murudeshwar-scuba-diving-complete-guide-netrani-island` | 308 | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-dive-guide` | yes | 1 |
| `www.netraniscubadive.in` | `/blog/murudeshwar-scuba-diving-complete-guide-netrani-island` | 308 | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-dive-guide` | yes | 1 |
| `netraniscubadive.in` | `/blog/murudeshwar-scuba-diving-first-timer-guide` | 308 | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-first-timer-guide` | yes | 1 |
| `www.netraniscubadive.in` | `/blog/murudeshwar-scuba-diving-first-timer-guide` | 308 | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-first-timer-guide` | yes | 1 |
| `netraniscubadive.in` | `/blog/murudeshwar-scuba-diving-from-bangalore` | 308 | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-from-bangalore` | yes | 1 |
| `www.netraniscubadive.in` | `/blog/murudeshwar-scuba-diving-from-bangalore` | 308 | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-from-bangalore` | yes | 1 |
| `netraniscubadive.in` | `/blog/murudeshwar-scuba-diving-packages` | 308 | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-packages` | yes | 1 |
| `www.netraniscubadive.in` | `/blog/murudeshwar-scuba-diving-packages` | 308 | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-packages` | yes | 1 |
| `netraniscubadive.in` | `/blog/murudeshwar-scuba-diving-price-cost` | 308 | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-price-cost` | yes | 1 |
| `www.netraniscubadive.in` | `/blog/murudeshwar-scuba-diving-price-cost` | 308 | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-price-cost` | yes | 1 |
| `netraniscubadive.in` | `/blog/murudeshwar-scuba-diving-safety` | 308 | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-safety` | yes | 1 |
| `www.netraniscubadive.in` | `/blog/murudeshwar-scuba-diving-safety` | 308 | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-safety` | yes | 1 |
| `netraniscubadive.in` | `/blog/murudeshwar-temple-travel-guide` | 308 | `https://www.murudeshwarscubadive.in/blog/ultimate-murudeshwar-itinerary-guide` | yes | 1 |
| `www.netraniscubadive.in` | `/blog/murudeshwar-temple-travel-guide` | 308 | `https://www.murudeshwarscubadive.in/blog/ultimate-murudeshwar-itinerary-guide` | yes | 1 |
| `netraniscubadive.in` | `/blog/murudeshwar-to-netrani-island-distance-boat-journey` | 308 | `https://www.murudeshwarscubadive.in/blog/netrani-island-guide` | yes | 1 |
| `www.netraniscubadive.in` | `/blog/murudeshwar-to-netrani-island-distance-boat-journey` | 308 | `https://www.murudeshwarscubadive.in/blog/netrani-island-guide` | yes | 1 |
| `netraniscubadive.in` | `/blog/murudeshwar-water-sports-guide` | 308 | `https://www.murudeshwarscubadive.in/blog/ultimate-murudeshwar-itinerary-guide` | yes | 1 |
| `www.netraniscubadive.in` | `/blog/murudeshwar-water-sports-guide` | 308 | `https://www.murudeshwarscubadive.in/blog/ultimate-murudeshwar-itinerary-guide` | yes | 1 |
| `netraniscubadive.in` | `/blog/netrani-island-marine-life` | 308 | `https://www.murudeshwarscubadive.in/blog/netrani-island-marine-life` | yes | 1 |
| `www.netraniscubadive.in` | `/blog/netrani-island-marine-life` | 308 | `https://www.murudeshwarscubadive.in/blog/netrani-island-marine-life` | yes | 1 |
| `netraniscubadive.in` | `/blog/netrani-island-scuba-diving` | 308 | `https://www.murudeshwarscubadive.in/blog/best-scuba-diving-netrani-island` | yes | 1 |
| `www.netraniscubadive.in` | `/blog/netrani-island-scuba-diving` | 308 | `https://www.murudeshwarscubadive.in/blog/best-scuba-diving-netrani-island` | yes | 1 |
| `netraniscubadive.in` | `/blog/netrani-island-scuba-diving-adventure-guide` | 308 | `https://www.murudeshwarscubadive.in/blog/best-scuba-diving-netrani-island` | yes | 1 |
| `www.netraniscubadive.in` | `/blog/netrani-island-scuba-diving-adventure-guide` | 308 | `https://www.murudeshwarscubadive.in/blog/best-scuba-diving-netrani-island` | yes | 1 |
| `netraniscubadive.in` | `/blog/netrani-island-scuba-diving-photos-and-videos` | 308 | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-photos-videos` | yes | 1 |
| `www.netraniscubadive.in` | `/blog/netrani-island-scuba-diving-photos-and-videos` | 308 | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-photos-videos` | yes | 1 |
| `netraniscubadive.in` | `/blog/netrani-karnataka-underwater-world` | 308 | `https://www.murudeshwarscubadive.in/blog/netrani-scuba-dive-guide` | yes | 1 |
| `www.netraniscubadive.in` | `/blog/netrani-karnataka-underwater-world` | 308 | `https://www.murudeshwarscubadive.in/blog/netrani-scuba-dive-guide` | yes | 1 |
| `netraniscubadive.in` | `/blog/netrani-scuba-dive` | 308 | `https://www.murudeshwarscubadive.in/blog/best-scuba-diving-netrani-island` | yes | 1 |
| `www.netraniscubadive.in` | `/blog/netrani-scuba-dive` | 308 | `https://www.murudeshwarscubadive.in/blog/best-scuba-diving-netrani-island` | yes | 1 |
| `netraniscubadive.in` | `/blog/netrani-scuba-dive-beyond-the-first-dive` | 308 | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-first-timer-guide` | yes | 1 |
| `www.netraniscubadive.in` | `/blog/netrani-scuba-dive-beyond-the-first-dive` | 308 | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-first-timer-guide` | yes | 1 |
| `netraniscubadive.in` | `/blog/netrani-scuba-dive-explore-underwater-beauty` | 308 | `https://www.murudeshwarscubadive.in/blog/netrani-scuba-dive-guide` | yes | 1 |
| `www.netraniscubadive.in` | `/blog/netrani-scuba-dive-explore-underwater-beauty` | 308 | `https://www.murudeshwarscubadive.in/blog/netrani-scuba-dive-guide` | yes | 1 |
| `netraniscubadive.in` | `/blog/netrani-scuba-dive-underwater-world` | 308 | `https://www.murudeshwarscubadive.in/blog/netrani-scuba-dive-guide` | yes | 1 |
| `www.netraniscubadive.in` | `/blog/netrani-scuba-dive-underwater-world` | 308 | `https://www.murudeshwarscubadive.in/blog/netrani-scuba-dive-guide` | yes | 1 |
| `netraniscubadive.in` | `/blog/netrani-scuba-diving-explore-underwater-world` | 308 | `https://www.murudeshwarscubadive.in/blog/netrani-scuba-dive-guide` | yes | 1 |
| `www.netraniscubadive.in` | `/blog/netrani-scuba-diving-explore-underwater-world` | 308 | `https://www.murudeshwarscubadive.in/blog/netrani-scuba-dive-guide` | yes | 1 |
| `netraniscubadive.in` | `/blog/netrani-scuba-diving-first-underwater-adventure` | 308 | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-first-timer-guide` | yes | 1 |
| `www.netraniscubadive.in` | `/blog/netrani-scuba-diving-first-underwater-adventure` | 308 | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-first-timer-guide` | yes | 1 |
| `netraniscubadive.in` | `/blog/reef-adventures-murudeshwar` | 308 | `https://www.murudeshwarscubadive.in/blog/best-scuba-diving-netrani-island` | yes | 1 |
| `www.netraniscubadive.in` | `/blog/reef-adventures-murudeshwar` | 308 | `https://www.murudeshwarscubadive.in/blog/best-scuba-diving-netrani-island` | yes | 1 |
| `netraniscubadive.in` | `/blog/scuba-dive-in-murdeshwar` | 308 | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-dive-guide` | yes | 1 |
| `www.netraniscubadive.in` | `/blog/scuba-dive-in-murdeshwar` | 308 | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-dive-guide` | yes | 1 |
| `netraniscubadive.in` | `/blog/scuba-dive-in-murdeshwar-netrani-island` | 308 | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-dive-guide` | yes | 1 |
| `www.netraniscubadive.in` | `/blog/scuba-dive-in-murdeshwar-netrani-island` | 308 | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-dive-guide` | yes | 1 |
| `netraniscubadive.in` | `/blog/scuba-dive-in-murudeshwar-guide` | 308 | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-dive-guide` | yes | 1 |
| `www.netraniscubadive.in` | `/blog/scuba-dive-in-murudeshwar-guide` | 308 | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-dive-guide` | yes | 1 |
| `netraniscubadive.in` | `/blog/scuba-diving-age-limit` | 308 | `https://www.murudeshwarscubadive.in/blog/scuba-diving-age-limit` | yes | 1 |
| `www.netraniscubadive.in` | `/blog/scuba-diving-age-limit` | 308 | `https://www.murudeshwarscubadive.in/blog/scuba-diving-age-limit` | yes | 1 |
| `netraniscubadive.in` | `/blog/scuba-diving-in-murudeshwar` | 308 | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-dive-guide` | yes | 1 |
| `www.netraniscubadive.in` | `/blog/scuba-diving-in-murudeshwar` | 308 | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-dive-guide` | yes | 1 |
| `netraniscubadive.in` | `/blog/scuba-diving-karnataka` | 308 | `https://www.murudeshwarscubadive.in/blog/scuba-diving-karnataka` | yes | 1 |
| `www.netraniscubadive.in` | `/blog/scuba-diving-karnataka` | 308 | `https://www.murudeshwarscubadive.in/blog/scuba-diving-karnataka` | yes | 1 |
| `netraniscubadive.in` | `/blog/scuba-diving-murudeshwar-netrani-island-guide` | 308 | `https://www.murudeshwarscubadive.in/blog/best-scuba-diving-netrani-island` | yes | 1 |
| `www.netraniscubadive.in` | `/blog/scuba-diving-murudeshwar-netrani-island-guide` | 308 | `https://www.murudeshwarscubadive.in/blog/best-scuba-diving-netrani-island` | yes | 1 |
| `netraniscubadive.in` | `/blog/scuba-diving-near-udupi` | 308 | `https://www.murudeshwarscubadive.in/blog/scuba-diving-near-udupi` | yes | 1 |
| `www.netraniscubadive.in` | `/blog/scuba-diving-near-udupi` | 308 | `https://www.murudeshwarscubadive.in/blog/scuba-diving-near-udupi` | yes | 1 |
| `netraniscubadive.in` | `/blog/scuba-diving-timings` | 308 | `https://www.murudeshwarscubadive.in/blog/scuba-diving-timings` | yes | 1 |
| `www.netraniscubadive.in` | `/blog/scuba-diving-timings` | 308 | `https://www.murudeshwarscubadive.in/blog/scuba-diving-timings` | yes | 1 |
| `netraniscubadive.in` | `/blog/scuba-diving-vs-snorkelling-netrani-island` | 308 | `https://www.murudeshwarscubadive.in/blog/scuba-diving-vs-snorkelling-netrani-island` | yes | 1 |
| `www.netraniscubadive.in` | `/blog/scuba-diving-vs-snorkelling-netrani-island` | 308 | `https://www.murudeshwarscubadive.in/blog/scuba-diving-vs-snorkelling-netrani-island` | yes | 1 |
| `netraniscubadive.in` | `/blog/scubadive-in-netrani-island` | 308 | `https://www.murudeshwarscubadive.in/blog/best-scuba-diving-netrani-island` | yes | 1 |
| `www.netraniscubadive.in` | `/blog/scubadive-in-netrani-island` | 308 | `https://www.murudeshwarscubadive.in/blog/best-scuba-diving-netrani-island` | yes | 1 |
| `netraniscubadive.in` | `/blog/ultimate-murudeshwar-itinerary-guide` | 308 | `https://www.murudeshwarscubadive.in/blog/ultimate-murudeshwar-itinerary-guide` | yes | 1 |
| `www.netraniscubadive.in` | `/blog/ultimate-murudeshwar-itinerary-guide` | 308 | `https://www.murudeshwarscubadive.in/blog/ultimate-murudeshwar-itinerary-guide` | yes | 1 |
| `netraniscubadive.in` | `/bulk-scuba-booking` | 308 | `https://www.murudeshwarscubadive.in/bulk-scuba-booking` | yes | 1 |
| `www.netraniscubadive.in` | `/bulk-scuba-booking` | 308 | `https://www.murudeshwarscubadive.in/bulk-scuba-booking` | yes | 1 |
| `netraniscubadive.in` | `/contact` | 308 | `https://www.murudeshwarscubadive.in/contact` | yes | 1 |
| `www.netraniscubadive.in` | `/contact` | 308 | `https://www.murudeshwarscubadive.in/contact` | yes | 1 |
| `netraniscubadive.in` | `/gallery` | 308 | `https://www.murudeshwarscubadive.in/gallery` | yes | 1 |
| `www.netraniscubadive.in` | `/gallery` | 308 | `https://www.murudeshwarscubadive.in/gallery` | yes | 1 |
| `netraniscubadive.in` | `/how-to-reach-murudeshwar` | 308 | `https://www.murudeshwarscubadive.in/how-to-reach-murudeshwar` | yes | 1 |
| `www.netraniscubadive.in` | `/how-to-reach-murudeshwar` | 308 | `https://www.murudeshwarscubadive.in/how-to-reach-murudeshwar` | yes | 1 |
| `netraniscubadive.in` | `/intro-scuba-diving` | 308 | `https://www.murudeshwarscubadive.in/netrani-scuba-diving` | yes | 1 |
| `www.netraniscubadive.in` | `/intro-scuba-diving` | 308 | `https://www.murudeshwarscubadive.in/netrani-scuba-diving` | yes | 1 |
| `netraniscubadive.in` | `/netrani-scuba-diving` | 308 | `https://www.murudeshwarscubadive.in/netrani-scuba-diving` | yes | 1 |
| `www.netraniscubadive.in` | `/netrani-scuba-diving` | 308 | `https://www.murudeshwarscubadive.in/netrani-scuba-diving` | yes | 1 |
| `netraniscubadive.in` | `/privacy-policy` | 308 | `https://www.murudeshwarscubadive.in/privacy-policy` | yes | 1 |
| `www.netraniscubadive.in` | `/privacy-policy` | 308 | `https://www.murudeshwarscubadive.in/privacy-policy` | yes | 1 |
| `netraniscubadive.in` | `/scuba-diving-murudeshwar` | 308 | `https://www.murudeshwarscubadive.in/scuba-diving-murudeshwar` | yes | 1 |
| `www.netraniscubadive.in` | `/scuba-diving-murudeshwar` | 308 | `https://www.murudeshwarscubadive.in/scuba-diving-murudeshwar` | yes | 1 |
| `netraniscubadive.in` | `/team` | 308 | `https://www.murudeshwarscubadive.in/team` | yes | 1 |
| `www.netraniscubadive.in` | `/team` | 308 | `https://www.murudeshwarscubadive.in/team` | yes | 1 |
| `netraniscubadive.in` | `/terms` | 308 | `https://www.murudeshwarscubadive.in/terms` | yes | 1 |
| `www.netraniscubadive.in` | `/terms` | 308 | `https://www.murudeshwarscubadive.in/terms` | yes | 1 |
