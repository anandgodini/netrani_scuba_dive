import type { BlogPost } from "@/data/posts";

export const TOPIC_CLUSTERS = {
  "basics-safety": [
    "can-non-swimmers-do-scuba-diving-in-murudeshwar",
    "murudeshwar-scuba-diving-first-timer-guide",
    "netrani-scuba-diving-first-underwater-adventure",
    "scubadive-in-netrani-island",
    "scuba-diving-age-limit",
    "murudeshwar-scuba-diving-safety",
    "scuba-diving-vs-snorkelling-netrani-island",
    "how-to-choose-best-murudeshwar-scuba-dive",
  ],
  "netrani-planning": [
    "netrani-island-scuba-diving",
    "murudeshwar-scuba-diving-complete-guide-netrani-island",
    "best-scuba-diving-in-murudeshwara",
    "murudeshwar-scuba-dive-near-netrani-island",
    "murudeshwar-scuba-dive-experience-guide",
    "how-to-plan-netrani-island-scuba-diving",
    "netrani-island-scuba-diving-adventure-guide",
    "scuba-dive-in-murudeshwar-guide",
    "scuba-dive-in-murdeshwar-netrani-island",
    "murdeshwar-scuba-dive-netrani-island",
    "netrani-scuba-dive",
    "reef-adventures-murudeshwar",
  ],
  "marine-underwater": [
    "netrani-island-marine-life",
    "scuba-diving-murudeshwar-netrani-island-guide",
    "netrani-island-scuba-diving-photos-and-videos",
    "discover-underwater-world-netrani-island",
    "murdeshwar-scuba-dive-discover-netrani-island",
    "murudeshwar-scuba-dive-discover-underwater-world",
    "netrani-karnataka-underwater-world",
    "netrani-scuba-dive-beyond-the-first-dive",
    "netrani-scuba-dive-explore-underwater-beauty",
    "netrani-scuba-dive-underwater-world",
    "netrani-scuba-diving-explore-underwater-world",
  ],
  "packages-booking": [
    "murudeshwar-scuba-diving-packages",
    "murudeshwar-scuba-diving-price-cost",
    "murudeshwar-scuba-dive-booking-guide",
    "bulk-booking-scuba-dive-in-murdeshwar",
    "scuba-diving-in-murudeshwar",
    "scuba-dive-in-murdeshwar",
    "scuba-diving-timings",
    "best-time-scuba-diving-murudeshwar",
  ],
  "boat-local-travel": [
    "murudeshwar-to-netrani-island-distance-boat-journey",
    "murudeshwar-boating-price",
    "murudeshwar-water-sports-guide",
    "murudeshwar-adventure-activities-things-to-do",
    "murudeshwar-temple-travel-guide",
    "best-places-to-visit-near-murudeshwar",
    "ultimate-murudeshwar-itinerary-guide",
    "murudeshwar-railway-station-to-temple-transit-guide",
  ],
  "karnataka-routes": [
    "scuba-diving-karnataka",
    "scuba-diving-near-udupi",
    "gokarna-to-murudeshwar-travel-guide",
    "bangalore-to-murudeshwar-travel-guide",
    "murudeshwar-scuba-diving-from-bangalore",
    "best-scuba-diving-in-murudeshwar-from-bangalore",
  ],
} as const;

const GENERIC_TOKENS = new Set([
  "scuba",
  "diving",
  "dive",
  "scubadive",
  "netrani",
  "island",
  "murudeshwar",
  "murdeshwar",
  "murudeshwara",
  "guide",
  "guides",
  "complete",
  "best",
  "explore",
  "discover",
  "world",
  "underwater",
  "your",
  "with",
  "from",
  "near",
  "and",
  "the",
  "for",
  "2026",
  "adventure",
  "trip",
  "plan",
  "what",
  "when",
  "how",
  "everything",
  "know",
  "before",
  "hidden",
  "details",
  "little",
  "wonders",
  "amazing",
  "unforgettable",
  "beauty",
  "experience",
  "experiences",
]);

const FOOTER_GUIDE_SLUGS = new Set([
  "murudeshwar-scuba-diving-price-cost",
  "scuba-diving-timings",
  "best-time-scuba-diving-murudeshwar",
  "scuba-diving-age-limit",
  "murudeshwar-scuba-diving-safety",
  "can-non-swimmers-do-scuba-diving-in-murudeshwar",
  "murudeshwar-scuba-diving-first-timer-guide",
  "scuba-diving-murudeshwar-netrani-island-guide",
  "netrani-island-scuba-diving",
  "murudeshwar-scuba-diving-from-bangalore",
  "scuba-dive-in-murdeshwar",
]);

