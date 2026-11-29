const fs = require('fs');
const c = fs.readFileSync('src/data/posts.ts', 'utf8');
console.log('Includes netrani-island-scuba-diving:', c.includes('netrani-island-scuba-diving'));
console.log('Includes scubadive-in-netrani-island:', c.includes('scubadive-in-netrani-island'));
// Search by title
console.log('Includes Packages, Beginners:', c.includes('Packages, Beginners'));
console.log('Includes Packages, Experience:', c.includes('Packages, Experience'));
