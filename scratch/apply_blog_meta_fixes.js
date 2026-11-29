const fs = require('fs');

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

let content = fs.readFileSync('src/data/posts.ts', 'utf8');

let titleUpdateCount = 0;
let descUpdateCount = 0;

for (const [slug, newTitle] of Object.entries(titleReplacements)) {
  // Regex to find slug: "slug" block and its metaTitle
  // If metaTitle exists: update it. If not, add metaTitle: "..." right after title: "..."
  const slugRegex = new RegExp(`slug:\\s*["']${slug}["']([\\s\\S]*?)(?=slug:\\s*["']|export function|$)`);
  const match = content.match(slugRegex);
  if (match) {
    let block = match[0];
    if (block.includes('metaTitle:')) {
      const updatedBlock = block.replace(/metaTitle:\s*["'][^"']+["']/, `metaTitle: ${JSON.stringify(newTitle)}`);
      content = content.replace(block, updatedBlock);
      titleUpdateCount++;
    } else {
      // Insert metaTitle right after title: "..."
      const updatedBlock = block.replace(/(title:\s*["'][^"']+["'],)/, `$1\r\n    metaTitle: ${JSON.stringify(newTitle)},`);
      content = content.replace(block, updatedBlock);
      titleUpdateCount++;
    }
  } else {
    console.warn(`Slug not found for title update: ${slug}`);
  }
}

for (const [slug, newDesc] of Object.entries(descReplacements)) {
  const slugRegex = new RegExp(`slug:\\s*["']${slug}["']([\\s\\S]*?)(?=slug:\\s*["']|export function|$)`);
  const match = content.match(slugRegex);
  if (match) {
    let block = match[0];
    if (block.includes('description:')) {
      const updatedBlock = block.replace(/description:\s*["'][^"']+["']/, `description: ${JSON.stringify(newDesc)}`);
      content = content.replace(block, updatedBlock);
      descUpdateCount++;
    } else {
      console.warn(`No description field in block for ${slug}`);
    }
  } else {
    console.warn(`Slug not found for desc update: ${slug}`);
  }
}

fs.writeFileSync('src/data/posts.ts', content, 'utf8');
console.log(`Updated ${titleUpdateCount} titles and ${descUpdateCount} descriptions in src/data/posts.ts`);
