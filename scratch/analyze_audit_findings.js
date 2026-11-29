const fs = require('fs');

const audit = JSON.parse(fs.readFileSync('scratch/full_crawl_audit.json', 'utf8'));

console.log('=== TECHNICAL SEO AUDIT ANALYSIS ===\n');

// 1. CANONICAL AUDIT
console.log('--- 1. CANONICAL TAGS ---');
const missingCanonical = [];
const mismatchedCanonical = [];
audit.forEach(p => {
  if (!p.canonical) {
    missingCanonical.push(p.url);
  } else {
    // Normalize trailing slash
    const normPage = p.url.replace(/\/$/, '');
    const normCanon = p.canonical.replace(/\/$/, '');
    if (normPage !== normCanon) {
      mismatchedCanonical.push({ page: p.url, canonical: p.canonical });
    }
  }
});
console.log(`Missing canonical tags: ${missingCanonical.length}`);
if (missingCanonical.length) console.log(missingCanonical);
console.log(`Mismatched canonical URLs: ${mismatchedCanonical.length}`);
if (mismatchedCanonical.length) console.log(mismatchedCanonical);

// 2. TITLE TAG AUDIT
console.log('\n--- 2. TITLE TAGS ---');
const titlesMap = {};
const missingTitle = [];
const shortTitles = [];
const longTitles = [];

audit.forEach(p => {
  if (!p.title) {
    missingTitle.push(p.url);
  } else {
    const t = p.title.trim();
    if (!titlesMap[t]) titlesMap[t] = [];
    titlesMap[t].push(p.url);
    if (p.titleLength < 30) shortTitles.push({ url: p.url, title: p.title, len: p.titleLength });
    if (p.titleLength > 65) longTitles.push({ url: p.url, title: p.title, len: p.titleLength });
  }
});
const duplicateTitles = Object.entries(titlesMap).filter(([t, urls]) => urls.length > 1);
console.log(`Missing titles: ${missingTitle.length}`);
console.log(`Duplicate titles: ${duplicateTitles.length}`);
duplicateTitles.forEach(([t, urls]) => console.log(`  "${t}" appears on ${urls.length} pages:\n   ${urls.join('\n   ')}`));
console.log(`Short titles (<30 chars): ${shortTitles.length}`);
console.log(`Long titles (>65 chars): ${longTitles.length}`);

// 3. META DESCRIPTION AUDIT
console.log('\n--- 3. META DESCRIPTIONS ---');
const descMap = {};
const missingDesc = [];
const shortDesc = [];
const longDesc = [];

audit.forEach(p => {
  if (!p.description) {
    missingDesc.push(p.url);
  } else {
    const d = p.description.trim();
    if (!descMap[d]) descMap[d] = [];
    descMap[d].push(p.url);
    if (p.descLength < 70) shortDesc.push({ url: p.url, desc: p.description, len: p.descLength });
    if (p.descLength > 165) longDesc.push({ url: p.url, desc: p.description, len: p.descLength });
  }
});
const duplicateDescs = Object.entries(descMap).filter(([d, urls]) => urls.length > 1);
console.log(`Missing descriptions: ${missingDesc.length}`);
if (missingDesc.length) console.log(missingDesc);
console.log(`Duplicate descriptions: ${duplicateDescs.length}`);
duplicateDescs.forEach(([d, urls]) => console.log(`  "${d.slice(0, 50)}..." on ${urls.length} pages`));
console.log(`Short descriptions (<70 chars): ${shortDesc.length}`);
console.log(`Long descriptions (>165 chars): ${longDesc.length}`);

// 4. HEADINGS AUDIT
console.log('\n--- 4. HEADINGS (H1) ---');
const zeroH1 = [];
const multiH1 = [];

audit.forEach(p => {
  if (p.h1Count === 0) zeroH1.push(p.url);
  if (p.h1Count > 1) multiH1.push({ url: p.url, count: p.h1Count, h1s: p.h1 });
});
console.log(`Pages with 0 H1: ${zeroH1.length}`);
if (zeroH1.length) console.log(zeroH1);
console.log(`Pages with >1 H1: ${multiH1.length}`);
if (multiH1.length) console.log(multiH1);

// 5. IMAGE AUDIT
console.log('\n--- 5. IMAGES & ALT TAGS ---');
let totalImages = 0;
let missingAltImages = [];
let emptyAltImages = [];
let missingDimensions = 0;
let formatCounts = {};

