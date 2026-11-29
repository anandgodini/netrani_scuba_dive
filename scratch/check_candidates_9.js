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
  'how-to-plan-netrani-island-scuba-diving',
  'plan-netrani-island-scuba-diving-adventure',
  'netrani-island-scuba-diving-plan-adventure',
  'plan-unforgettable-netrani-island-scuba-dive'
];

candidates.forEach(c => {
  console.log(`Candidate "${c}": taken = ${slugs.includes(c)}`);
});
