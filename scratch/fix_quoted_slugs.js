const fs = require('fs');

let content = fs.readFileSync('src/data/posts.ts', 'utf8');

// For "netrani-island-scuba-diving"
content = content.replace(
  /"slug": "netrani-island-scuba-diving",[\s\S]*?"metaTitle": "[^"]+",/,
  `"slug": "netrani-island-scuba-diving",\r\n    "title": "Netrani Island Scuba Diving: Complete Guide to an Unforgettable Underwater Adventure",\r\n    "metaTitle": "Netrani Island Scuba Diving: Beginner Travel Guide",`
);

// For "scubadive-in-netrani-island"
content = content.replace(
  /"slug": "scubadive-in-netrani-island",[\s\S]*?"metaTitle": "[^"]+",/,
  `"slug": "scubadive-in-netrani-island",\r\n    "title": "Scubadive in Netrani Island: A Complete Guide for First-Time Divers and Adventure Lovers",\r\n    "metaTitle": "Scubadive in Netrani Island: Packages & Experience",`
);

fs.writeFileSync('src/data/posts.ts', content, 'utf8');
console.log('Updated the two quoted slug entries!');
