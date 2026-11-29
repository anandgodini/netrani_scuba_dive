const fs = require('fs');
const path = require('path');

const htmlPath = path.join(__dirname, '..', '.next', 'server', 'app', 'blog', 'murudeshwar-scuba-dive-discover-underwater-world.html');
if (!fs.existsSync(htmlPath)) {
  console.error("HTML file not found:", htmlPath);
  process.exit(1);
}

const html = fs.readFileSync(htmlPath, 'utf8');

// Title
const titleMatch = html.match(/<title>([^<]+)<\/title>/);
console.log("Page Title:", titleMatch ? titleMatch[1] : "NONE");

// Canonical
const canonicalMatch = html.match(/<link[^>]+rel="canonical"[^>]*href="([^"]+)"/);
console.log("Canonical:", canonicalMatch ? canonicalMatch[1] : "NONE");

// Meta description
const descMatch = html.match(/<meta[^>]+name="description"[^>]*content="([^"]+)"/);
console.log("Meta description:", descMatch ? descMatch[1] : "NONE");

// Count H1
const h1Matches = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/gi);
console.log("H1 Count:", h1Matches ? h1Matches.length : 0);
if (h1Matches) {
  console.log("H1 text:", h1Matches[0].replace(/<[^>]+>/g, '').trim());
}

// JSON-LD scripts
const jsonLdMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/i);
if (jsonLdMatch) {
  const parsed = JSON.parse(jsonLdMatch[1]);
  console.log("JSON-LD scripts parsed successfully! Types:", Array.isArray(parsed) ? parsed.map(p => p['@type']) : parsed['@type']);
}
