const fs = require('fs');
const path = '.next/server/app/blog/murudeshwar-scuba-dive-near-netrani-island.html';
if (fs.existsSync(path)) {
  const html = fs.readFileSync(path, 'utf8');
  console.log('File size:', html.length);
  const h1Match = html.match(/<h1[^>]*>(.*?)<\/h1>/gi);
  console.log('H1 count:', h1Match ? h1Match.length : 0);
  if (h1Match) console.log('H1 content:', h1Match[0]);
  const canonicalMatch = html.match(/<link rel="canonical" href="([^"]+)"/);
  console.log('Canonical:', canonicalMatch ? canonicalMatch[1] : 'Not found');
  const titleMatch = html.match(/<title>([^<]+)<\/title>/);
  console.log('Title:', titleMatch ? titleMatch[1] : 'Not found');
  const regex = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g;
  let match;
  while ((match = regex.exec(html)) !== null) {
    try {
      const parsed = JSON.parse(match[1]);
      if (Array.isArray(parsed)) {
        console.log('Array types:', parsed.map(x => x['@type']));
      } else {
        console.log('Single type:', parsed['@type']);
      }
    } catch(e) { console.error('Parse error:', e); }
  }
} else {
  console.log('HTML file not found');
}
