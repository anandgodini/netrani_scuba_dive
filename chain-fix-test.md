# Legacy Redirect Chain Fix Test (`chain-fix-test.md`)

Tested all `45` legacy redirects in `next.config.ts` locally against `next start -p 3012` with `curl.exe -sI` for both `Host: www.netraniscubadive.in` and `Host: netraniscubadive.in`.

## Summary

- **`Host: www.netraniscubadive.in`:** **45 / 45 PASS**
- **`Host: netraniscubadive.in`:** **45 / 45 PASS**
- **Combined checks:** **90 / 90 PASS**
- **Failures:** **0**

## All 45 Legacy Sources × Both Hosts (`90` Checks)

| Host | source | Location | hops | pass or fail |
|---|---|---|---:|---|
| `www.netraniscubadive.in` | `/scuba-diving` | `https://www.murudeshwarscubadive.in/` | 1 | pass |
| `netraniscubadive.in` | `/scuba-diving` | `https://www.murudeshwarscubadive.in/` | 1 | pass |
| `www.netraniscubadive.in` | `/netrani-island-scuba-diving` | `https://www.murudeshwarscubadive.in/netrani-scuba-diving` | 1 | pass |
| `netraniscubadive.in` | `/netrani-island-scuba-diving` | `https://www.murudeshwarscubadive.in/netrani-scuba-diving` | 1 | pass |
| `www.netraniscubadive.in` | `/beginner-scuba-diving` | `https://www.murudeshwarscubadive.in/netrani-scuba-diving` | 1 | pass |
| `netraniscubadive.in` | `/beginner-scuba-diving` | `https://www.murudeshwarscubadive.in/netrani-scuba-diving` | 1 | pass |
| `www.netraniscubadive.in` | `/scuba-diving-packages` | `https://www.murudeshwarscubadive.in/netrani-scuba-diving` | 1 | pass |
| `netraniscubadive.in` | `/scuba-diving-packages` | `https://www.murudeshwarscubadive.in/netrani-scuba-diving` | 1 | pass |
| `www.netraniscubadive.in` | `/about-us` | `https://www.murudeshwarscubadive.in/team` | 1 | pass |
| `netraniscubadive.in` | `/about-us` | `https://www.murudeshwarscubadive.in/team` | 1 | pass |
| `www.netraniscubadive.in` | `/blog/murudeshwar-trip-from-bangalore` | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-from-bangalore` | 1 | pass |
| `netraniscubadive.in` | `/blog/murudeshwar-trip-from-bangalore` | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-from-bangalore` | 1 | pass |
| `www.netraniscubadive.in` | `/blog/bangalore-to-murudeshwar-by-cab` | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-from-bangalore` | 1 | pass |
| `netraniscubadive.in` | `/blog/bangalore-to-murudeshwar-by-cab` | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-from-bangalore` | 1 | pass |
| `www.netraniscubadive.in` | `/murudeshwar-railway-station-to-temple-taxi` | `https://www.murudeshwarscubadive.in/blog/murudeshwar-railway-station-to-temple-transit-guide` | 1 | pass |
| `netraniscubadive.in` | `/murudeshwar-railway-station-to-temple-taxi` | `https://www.murudeshwarscubadive.in/blog/murudeshwar-railway-station-to-temple-transit-guide` | 1 | pass |
| `www.netraniscubadive.in` | `/blog/scuba-diving-murudeshwar-non-swimmers` | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-first-timer-guide` | 1 | pass |
| `netraniscubadive.in` | `/blog/scuba-diving-murudeshwar-non-swimmers` | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-first-timer-guide` | 1 | pass |
| `www.netraniscubadive.in` | `/blog/murudeshwar-scuba-diving-guide` | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-dive-guide` | 1 | pass |
| `netraniscubadive.in` | `/blog/murudeshwar-scuba-diving-guide` | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-dive-guide` | 1 | pass |
| `www.netraniscubadive.in` | `/blog/murudeshwar-scuba-dive-guide` | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-dive-guide` | 1 | pass |
| `netraniscubadive.in` | `/blog/murudeshwar-scuba-dive-guide` | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-dive-guide` | 1 | pass |
| `www.netraniscubadive.in` | `/blog/scuba-diving-murudeshwar-guide` | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-dive-guide` | 1 | pass |
| `netraniscubadive.in` | `/blog/scuba-diving-murudeshwar-guide` | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-dive-guide` | 1 | pass |
| `www.netraniscubadive.in` | `/blog/scuba-diving-in-murudeshwar-guide` | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-dive-guide` | 1 | pass |
| `netraniscubadive.in` | `/blog/scuba-diving-in-murudeshwar-guide` | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-dive-guide` | 1 | pass |
| `www.netraniscubadive.in` | `/blog/scuba-murudeshwar-guide` | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-dive-guide` | 1 | pass |
| `netraniscubadive.in` | `/blog/scuba-murudeshwar-guide` | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-dive-guide` | 1 | pass |
| `www.netraniscubadive.in` | `/blog/deep-blue-karnataka` | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-dive-guide` | 1 | pass |
| `netraniscubadive.in` | `/blog/deep-blue-karnataka` | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-dive-guide` | 1 | pass |
| `www.netraniscubadive.in` | `/blog/netrani-scuba-diving-complete-guide` | `https://www.murudeshwarscubadive.in/blog/best-scuba-diving-netrani-island` | 1 | pass |
| `netraniscubadive.in` | `/blog/netrani-scuba-diving-complete-guide` | `https://www.murudeshwarscubadive.in/blog/best-scuba-diving-netrani-island` | 1 | pass |
| `www.netraniscubadive.in` | `/blog/netrani-scuba-dive-experience-guide` | `https://www.murudeshwarscubadive.in/blog/best-scuba-diving-netrani-island` | 1 | pass |
| `netraniscubadive.in` | `/blog/netrani-scuba-dive-experience-guide` | `https://www.murudeshwarscubadive.in/blog/best-scuba-diving-netrani-island` | 1 | pass |
| `www.netraniscubadive.in` | `/blog/netrani-island-guide` | `https://www.murudeshwarscubadive.in/blog/best-scuba-diving-netrani-island` | 1 | pass |
| `netraniscubadive.in` | `/blog/netrani-island-guide` | `https://www.murudeshwarscubadive.in/blog/best-scuba-diving-netrani-island` | 1 | pass |
| `www.netraniscubadive.in` | `/blog/scuba-diving-booking-murudeshwar` | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-dive-guide` | 1 | pass |
| `netraniscubadive.in` | `/blog/scuba-diving-booking-murudeshwar` | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-dive-guide` | 1 | pass |
| `www.netraniscubadive.in` | `/blog/netrani-island-scuba-diving-booking-guide` | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-dive-guide` | 1 | pass |
| `netraniscubadive.in` | `/blog/netrani-island-scuba-diving-booking-guide` | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-dive-guide` | 1 | pass |
| `www.netraniscubadive.in` | `/blog/netrani-island-scuba-diving-booking-how-to-book` | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-dive-guide` | 1 | pass |
| `netraniscubadive.in` | `/blog/netrani-island-scuba-diving-booking-how-to-book` | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-dive-guide` | 1 | pass |
| `www.netraniscubadive.in` | `/blog/netrani-island-scuba-diving-booking-complete-guide` | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-dive-guide` | 1 | pass |
| `netraniscubadive.in` | `/blog/netrani-island-scuba-diving-booking-complete-guide` | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-dive-guide` | 1 | pass |
| `www.netraniscubadive.in` | `/blog/best-scuba-dive-in-murudeshwar-netrani-island` | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-packages` | 1 | pass |
| `netraniscubadive.in` | `/blog/best-scuba-dive-in-murudeshwar-netrani-island` | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-packages` | 1 | pass |
| `www.netraniscubadive.in` | `/blog/best-scuba-dive-in-netrani-island-explorer-guide` | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-packages` | 1 | pass |
| `netraniscubadive.in` | `/blog/best-scuba-dive-in-netrani-island-explorer-guide` | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-packages` | 1 | pass |
| `www.netraniscubadive.in` | `/blog/how-to-choose-the-best-scuba-diving-in-murudeshwar` | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-packages` | 1 | pass |
| `netraniscubadive.in` | `/blog/how-to-choose-the-best-scuba-diving-in-murudeshwar` | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-packages` | 1 | pass |
| `www.netraniscubadive.in` | `/blog/best-scuba-diving-netrani-island` | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-packages` | 1 | pass |
| `netraniscubadive.in` | `/blog/best-scuba-diving-netrani-island` | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-packages` | 1 | pass |
| `www.netraniscubadive.in` | `/blog/best-scuba-dive-in-murudeshwar` | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-packages` | 1 | pass |
| `netraniscubadive.in` | `/blog/best-scuba-dive-in-murudeshwar` | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-packages` | 1 | pass |
| `www.netraniscubadive.in` | `/blog/netrani-scuba-diving-timings-schedule-guide` | `https://www.murudeshwarscubadive.in/blog/scuba-diving-timings` | 1 | pass |
| `netraniscubadive.in` | `/blog/netrani-scuba-diving-timings-schedule-guide` | `https://www.murudeshwarscubadive.in/blog/scuba-diving-timings` | 1 | pass |
| `www.netraniscubadive.in` | `/blog/best-time-scuba-diving-netrani-island` | `https://www.murudeshwarscubadive.in/blog/best-time-scuba-diving-murudeshwar` | 1 | pass |
| `netraniscubadive.in` | `/blog/best-time-scuba-diving-netrani-island` | `https://www.murudeshwarscubadive.in/blog/best-time-scuba-diving-murudeshwar` | 1 | pass |
| `www.netraniscubadive.in` | `/blog/murudeshwar-scuba-dive-packages-guide` | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-packages` | 1 | pass |
| `netraniscubadive.in` | `/blog/murudeshwar-scuba-dive-packages-guide` | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-packages` | 1 | pass |
| `www.netraniscubadive.in` | `/blog/murudeshwar-scuba-diving-packages-prices` | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-packages` | 1 | pass |
| `netraniscubadive.in` | `/blog/murudeshwar-scuba-diving-packages-prices` | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-packages` | 1 | pass |
| `www.netraniscubadive.in` | `/blog/scuba-diving-packages-murudeshwar` | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-packages` | 1 | pass |
| `netraniscubadive.in` | `/blog/scuba-diving-packages-murudeshwar` | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-packages` | 1 | pass |
| `www.netraniscubadive.in` | `/blog/beginner-scuba-diving-guide` | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-first-timer-guide` | 1 | pass |
| `netraniscubadive.in` | `/blog/beginner-scuba-diving-guide` | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-first-timer-guide` | 1 | pass |
| `www.netraniscubadive.in` | `/blog/netrani-scuba-dive-first-time-guide` | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-first-timer-guide` | 1 | pass |
| `netraniscubadive.in` | `/blog/netrani-scuba-dive-first-time-guide` | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-first-timer-guide` | 1 | pass |
| `www.netraniscubadive.in` | `/blog/murudeshwar-scuba-dive-for-beginners` | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-first-timer-guide` | 1 | pass |
| `netraniscubadive.in` | `/blog/murudeshwar-scuba-dive-for-beginners` | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-first-timer-guide` | 1 | pass |
| `www.netraniscubadive.in` | `/blog/murudeshwar-scuba-dive-price-guide` | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-price-cost` | 1 | pass |
| `netraniscubadive.in` | `/blog/murudeshwar-scuba-dive-price-guide` | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-price-cost` | 1 | pass |
| `www.netraniscubadive.in` | `/blog/affordable-murudeshwar-scuba-dive` | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-price-cost` | 1 | pass |
| `netraniscubadive.in` | `/blog/affordable-murudeshwar-scuba-dive` | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-price-cost` | 1 | pass |
| `www.netraniscubadive.in` | `/blog/murudeshwar-scuba-diving-photos-videos` | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-photos-videos` | 1 | pass |
| `netraniscubadive.in` | `/blog/murudeshwar-scuba-diving-photos-videos` | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-photos-videos` | 1 | pass |
| `www.netraniscubadive.in` | `/blog/murudeshwar-to-netrani-island` | `https://www.murudeshwarscubadive.in/blog/netrani-island-guide` | 1 | pass |
| `netraniscubadive.in` | `/blog/murudeshwar-to-netrani-island` | `https://www.murudeshwarscubadive.in/blog/netrani-island-guide` | 1 | pass |
| `www.netraniscubadive.in` | `/blog/water-sports-murudeshwar` | `https://www.murudeshwarscubadive.in/blog/ultimate-murudeshwar-itinerary-guide` | 1 | pass |
| `netraniscubadive.in` | `/blog/water-sports-murudeshwar` | `https://www.murudeshwarscubadive.in/blog/ultimate-murudeshwar-itinerary-guide` | 1 | pass |
| `www.netraniscubadive.in` | `/blog/water-sports-murudeshwar-beach-activities` | `https://www.murudeshwarscubadive.in/blog/ultimate-murudeshwar-itinerary-guide` | 1 | pass |
| `netraniscubadive.in` | `/blog/water-sports-murudeshwar-beach-activities` | `https://www.murudeshwarscubadive.in/blog/ultimate-murudeshwar-itinerary-guide` | 1 | pass |
| `www.netraniscubadive.in` | `/blog/gandhada-gudi-netrani-scuba-diving-puneeth-rajkumar` | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-dive-guide` | 1 | pass |
| `netraniscubadive.in` | `/blog/gandhada-gudi-netrani-scuba-diving-puneeth-rajkumar` | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-dive-guide` | 1 | pass |
| `www.netraniscubadive.in` | `/blog/scuba-diving-near-gokarna` | `https://www.murudeshwarscubadive.in/blog/gokarna-to-murudeshwar-travel-guide` | 1 | pass |
| `netraniscubadive.in` | `/blog/scuba-diving-near-gokarna` | `https://www.murudeshwarscubadive.in/blog/gokarna-to-murudeshwar-travel-guide` | 1 | pass |
| `www.netraniscubadive.in` | `/blog/scuba-spirit-murudeshwar` | `https://www.murudeshwarscubadive.in/blog/best-scuba-diving-netrani-island` | 1 | pass |
| `netraniscubadive.in` | `/blog/scuba-spirit-murudeshwar` | `https://www.murudeshwarscubadive.in/blog/best-scuba-diving-netrani-island` | 1 | pass |
| `www.netraniscubadive.in` | `/blog/murudeshwar-scuba-diving-operator` | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-dive-guide` | 1 | pass |
| `netraniscubadive.in` | `/blog/murudeshwar-scuba-diving-operator` | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-dive-guide` | 1 | pass |
