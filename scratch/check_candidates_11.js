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
  'murudeshwar-scuba-dive-underwater-world-netrani-island',
  'murudeshwar-scuba-dive-netrani-underwater-world',
  'murudeshwar-scuba-dive-discover-underwater-world'
];

candidates.forEach(c => {
  console.log(`Candidate "${c}": taken = ${slugs.includes(c)}`);
});
