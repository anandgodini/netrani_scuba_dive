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
  'netrani-island-scuba-diving-guide-underwater-adventure',
  'netrani-island-scuba-diving-guide',
  'netrani-island-scuba-diving-everything-to-know',
  'netrani-island-scuba-diving-adventure-guide'
];

candidates.forEach(c => {
  console.log(`Candidate "${c}": taken = ${slugs.includes(c)}`);
});
