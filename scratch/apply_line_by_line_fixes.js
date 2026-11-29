const fs = require('fs');

const content = fs.readFileSync('src/data/posts.ts', 'utf8');

const titleReplacements = {
  "best-scuba-diving-in-murudeshwar-from-bangalore": "Best Murudeshwar Scuba Diving from Bangalore (Guide)",
  "best-scuba-diving-netrani-island": "Best Scuba Diving at Netrani Island: Price & Timing",
  "best-time-scuba-diving-netrani-island": "Best Time for Scuba Diving in Netrani Island (Season)",
  "can-non-swimmers-do-scuba-diving-in-murudeshwar": "Can Non-Swimmers Do Scuba Diving in Murudeshwar?",
  "gandhada-gudi-netrani-scuba-diving-puneeth-rajkumar": "Gandhada Gudi & Netrani Scuba: Puneeth's Dive",
  "murdeshwar-scuba-dive-netrani-island": "Murdeshwar Scuba Dive: Explore Netrani Island Reefs",
  "murudeshwar-adventure-activities-things-to-do": "10 Best Murudeshwar Adventure Activities & Sports",
  "murudeshwar-scuba-dive-guide": "Murudeshwar Scuba Dive: Complete Visitor Guide",
  "murudeshwar-scuba-diving-from-bangalore": "Murudeshwar Scuba Diving from Bangalore: Route & Tips",
  "murudeshwar-scuba-diving-guide": "Murudeshwar Scuba Diving: Netrani Packages & Guide",
  "murudeshwar-scuba-diving-packages": "Murudeshwar Scuba Diving Packages: 3 Options Compared",
  "murudeshwar-to-netrani-island-distance-boat-journey": "Murudeshwar to Netrani Island: Distance & Boat Trip",
  "murudeshwar-water-sports-guide": "Murudeshwar Water Sports: Coastal Activities Guide",
  "netrani-island-guide": "Netrani Island Scuba Guide: Distance, Time & Cost",
  "netrani-island-scuba-diving-booking-complete-guide": "Netrani Island Scuba Booking: Complete 2026 Guide",
  "netrani-island-scuba-diving-booking-guide": "Netrani Island Scuba Booking: Price & Package Guide",
  "netrani-island-scuba-diving-booking-how-to-book": "How to Book Netrani Island Scuba Diving: Packages",
  "netrani-island-scuba-diving-photos-and-videos": "Netrani Island Scuba Diving Photos & HD Videos",
  "netrani-island-scuba-diving": "Netrani Island Scuba Diving: Beginner Travel Guide",
  "netrani-scuba-dive-beyond-the-first-dive": "Netrani Scuba Dive: Beyond the First Dive (Guide)",
  "netrani-scuba-diving-explore-underwater-world": "Netrani Scuba Diving: Explore the Underwater World",
  "scuba-diving-age-limit": "Scuba Diving Age Limit in Murudeshwar: Rules & Guide",
  "scuba-diving-in-murudeshwar-guide": "Scuba Diving in Murudeshwar: Netrani Island Guide",
  "scuba-diving-murudeshwar-netrani-island-guide": "Scuba Diving in Murudeshwar: 2026 Netrani Island Guide",
  "scuba-diving-near-udupi": "Scuba Trip from Udupi & Manipal (2026 Travel Guide)",
  "scuba-diving-vs-snorkelling-netrani-island": "Scuba Diving vs Snorkelling at Netrani Island Guide",
  "scubadive-in-netrani-island": "Scubadive in Netrani Island: Packages & Experience",
  "water-sports-murudeshwar": "Water Sports in Murudeshwar: Activity & Price Guide"
};

