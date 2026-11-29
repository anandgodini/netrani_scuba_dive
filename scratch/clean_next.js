const fs = require('fs');
const path = require('path');

const target = path.join(__dirname, '..', '.next', 'server', 'app', 'blog', 'murdeshwar-scuba-dive-discover-netrani-island.segments');
if (fs.existsSync(target)) {
  try {
    fs.unlinkSync(target);
    console.log("Successfully unlinked .segments file");
  } catch (err) {
    console.error("Could not unlink:", err.message);
  }
} else {
  console.log("File does not exist");
}
