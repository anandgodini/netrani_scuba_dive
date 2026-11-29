const fs = require('fs');
const c = fs.readFileSync('src/data/posts.ts', 'utf8');
const slugs = [...c.matchAll(/slug:\s*["']([^"']+)["']/g)].map(m => m[1]);
console.log('Matching slugs:');
console.log(slugs.filter(s => s.includes('netrani-island') || s.includes('scubadive') || s.includes('scuba-dive')));