const descReplacements = {
  "best-time-scuba-diving-netrani-island": "Discover the best time for scuba diving at Netrani Island. Learn seasonal weather, water visibility by month, and essential planning tips before you book.",
  "gandhada-gudi-netrani-scuba-diving-puneeth-rajkumar": "Explore Puneeth Rajkumar's Gandhada Gudi journey at Netrani Island with Amoghavarsha. Discover Karnataka's marine sanctuary and plan your Murudeshwar dive.",
  "murudeshwar-scuba-diving-first-timer-guide": "Planning your first scuba dive in Murudeshwar? Complete 2026 guide covers travel, costs, dive-day steps, packing list, and how to book Netrani Island.",
  "murudeshwar-scuba-diving-packages": "Compare top Murudeshwar scuba diving packages for beginners and certified divers. Review prices, dive duration, gear, and boat transfers before booking.",
  "murudeshwar-to-netrani-island-distance-boat-journey": "Guide to travelling from Murudeshwar to Netrani Island: offshore distance (19 km), boat trip timings (1.5 hrs), beach reporting points, and travel advice.",
  "netrani-scuba-dive-beyond-the-first-dive": "Explore Netrani scuba diving near Murudeshwar. Discover rich marine life, first-time diving tips, underwater photography, and essential safety guidelines.",
  "netrani-scuba-diving-explore-underwater-world": "Guide to Netrani scuba diving: explore vibrant coral reefs, marine life sightings, beginner requirements, best seasons, boat transfers, and booking tips.",
  "netrani-scuba-diving-first-underwater-adventure": "What happens during your first Netrani scuba dive? Learn the step-by-step dive process, breathing tips, marine encounters, photography advice, and safety.",
  "netrani-scuba-diving-timings-schedule-guide": "Complete guide to Netrani scuba diving timings: daily operating hours (8 AM to 3 PM), boat departure schedules, underwater durations, and planning tips."
};

// First, check which slugs already have metaTitle
const lines = content.split(/\r?\n/);
const hasMetaTitle = new Set();
let curSlug = null;
for (const line of lines) {
  const m = line.match(/["']?slug["']?:\s*["']([^"']+)["']/);
  if (m) curSlug = m[1];
  if (curSlug && line.match(/^\s*["']?metaTitle["']?:/)) {
    hasMetaTitle.add(curSlug);
  }
}

const newLines = [];
curSlug = null;
let titlesReplaced = 0;
let titlesInserted = 0;
let descsReplaced = 0;

for (let i = 0; i < lines.length; i++) {
  const line = lines[i];
  const m = line.match(/["']?slug["']?:\s*["']([^"']+)["']/);
  if (m) curSlug = m[1];

  // If this post needs a title fix
  if (curSlug && titleReplacements[curSlug]) {
    const targetTitle = titleReplacements[curSlug];
    if (hasMetaTitle.has(curSlug)) {
      if (line.match(/^\s*["']?metaTitle["']?:/)) {
        const indent = line.match(/^\s*/)[0];
        const isQuoted = line.trim().startsWith('"');
        const key = isQuoted ? '"metaTitle"' : 'metaTitle';
        newLines.push(`${indent}${key}: ${JSON.stringify(targetTitle)},`);
        titlesReplaced++;
        continue;
      }
    } else {
      // Doesn't have metaTitle yet: insert it right after title
      if (line.match(/^\s*["']?title["']?:/)) {
        newLines.push(line);
        const indent = line.match(/^\s*/)[0];
        const isQuoted = line.trim().startsWith('"');
        const key = isQuoted ? '"metaTitle"' : 'metaTitle';
        newLines.push(`${indent}${key}: ${JSON.stringify(targetTitle)},`);
        titlesInserted++;
        continue;
      }
    }
  }

  // If this post needs a desc fix
  if (curSlug && descReplacements[curSlug]) {
    const targetDesc = descReplacements[curSlug];
    if (line.match(/^\s*["']?description["']?:/)) {
      const indent = line.match(/^\s*/)[0];
      const isQuoted = line.trim().startsWith('"');
      const key = isQuoted ? '"description"' : 'description';
      newLines.push(`${indent}${key}: ${JSON.stringify(targetDesc)},`);
      descsReplaced++;
      continue;
    }
  }

  newLines.push(line);
}

console.log(`Summary:`);
console.log(`Titles replaced: ${titlesReplaced}`);
console.log(`Titles inserted: ${titlesInserted}`);
console.log(`Total titles updated: ${titlesReplaced + titlesInserted} / ${Object.keys(titleReplacements).length}`);
console.log(`Descriptions replaced: ${descsReplaced} / ${Object.keys(descReplacements).length}`);

// Write updated content back to src/data/posts.ts
const isCrlf = content.includes('\r\n');
const lineEnding = isCrlf ? '\r\n' : '\n';
fs.writeFileSync('src/data/posts.ts', newLines.join(lineEnding), 'utf8');
console.log('Successfully written to src/data/posts.ts!');
