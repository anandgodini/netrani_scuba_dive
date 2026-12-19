# Redirect Map Summary (`netraniscubadive.in` → `murudeshwarscubadive.in`)

Generated from `site-map-report.md` and `murdeshwar/murudeshwara_scuba/next.config.ts` without modifying any site code, config, or content.

---

## 1. Row Count by `match_type` (67 Total Old Pages)

| `match_type` | Count |
| :--- | ---: |
| exact same path | 27 |
| similar topic, different path | 40 |
| NEW PAGE NEEDED | 0 |

## 2. The 7 Search-Phrase Clusters & Chosen Destinations (40 Posts)

| # | Cluster | Chosen Destination (`murudeshwarscubadive.in`) | Dest. Words | Posts Sent |
| :---: | :--- | :--- | ---: | ---: |
| 1 | Group 1: "murudeshwar scuba dive" / "scuba dive in murdeshwar" | `https://murudeshwarscubadive.in/blog/murudeshwar-scuba-dive-guide` | 1480 | 9 |
| 2 | Group 2: "discover / explore the underwater world of netrani island" | `https://murudeshwarscubadive.in/blog/netrani-scuba-dive-guide` | 2797 | 7 |
| 3 | Group 3: "netrani island scuba diving" / "netrani scuba dive" | `https://murudeshwarscubadive.in/blog/best-scuba-diving-netrani-island` | 1215 | 6 |
| 4 | Group 4: "murudeshwar travel, sightseeing & coastal activities" | `https://murudeshwarscubadive.in/blog/ultimate-murudeshwar-itinerary-guide` | 1353 | 5 |
| 5 | Group 5: "first time scuba diving in murudeshwar" / beginner & non-swimmer diving | `https://murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-first-timer-guide` | 1783 | 5 |
| 6 | Group 6: "best scuba dive in murudeshwar" / choosing scuba packages | `https://murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-packages` | 2322 | 4 |
| 7 | Group 7: "murudeshwar scuba diving from bangalore" / Bangalore to Murudeshwar travel | `https://murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-from-bangalore` | 1064 | 3 |

## 3. `NEW PAGE NEEDED` Rows & Required Topics

- None (`0` rows). `/blog/bulk-booking-scuba-dive-in-murdeshwar` has been mapped directly to `https://murudeshwarscubadive.in/bulk-scuba-booking` (which is being expanded on branch `prep-merge`).

## 4. Destination Pages with Fewer Than 300 Words (Weak Destinations)

| Destination (`murudeshwarscubadive.in`) | Word Count | Old Page(s) Mapped Here |
| :--- | ---: | :--- |
| `https://murudeshwarscubadive.in/bulk-scuba-booking` | 125 (pre-expansion) | `/bulk-scuba-booking`, `/blog/bulk-booking-scuba-dive-in-murdeshwar` |
| `https://murudeshwarscubadive.in/contact` | 131 | `/contact` |
| `https://murudeshwarscubadive.in/gallery` | 272 | `/gallery` |
| `https://murudeshwarscubadive.in/how-to-reach-murudeshwar` | 223 | `/how-to-reach-murudeshwar` |
| `https://murudeshwarscubadive.in/privacy-policy` | 150 | `/privacy-policy` |
| `https://murudeshwarscubadive.in/team` | 128 | `/team` |
| `https://murudeshwarscubadive.in/terms` | 232 | `/terms` |

## 5. Old Pages Below 40% Similarity (Flagged for Review)

| Old Path (`netraniscubadive.in`) | Mapped Destination / Action | Similarity | Reason / Review Note |
| :--- | :--- | ---: | :--- |
| `/blog/bulk-booking-scuba-dive-in-murdeshwar` | `https://murudeshwarscubadive.in/bulk-scuba-booking` | 26% | Mapped directly to the commercial bulk-booking page on murudeshwarscubadive.in (expanded during prep-merge) instead of creating a new blog page |
| `/blog/murudeshwar-railway-station-to-temple-transit-guide` | `https://murudeshwarscubadive.in/blog/murudeshwar-railway-station-to-temple-transit-guide` | 51% | Exact 1:1 path and transit-guide topic match on murudeshwarscubadive.in (overrides Cluster 4 consolidation) |
| `/team` | `https://murudeshwarscubadive.in/team` | 31% | Same team page path, though low text similarity (31%) and thin destination (128 words) |

