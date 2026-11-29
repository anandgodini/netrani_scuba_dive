const fs = require('fs');

const audit = JSON.parse(fs.readFileSync('scratch/full_crawl_audit.json', 'utf8'));

console.log('=== DETAILED SCHEMA ANALYSIS ===\n');

// Inspect Homepage schema
const home = audit.find(p => p.url === 'https://www.netraniscubadive.in');
console.log('--- HOMEPAGE SCHEMAS ---');
if (home) {
  home.jsonLdBlocks.forEach((block, idx) => {
    const items = Array.isArray(block) ? block : [block];
    items.forEach(item => {
      console.log(`Type: ${item['@type']}`);
      if (item['@type'] === 'LocalBusiness' || item['@type'] === 'SportsActivityLocation') {
        console.log('  Name:', item.name);
        console.log('  Telephone:', item.telephone);
        console.log('  Address:', JSON.stringify(item.address));
        console.log('  Geo:', JSON.stringify(item.geo));
        console.log('  PriceRange:', item.priceRange);
      }
      if (item['@type'] === 'Organization') {
        console.log('  Org Name:', item.name);
        console.log('  Org URL:', item.url);
        console.log('  Org Logo:', item.logo);
      }
      if (item['@type'] === 'WebSite') {
        console.log('  WebSite URL:', item.url);
        console.log('  SearchAction:', JSON.stringify(item.potentialAction));
      }
    });
  });
}

// Inspect Service pages schema
const servicePages = [
  'https://www.netraniscubadive.in/scuba-diving-murudeshwar',
  'https://www.netraniscubadive.in/netrani-scuba-diving',
  'https://www.netraniscubadive.in/intro-scuba-diving',
  'https://www.netraniscubadive.in/bulk-scuba-booking',
  'https://www.netraniscubadive.in/gallery',
  'https://www.netraniscubadive.in/contact'
];

servicePages.forEach(u => {
  const p = audit.find(page => page.url === u);
  console.log(`\n--- ${u} SCHEMAS ---`);
  if (p) {
    p.jsonLdBlocks.forEach(b => {
      const items = Array.isArray(b) ? b : [b];
      items.forEach(it => {
        console.log(`  Type: ${it['@type']}, Name: ${it.name || it.headline || '(no name)'}`);
        if (it['@type'] === 'Service' || it['@type'] === 'Product') {
          console.log('    Provider/Seller:', it.provider?.name || it.offers?.seller?.name);
          console.log('    Price:', it.offers?.price || it.offers?.priceRange);
        }
      });
    });
  }
});
