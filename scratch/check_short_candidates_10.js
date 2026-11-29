const fs = require('fs');
const path = require('path');

const posts = fs.readFileSync(path.join(__dirname, '..', 'src', 'data', 'posts.ts'), 'utf8');

const regex = /slug:\s*["']([^"']+)["']/g;
let match;
const slugs = [];
while ((match = regex.exec(posts)) !== null) {
  slugs.push(match[1]);
}

console.log("Is 'discover-underwater-world-netrani-island' taken?", slugs.includes('discover-underwater-world-netrani-island'));
console.log("Is 'discover-netrani-island-underwater-world' taken?", slugs.includes('discover-netrani-island-underwater-world'));
