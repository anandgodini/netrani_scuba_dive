const fs = require('fs');
const content = fs.readFileSync('src/data/posts.ts', 'utf8');
const slugs = [...content.matchAll(/slug:\s*['"]([^'"]+)['"]/g)].map(m => m[1]);
console.log('Total slugs:', slugs.length);
console.log('Destination/near slugs:', slugs.filter(s => s.includes('destination') || s.includes('near-netrani') || s.includes('near')));
