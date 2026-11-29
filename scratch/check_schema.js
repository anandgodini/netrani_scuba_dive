const fs = require('fs');
const path = require('path');

const htmlPath = path.join(__dirname, '..', '.next', 'server', 'app', 'blog', 'scuba-dive-in-murdeshwar-netrani-island.html');
const html = fs.readFileSync(htmlPath, 'utf8');

const jsonLdMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/i);
if (jsonLdMatch) {
  const parsed = JSON.parse(jsonLdMatch[1]);
  console.log("JSON-LD keys:", Object.keys(parsed));
  console.log(JSON.stringify(parsed, null, 2).substring(0, 800));
}
