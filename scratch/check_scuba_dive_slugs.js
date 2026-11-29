const fs = require('fs');
const path = require('path');

const posts = fs.readFileSync(path.join(__dirname, '..', 'src', 'data', 'posts.ts'), 'utf8');

const regex = /slug:\s*["']([^"']+)["']/g;
let match;
const slugs = [];
while ((match = regex.exec(posts)) !== null) {
  slugs.push(match[1]);
}

console.log("Matching 'scuba-dive-':", slugs.filter(s => s.startsWith('scuba-dive-')));
console.log("Matching 'murdeshwar':", slugs.filter(s => s.includes('murdeshwar')));
