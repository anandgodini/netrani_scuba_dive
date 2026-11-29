const fs = require('fs');
const path = require('path');

const target = path.join(__dirname, '..', '.next', 'server', 'app', 'blog', 'murdeshwar-scuba-dive-discover-netrani-island.segments');
if (fs.existsSync(target)) {
  const stat = fs.statSync(target);
  console.log("File stat:", { mode: stat.mode.toString(8), size: stat.size });
  try {
    fs.chmodSync(target, 0o666);
    console.log("chmod successful");
  } catch (e) {
    console.log("chmod failed:", e.message);
  }
  try {
    // try renaming
    const newPath = target + '.old';
    fs.renameSync(target, newPath);
    console.log("Rename successful!");
    fs.unlinkSync(newPath);
    console.log("Unlink after rename successful!");
  } catch (e) {
    console.log("Rename failed:", e.message);
  }
}
