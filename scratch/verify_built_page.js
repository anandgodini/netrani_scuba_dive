const fs = require('fs');
const path = require('path');

const htmlPath = path.join(__dirname, '..', '.next', 'server', 'app', 'blog', 'scuba-dive-in-murdeshwar-netrani-island.html');
if (!fs.existsSync(htmlPath)) {
  console.error("HTML file not found:", htmlPath);
  process.exit(1);
}

const html = fs.readFileSync(htmlPath, 'utf8');

// Check title
const titleMatch = html.match(/<title>([^<]+)<\/title>/);
console.log("Page Title:", titleMatch ? titleMatch[1] : "NONE");

// Check canonical
const canonicalMatch = html.match(/<link[^>]+rel="canonical"[^>]*href="([^"]+)"/);
console.log("Canonical:", canonicalMatch ? canonicalMatch[1] : "NONE");

// Check meta description
const descMatch = html.match(/<meta[^>]+name="description"[^>]*content="([^"]+)"/);
console.log("Meta description:", descMatch ? descMatch[1] : "NONE");

// Count H1
const h1Matches = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/gi);
console.log("H1 Count:", h1Matches ? h1Matches.length : 0);
if (h1Matches) {
  console.log("H1 text:", h1Matches[0].replace(/<[^>]+>/g, '').trim());
}

// Check JSON-LD
const jsonLdMatches = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi);
console.log("JSON-LD scripts found:", jsonLdMatches ? jsonLdMatches.length : 0);
if (jsonLdMatches) {
  jsonLdMatches.forEach((s, idx) => {
    const raw = s.replace(/<script[^>]*>/, '').replace(/<\/script>/, '');
    try {
      const parsed = JSON.parse(raw);
      console.log(`Schema ${idx + 1} type:`, parsed['@type'] || (parsed['@graph'] ? parsed['@graph'].map(g => g['@type']) : 'unknown'));
    } catch (e) {
      console.log(`Schema ${idx + 1} parse error:`, e.message);
    }
  });
}
