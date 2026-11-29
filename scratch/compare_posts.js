const fs = require('fs');
const path = require('path');

const posts = fs.readFileSync(path.join(__dirname, '..', 'src', 'data', 'posts.ts'), 'utf8');

const startIndex = posts.indexOf('slug: "murdeshwar-scuba-dive-netrani-island"');
const endIndex = posts.indexOf('slug: "', startIndex + 50);

const existingPost = posts.substring(startIndex - 10, endIndex !== -1 ? endIndex - 10 : startIndex + 5000);
fs.writeFileSync(path.join(__dirname, 'existing_murdeshwar_post.txt'), existingPost, 'utf8');
console.log("Length of existing post:", existingPost.length);
console.log("First 800 chars:\n", existingPost.substring(0, 800));
