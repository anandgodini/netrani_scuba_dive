const fs = require('fs');
const c = fs.readFileSync('src/data/posts.ts', 'utf8');
const lines = c.split('\n');
lines.forEach((l, i) => {
  if (l.includes('netrani-island-scuba-diving') || l.includes('scubadive-in-netrani-island')) {
    console.log(i + 1, l);
    console.log(lines.slice(i, i + 5).join('\n'));
  }
});