audit.forEach(p => {
  p.images.forEach(img => {
    totalImages++;
    if (img.alt === undefined || img.alt === null) {
      missingAltImages.push({ page: p.url, src: img.src });
    } else if (img.alt === '') {
      emptyAltImages.push({ page: p.url, src: img.src });
    }
    if (!img.width || !img.height) missingDimensions++;
    const ext = (img.src.split('.').pop() || '').split('?')[0].toLowerCase();
    formatCounts[ext] = (formatCounts[ext] || 0) + 1;
  });
});
console.log(`Total images across pages: ${totalImages}`);
console.log(`Images missing alt attribute entirely: ${missingAltImages.length}`);
console.log(`Images with decorative/empty alt="": ${emptyAltImages.length}`);
console.log(`Images without width/height: ${missingDimensions}`);
console.log('Image formats:', formatCounts);

// 6. INTERNAL LINKS AUDIT
console.log('\n--- 6. INTERNAL LINKS & ORPHAN PAGES ---');
const pageUrlsSet = new Set(audit.map(p => p.url));
const incomingLinkCounts = {};
audit.forEach(p => { incomingLinkCounts[p.url] = 0; });

const brokenLinks = [];
audit.forEach(p => {
  p.links.forEach(l => {
    let target = l.href;
    if (target.startsWith('/') || target.includes('netraniscubadive.in')) {
      let fullTarget = target.startsWith('http') ? target : `https://www.netraniscubadive.in${target.startsWith('/') ? '' : '/'}${target}`;
      fullTarget = fullTarget.split('?')[0].split('#')[0].replace(/\/$/, '');
      if (incomingLinkCounts[fullTarget] !== undefined) {
        incomingLinkCounts[fullTarget]++;
      } else if (incomingLinkCounts[fullTarget + '/'] !== undefined) {
        incomingLinkCounts[fullTarget + '/']++;
      } else {
        // Check if it exists in routeUrls
        if (!target.startsWith('/api') && !target.startsWith('/#') && target !== '/' && !target.endsWith('.png') && !target.endsWith('.jpg') && !target.endsWith('.webp')) {
          brokenLinks.push({ source: p.url, target: l.href, text: l.anchorText });
        }
      }
    }
  });
});
console.log(`Potential broken internal links: ${brokenLinks.length}`);
if (brokenLinks.length) console.log(brokenLinks.slice(0, 10));

const orphanPages = Object.entries(incomingLinkCounts).filter(([url, count]) => count === 0);
console.log(`Pages with 0 incoming internal links found during crawl: ${orphanPages.length}`);
if (orphanPages.length) console.log(orphanPages.map(([u]) => u).slice(0, 10));

// 7. STRUCTURED DATA (JSON-LD)
console.log('\n--- 7. STRUCTURED DATA (JSON-LD) ---');
const schemaTypes = {};
const jsonLdErrors = [];
let totalBlocks = 0;

audit.forEach(p => {
  p.jsonLdBlocks.forEach(b => {
    totalBlocks++;
    if (b.error) {
      jsonLdErrors.push({ url: p.url, error: b.error });
      return;
    }
    const items = Array.isArray(b) ? b : [b];
    items.forEach(item => {
      const type = item['@type'];
      if (type) {
        schemaTypes[type] = (schemaTypes[type] || 0) + 1;
      }
    });
  });
});
console.log(`Total JSON-LD blocks: ${totalBlocks}`);
console.log('JSON-LD Syntax Errors:', jsonLdErrors.length);
console.log('Schema Types detected:', schemaTypes);

// 8. SITEMAP AUDIT
console.log('\n--- 8. SITEMAP AUDIT ---');
const sitemapContent = fs.readFileSync('.next/server/app/sitemap.xml.body', 'utf8');
const sitemapUrls = [...sitemapContent.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
console.log(`URLs in XML sitemap: ${sitemapUrls.length}`);
const inAuditNotInSitemap = audit.filter(p => !sitemapUrls.includes(p.url) && !sitemapUrls.includes(p.url.replace(/\/$/, '')));
console.log(`Pages rendered but missing from sitemap: ${inAuditNotInSitemap.length}`);
if (inAuditNotInSitemap.length) console.log(inAuditNotInSitemap.map(p => p.url));
const inSitemapNotInAudit = sitemapUrls.filter(u => !pageUrlsSet.has(u) && !pageUrlsSet.has(u + '/'));
console.log(`URLs in sitemap but not in rendered audit: ${inSitemapNotInAudit.length}`);
if (inSitemapNotInAudit.length) console.log(inSitemapNotInAudit);
