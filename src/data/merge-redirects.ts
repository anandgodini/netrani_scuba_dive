import type { NextConfig } from "next";

/**
 * Exact 67 [old_path, new_url] entries copied from redirect-map.csv.
 */
export const MERGE_REDIRECT_MAP: ReadonlyArray<readonly [string, string]> = [
  ["/", "https://www.murudeshwarscubadive.in/"],
  ["/blog", "https://www.murudeshwarscubadive.in/blog"],
  [
    "/blog/bangalore-to-murudeshwar-travel-guide",
    "https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-from-bangalore",
  ],
  [
    "/blog/best-places-to-visit-near-murudeshwar",
    "https://www.murudeshwarscubadive.in/blog/ultimate-murudeshwar-itinerary-guide",
  ],
  [
    "/blog/best-scuba-diving-in-murudeshwar-from-bangalore",
    "https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-from-bangalore",
  ],
  [
    "/blog/best-scuba-diving-in-murudeshwara",
    "https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-packages",
  ],
  [
    "/blog/best-time-scuba-diving-murudeshwar",
    "https://www.murudeshwarscubadive.in/blog/best-time-scuba-diving-murudeshwar",
  ],
  [
    "/blog/bulk-booking-scuba-dive-in-murdeshwar",
    "https://www.murudeshwarscubadive.in/bulk-scuba-booking",
  ],
  [
    "/blog/can-non-swimmers-do-scuba-diving-in-murudeshwar",
    "https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-first-timer-guide",
  ],
  [
    "/blog/discover-underwater-world-netrani-island",
    "https://www.murudeshwarscubadive.in/blog/netrani-scuba-dive-guide",
  ],
  [
    "/blog/first-time-scuba-diving-in-murudeshwar",
    "https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-first-timer-guide",
  ],
  [
    "/blog/gokarna-to-murudeshwar-travel-guide",
    "https://www.murudeshwarscubadive.in/blog/gokarna-to-murudeshwar-travel-guide",
  ],
  [
    "/blog/how-to-choose-best-murudeshwar-scuba-dive",
    "https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-packages",
  ],
  [
    "/blog/how-to-choose-right-scuba-diving-experience-murudeshwar",
    "https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-packages",
  ],
  [
    "/blog/how-to-plan-netrani-island-scuba-diving",
    "https://www.murudeshwarscubadive.in/blog/best-scuba-diving-netrani-island",
  ],
  [
    "/blog/murdeshwar-scuba-dive-discover-netrani-island",
    "https://www.murudeshwarscubadive.in/blog/netrani-scuba-dive-guide",
  ],
  [
    "/blog/murdeshwar-scuba-dive-netrani-island",
    "https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-dive-guide",
  ],
  [
    "/blog/murudeshwar-adventure-activities-things-to-do",
    "https://www.murudeshwarscubadive.in/blog/ultimate-murudeshwar-itinerary-guide",
  ],
  [
    "/blog/murudeshwar-boating-price",
    "https://www.murudeshwarscubadive.in/blog/murudeshwar-boating-price",
  ],
  [
    "/blog/murudeshwar-railway-station-to-temple-transit-guide",
    "https://www.murudeshwarscubadive.in/blog/murudeshwar-railway-station-to-temple-transit-guide",
  ],
  [
    "/blog/murudeshwar-scuba-dive-booking-guide",
    "https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-dive-guide",
  ],
  [
    "/blog/murudeshwar-scuba-dive-discover-underwater-world",
    "https://www.murudeshwarscubadive.in/blog/netrani-scuba-dive-guide",
  ],
  [
    "/blog/murudeshwar-scuba-dive-experience-guide",
    "https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-dive-guide",
  ],
  [
    "/blog/murudeshwar-scuba-dive-near-netrani-island",
    "https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-dive-guide",
  ],
  [
    "/blog/murudeshwar-scuba-diving-complete-guide-netrani-island",
    "https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-dive-guide",
  ],
  [
    "/blog/murudeshwar-scuba-diving-first-timer-guide",
    "https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-first-timer-guide",
  ],
  [
    "/blog/murudeshwar-scuba-diving-from-bangalore",
    "https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-from-bangalore",
  ],
  [
    "/blog/murudeshwar-scuba-diving-packages",
    "https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-packages",
  ],
  [
    "/blog/murudeshwar-scuba-diving-price-cost",
    "https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-price-cost",
  ],
  [
    "/blog/murudeshwar-scuba-diving-safety",
    "https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-safety",
  ],
  [
    "/blog/murudeshwar-temple-travel-guide",
    "https://www.murudeshwarscubadive.in/blog/ultimate-murudeshwar-itinerary-guide",
  ],
  [
    "/blog/murudeshwar-to-netrani-island-distance-boat-journey",
    "https://www.murudeshwarscubadive.in/blog/netrani-island-guide",
  ],
  [
    "/blog/murudeshwar-water-sports-guide",
    "https://www.murudeshwarscubadive.in/blog/ultimate-murudeshwar-itinerary-guide",
  ],
  [
    "/blog/netrani-island-marine-life",
    "https://www.murudeshwarscubadive.in/blog/netrani-island-marine-life",
  ],
  [
    "/blog/netrani-island-scuba-diving",
    "https://www.murudeshwarscubadive.in/blog/best-scuba-diving-netrani-island",
  ],
  [
    "/blog/netrani-island-scuba-diving-adventure-guide",
    "https://www.murudeshwarscubadive.in/blog/best-scuba-diving-netrani-island",
  ],
  [
    "/blog/netrani-island-scuba-diving-photos-and-videos",
    "https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-photos-videos",
  ],
  [
    "/blog/netrani-karnataka-underwater-world",
    "https://www.murudeshwarscubadive.in/blog/netrani-scuba-dive-guide",
  ],
  [
    "/blog/netrani-scuba-dive",
    "https://www.murudeshwarscubadive.in/blog/best-scuba-diving-netrani-island",
  ],
  [
    "/blog/netrani-scuba-dive-beyond-the-first-dive",
    "https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-first-timer-guide",
  ],
  [
    "/blog/netrani-scuba-dive-explore-underwater-beauty",
    "https://www.murudeshwarscubadive.in/blog/netrani-scuba-dive-guide",
  ],
  [
    "/blog/netrani-scuba-dive-underwater-world",
    "https://www.murudeshwarscubadive.in/blog/netrani-scuba-dive-guide",
  ],
  [
    "/blog/netrani-scuba-diving-explore-underwater-world",
    "https://www.murudeshwarscubadive.in/blog/netrani-scuba-dive-guide",
  ],
  [
    "/blog/netrani-scuba-diving-first-underwater-adventure",
    "https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-first-timer-guide",
  ],
  [
    "/blog/reef-adventures-murudeshwar",
    "https://www.murudeshwarscubadive.in/blog/best-scuba-diving-netrani-island",
  ],
  [
    "/blog/scuba-dive-in-murdeshwar",
    "https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-dive-guide",
  ],
  [
    "/blog/scuba-dive-in-murdeshwar-netrani-island",
    "https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-dive-guide",
  ],
  [
    "/blog/scuba-dive-in-murudeshwar-guide",
    "https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-dive-guide",
  ],
  [
    "/blog/scuba-diving-age-limit",
    "https://www.murudeshwarscubadive.in/blog/scuba-diving-age-limit",
  ],
  [
    "/blog/scuba-diving-in-murudeshwar",
    "https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-dive-guide",
  ],
  [
    "/blog/scuba-diving-karnataka",
    "https://www.murudeshwarscubadive.in/blog/scuba-diving-karnataka",
  ],
  [
    "/blog/scuba-diving-murudeshwar-netrani-island-guide",
    "https://www.murudeshwarscubadive.in/blog/best-scuba-diving-netrani-island",
  ],
  [
    "/blog/scuba-diving-near-udupi",
    "https://www.murudeshwarscubadive.in/blog/scuba-diving-near-udupi",
  ],
  [
    "/blog/scuba-diving-timings",
    "https://www.murudeshwarscubadive.in/blog/scuba-diving-timings",
  ],
  [
    "/blog/scuba-diving-vs-snorkelling-netrani-island",
    "https://www.murudeshwarscubadive.in/blog/scuba-diving-vs-snorkelling-netrani-island",
  ],
  [
    "/blog/scubadive-in-netrani-island",
    "https://www.murudeshwarscubadive.in/blog/best-scuba-diving-netrani-island",
  ],
  [
    "/blog/ultimate-murudeshwar-itinerary-guide",
    "https://www.murudeshwarscubadive.in/blog/ultimate-murudeshwar-itinerary-guide",
  ],
  ["/bulk-scuba-booking", "https://www.murudeshwarscubadive.in/bulk-scuba-booking"],
  ["/contact", "https://www.murudeshwarscubadive.in/contact"],
  ["/gallery", "https://www.murudeshwarscubadive.in/gallery"],
  [
    "/how-to-reach-murudeshwar",
    "https://www.murudeshwarscubadive.in/how-to-reach-murudeshwar",
  ],
  ["/intro-scuba-diving", "https://www.murudeshwarscubadive.in/netrani-scuba-diving"],
  ["/netrani-scuba-diving", "https://www.murudeshwarscubadive.in/netrani-scuba-diving"],
  ["/privacy-policy", "https://www.murudeshwarscubadive.in/privacy-policy"],
  [
    "/scuba-diving-murudeshwar",
    "https://www.murudeshwarscubadive.in/scuba-diving-murudeshwar",
  ],
  ["/team", "https://www.murudeshwarscubadive.in/team"],
  ["/terms", "https://www.murudeshwarscubadive.in/terms"],
];

const MERGE_HOSTS = ["netraniscubadive.in", "www.netraniscubadive.in"] as const;

type NextRedirect = Awaited<ReturnType<NonNullable<NextConfig["redirects"]>>>[number];

/**
 * Generates host-scoped permanent redirects (and trailing-slash variants)
 * for netraniscubadive.in and www.netraniscubadive.in only.
 */
export function getMergeRedirects(): NextRedirect[] {
  const entries: NextRedirect[] = [];

  for (const [oldPath, newUrl] of MERGE_REDIRECT_MAP) {
    const sources = oldPath === "/" ? [oldPath] : [oldPath, `${oldPath}/`];

    for (const host of MERGE_HOSTS) {
      for (const source of sources) {
        entries.push({
          source,
          has: [{ type: "host", value: host }],
          destination: newUrl,
          permanent: true,
        });
      }
    }
  }

  return entries;
}
