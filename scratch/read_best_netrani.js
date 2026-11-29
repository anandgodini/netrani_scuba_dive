const fs = require('fs');
const path = require('path');

const posts = fs.readFileSync(path.join(__dirname, '..', 'src', 'data', 'posts.ts'), 'utf8');

const startIndex = posts.indexOf('slug: "best-scuba-diving-netrani-island"');
if (startIndex !== -1) {
  console.log(posts.substring(startIndex - 10, startIndex + 500));
} else {
  console.log("Not found");
}