## 6. Pages Where There Was Uncertainty & Why

1. **`/intro-scuba-diving` (Main Commercial Page):**
   - *Issue:* `murudeshwara_scuba/next.config.ts` permanently redirects `/intro-scuba-diving` to `/#packages` (the homepage). Rules 6 and 7 prohibit redirecting a non-homepage page to the homepage or creating redirect chains.
   - *Decision & Alternative:* Mapped to `https://murudeshwarscubadive.in/netrani-scuba-diving` (`52%` similarity, 1,389 words) as the closest active non-homepage dive-package landing page. If `murudeshwarscubadive.in` will launch a dedicated ₹1,999 Intro Try Dive landing page, remove the `/intro-scuba-diving -> /#packages` redirect in `murudeshwara_scuba` and keep `/intro-scuba-diving` 1:1.

2. **Cluster 4 (`murudeshwar travel, sightseeing & coastal activities` — 5 clustered posts + 1 exact 1:1 override):**
   - *Note:* `/blog/murudeshwar-railway-station-to-temple-transit-guide` has been updated to redirect 1:1 to `https://murudeshwarscubadive.in/blog/murudeshwar-railway-station-to-temple-transit-guide` (`51%`, `exact same path`).
   - *Remaining issue:* Rule 4 sends the remaining 5 Cluster 4 posts to ONE destination page (`/blog/ultimate-murudeshwar-itinerary-guide`), even though 4 of them still have exact-same-path or dedicated 1:1 counterparts on `murudeshwarscubadive.in`:
     - `/blog/murudeshwar-adventure-activities-things-to-do` → `https://murudeshwarscubadive.in/blog/murudeshwar-adventure-activities-things-to-do` (82% exact match)
     - `/blog/best-places-to-visit-near-murudeshwar` → `https://murudeshwarscubadive.in/blog/best-places-to-visit-near-murdeshwar` (83% exact match)
     - `/blog/murudeshwar-temple-travel-guide` → `https://murudeshwarscubadive.in/blog/murudeshwar-temple-travel-guide` (50% exact match)
     - `/blog/murudeshwar-water-sports-guide` → `https://murudeshwarscubadive.in/blog/water-sports-murudeshwar-beach-activities` (52% topic match)
   - *Review Recommendation:* In `redirect-map.csv`, those 5 still follow Rule 4 (`/blog/ultimate-murudeshwar-itinerary-guide`). Keep or split them 1:1 if desired.

3. **Cluster 5 non-swimmers post (`/blog/can-non-swimmers-do-scuba-diving-in-murudeshwar`):**
   - *Issue:* Grouped inside Cluster 5 (sent to `/blog/murudeshwar-scuba-diving-first-timer-guide` under Rule 4, `44%` similarity), even though `murudeshwarscubadive.in` has a dedicated non-swimmers guide at `/blog/scuba-diving-murudeshwar-non-swimmers` (`45%` similarity). Review whether to override Cluster 5 for that single post.

4. **Cluster 7 general transit post (`/blog/bangalore-to-murudeshwar-travel-guide`):**
   - *Issue:* Grouped inside Cluster 7 (sent to `/blog/murudeshwar-scuba-diving-from-bangalore` under Rule 4, `44%` similarity), even though `murudeshwarscubadive.in` has `/blog/bangalore-to-murudeshwar-travel-guide` with a `78%` exact match.

5. **`/blog/bulk-booking-scuba-dive-in-murdeshwar`:**
   - *Resolution:* Mapped to `https://murudeshwarscubadive.in/bulk-scuba-booking` (`similar topic, different path`, `26%` pre-expansion similarity), with `/bulk-scuba-booking` expanded to 400+ words during `prep-merge`.

6. **Age-limit & pricing policy differences across sites:**
   - `/blog/scuba-diving-age-limit` on `netraniscubadive.in` states **10–59 years (60+ prohibited)**, whereas `murudeshwarscubadive.in` currently states **10–60 years** (`Scuba Diving Age Limit: Minimum 10, Maximum 60`) and lists `₹3,500` as the entry price on several pages instead of `₹1,999`. Reconcile policy & pricing copy on `murudeshwarscubadive.in` before flipping redirects.
