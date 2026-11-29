const fs = require('fs');
const path = require('path');

const posts = fs.readFileSync(path.join(__dirname, '..', 'src', 'data', 'posts.ts'), 'utf8');

const regex = /slug:\s*["']([^"']+)["']/g;
let match;
const slugs = [];
while ((match = regex.exec(posts)) !== null) {
  slugs.push(match[1]);
}

console.log("Total existing slugs:", slugs.length);
console.log("Slugs matching 'reach':", slugs.filter(s => s.includes('reach')));
console.log("Slugs matching 'murudeshwar':", slugs.filter(s => s.includes('murudeshwar')));
console.log("Is 'scuba-dive-in-murdeshwar-explore-underwater-world-netrani-island' taken?", slugs.includes('scuba-dive-in-murdeshwar-explore-underwater-world-netrani-island'));
