const fs = require('fs');
const path = require('path');

const blogDir = path.join(__dirname, '..', '.next', 'server', 'app', 'blog');
if (fs.existsSync(blogDir)) {
  const items = fs.readdirSync(blogDir);
  for (const item of items) {
    if (item.endsWith('.segments')) {
      const p = path.join(blogDir, item);
      try {
        fs.rmSync(p, { recursive: true, force: true });
        console.log("Removed segment:", item);
      } catch (e) {
        console.error("Failed to remove", item, e.message);
      }
    }
  }
}

const staticDir = path.join(__dirname, '..', '.next', 'static');
if (fs.existsSync(staticDir)) {
  const items = fs.readdirSync(staticDir);
  for (const item of items) {
    if (item !== 'chunks' && item !== 'media' && item !== 'css') {
      const p = path.join(staticDir, item);
      try {
        if (fs.statSync(p).isDirectory()) {
          fs.rmSync(p, { recursive: true, force: true });
          console.log("Removed static build dir:", item);
        }
      } catch (e) {
        console.error("Failed to remove static build dir", item, e.message);
      }
    }
  }
}

console.log("Cleanup complete.");
