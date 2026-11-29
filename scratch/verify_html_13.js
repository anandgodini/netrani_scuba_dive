const fs = require('fs');
const html = fs.readFileSync('.next/server/app/blog/murudeshwar-scuba-dive-price-guide.html', 'utf8');
const regex = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g;
let match;
while ((match = regex.exec(html)) !== null) {
  try {
    const parsed = JSON.parse(match[1]);
    if (Array.isArray(parsed)) {
      console.log('Array types:', parsed.map(x => x['@type']));
    }
  } catch (e) {
    console.error('Parse error:', e);
  }
}
