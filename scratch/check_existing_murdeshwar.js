const fs = require('fs');
const path = require('path');

const posts = fs.readFileSync(path.join(__dirname, '..', 'src', 'data', 'posts.ts'), 'utf8');

const regex = /slug:\s*["']murdeshwar-scuba-dive-netrani-island["'],[\s\S]*?title:\s*["']([^"']+)["']/g;
const match = regex.exec(posts);
if (match) {
  console.log("Found existing post:", match[1]);
} else {
  console.log("Not found with regex");
}
