const fs = require('fs');
const audit = JSON.parse(fs.readFileSync('scratch/full_crawl_audit.json', 'utf8'));

console.log('=== BLOG POSTING SCHEMA CHECK ===');
let blogCount = 0;
let missingFields = {};

audit.forEach(p => {
  p.jsonLdBlocks.forEach(b => {
    const items = Array.isArray(b) ? b : [b];
    items.forEach(it => {
      if (it['@type'] === 'BlogPosting' || it['@type'] === 'Article') {
        blogCount++;
        const required = ['headline', 'description', 'image', 'datePublished', 'author', 'publisher', 'mainEntityOfPage'];
        required.forEach(f => {
          if (!it[f]) {
            missingFields[f] = (missingFields[f] || 0) + 1;
          }
        });
        // Check datePublished format
        if (it.datePublished && !/^\d{4}-\d{2}-\d{2}/.test(it.datePublished)) {
          console.log(`Bad date format on ${p.url}: ${it.datePublished}`);
        }
        // Check author
        if (it.author && typeof it.author !== 'object') {
          console.log(`Author is string on ${p.url}: ${it.author}`);
        }
      }
    });
  });
});

console.log(`Audited ${blogCount} BlogPosting schemas.`);
console.log('Missing properties summary:', missingFields);