const SLUG_TO_CLUSTER = new Map<string, string>();
for (const [cluster, slugs] of Object.entries(TOPIC_CLUSTERS)) {
  for (const slug of slugs) {
    SLUG_TO_CLUSTER.set(slug, cluster);
  }
}

function getSpecificTokens(post: BlogPost): Set<string> {
  const combined = `${post.slug} ${post.title} ${post.tags.join(" ")}`.toLowerCase();
  return new Set(
    combined
      .split(/[^a-z0-9]+/)
      .filter((token) => token.length >= 3 && !GENERIC_TOKENS.has(token))
  );
}

function computeSemanticScore(source: BlogPost, candidate: BlogPost): number {
  const sourceTokens = getSpecificTokens(source);
  const candidateTokens = getSpecificTokens(candidate);
  let sharedTokens = 0;
  for (const token of sourceTokens) {
    if (candidateTokens.has(token)) sharedTokens++;
  }

  const sourceTags = new Set(source.tags.map((tag) => tag.toLowerCase()));
  let sharedTags = 0;
  for (const tag of candidate.tags) {
    if (sourceTags.has(tag.toLowerCase())) sharedTags++;
  }

  const sameCategory =
    source.category.trim().toLowerCase() === candidate.category.trim().toLowerCase()
      ? 1
      : 0;

  return sharedTokens * 10 + sharedTags * 5 + sameCategory * 2;
}

const MIN_FALLBACK_RELEVANCE_SCORE = 10;

/**
 * Selects up to `count` distinct, published, contextually relevant related posts
 * deterministically from the post's topic cluster, falling back to semantic
 * tag/keyword overlap for unclustered posts without forcing unrelated links.
 */
export function getRelatedPosts(
  currentSlug: string,
  allPosts: BlogPost[],
  count = 3
): BlogPost[] {
  const postBySlug = new Map<string, BlogPost>();
  for (const post of allPosts) {
    postBySlug.set(post.slug, post);
  }

  if (!postBySlug.has(currentSlug) || count <= 0) {
    return [];
  }

  // Deterministic site-wide assignment pass balances intra-cluster link equity
  // while keeping semantic relevance primary and preserving exact publication validation.
  const assignedCount = new Map<string, number>();
  for (const post of allPosts) {
    assignedCount.set(post.slug, 0);
  }

  const orderedPosts = [...allPosts].sort((a, b) => a.slug.localeCompare(b.slug));

  for (const source of orderedPosts) {
    const sourceCluster = SLUG_TO_CLUSTER.get(source.slug);
    const candidates = allPosts.filter((c) => c.slug !== source.slug);

    const pool = candidates.filter((c) => {
      if (sourceCluster && SLUG_TO_CLUSTER.get(c.slug) !== sourceCluster) {
        return false;
      }
      return computeSemanticScore(source, c) >= MIN_FALLBACK_RELEVANCE_SCORE;
    });

    const ranked = pool
      .map((candidate) => {
        const semanticScore = computeSemanticScore(source, candidate);
        const used = assignedCount.get(candidate.slug) ?? 0;
        const footerPenalty = FOOTER_GUIDE_SLUGS.has(candidate.slug) ? 4 : 0;
        return {
          candidate,
          semanticScore,
          rankScore: semanticScore - used * 6 - footerPenalty,
        };
      })
      .sort((a, b) => {
        if (b.rankScore !== a.rankScore) return b.rankScore - a.rankScore;
        if (b.semanticScore !== a.semanticScore) return b.semanticScore - a.semanticScore;
        return a.candidate.slug.localeCompare(b.candidate.slug);
      });

    const selected: BlogPost[] = [];
    const seen = new Set<string>();
    for (const item of ranked) {
      if (selected.length >= count) break;
      const s = item.candidate.slug;
      if (s === source.slug || seen.has(s) || !postBySlug.has(s)) continue;
      seen.add(s);
      selected.push(item.candidate);
      assignedCount.set(s, (assignedCount.get(s) ?? 0) + 1);
    }

    if (source.slug === currentSlug) {
      return selected;
    }
  }

  return [];
}
