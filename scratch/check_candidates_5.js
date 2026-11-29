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
  'murdeshwar-scuba-dive-discover-underwater-world',
  'discover-murdeshwar-scuba-dive-netrani-island',
  'murdeshwar-scuba-dive-discover-netrani-island',
  'discover-underwater-world-netrani-island-murdeshwar'
];

candidates.forEach(c => {
  console.log(`Candidate "${c}": taken = ${slugs.includes(c)}`);
});
