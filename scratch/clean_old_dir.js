const fs = require('fs');
const path = require('path');

const target = path.join(__dirname, '..', '.next', 'server', 'app', 'blog', 'murdeshwar-scuba-dive-discover-netrani-island.segments.old');
if (fs.existsSync(target)) {
  try {
    fs.rmSync(target, { recursive: true, force: true });
    console.log("Successfully removed .old directory!");
  } catch (e) {
    console.log("Remove failed:", e.message);
  }
}
