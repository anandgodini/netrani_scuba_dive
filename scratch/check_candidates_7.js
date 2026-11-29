const fs = require('fs');
const path = require('path');

const posts = fs.readFileSync(path.join(__dirname, '..', 'src', 'data', 'posts.ts'), 'utf8');

const regex = /slug:\s*["']([^"']+)["']/g;
let match;
const slugs = [];
while ((match = regex.exec(posts)) !== null) {
  slugs.push(match[1]);
}

const candidates = [
  'best-scuba-dive-in-netrani-island',
  'best-scuba-dive-in-netrani-island-explorer-guide',
  'best-scuba-dive-netrani-island-explorer',
  'best-scuba-dive-in-netrani-island-explore-underwater-world'
];

candidates.forEach(c => {
  console.log(`Candidate "${c}": taken = ${slugs.includes(c)}`);
});
