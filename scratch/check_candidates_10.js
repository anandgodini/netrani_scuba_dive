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
  'discover-underwater-world-netrani-island-scuba-diving',
  'discover-netrani-island-underwater-world-scuba-diving',
  'discover-netrani-island-scuba-diving-underwater-world',
  'netrani-island-underwater-world-scuba-diving'
];

candidates.forEach(c => {
  console.log(`Candidate "${c}": taken = ${slugs.includes(c)}`);
});
