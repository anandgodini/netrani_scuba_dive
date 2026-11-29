const fs = require('fs');
const path = require('path');

// Recursively find all .html files in .next/server/app
function findHtmlFiles(dir, baseDir = dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  for (const file of list) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      results = results.concat(findHtmlFiles(fullPath, baseDir));
    } else if (file.endsWith('.html') && !file.includes('_not-found')) {
      results.push(fullPath);
    }
  }
  return results;
}

const htmlFiles = findHtmlFiles('.next/server/app');
console.log(`Found ${htmlFiles.length} rendered HTML pages to audit.`);

const auditResults = [];
const allInternalLinks = new Set();
const routeUrls = new Set();

htmlFiles.forEach((filePath) => {
  const relative = path.relative('.next/server/app', filePath);
  let routePath = relative.replace(/\\/g, '/').replace(/\.html$/, '');
  if (routePath === 'index') routePath = '';
  const pageUrl = `https://www.netraniscubadive.in${routePath ? '/' + routePath : ''}`;
  routeUrls.add(pageUrl);

  const html = fs.readFileSync(filePath, 'utf8');

  // Canonical
  const canonicalMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i);
  const canonical = canonicalMatch ? canonicalMatch[1] : null;

  // Title
  const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
  const title = titleMatch ? titleMatch[1] : null;

  // Meta Description
  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
  const description = descMatch ? descMatch[1] : null;

  // Robots meta
  const robotsMatch = html.match(/<meta\s+name="robots"\s+content="([^"]*)"/i);
  const robots = robotsMatch ? robotsMatch[1] : null;

  // Language
  const langMatch = html.match(/<html[^>]*lang="([^"]*)"/i);
  const lang = langMatch ? langMatch[1] : null;

  // Viewport
  const viewportMatch = html.match(/<meta\s+name="viewport"\s+content="([^"]*)"/i);
  const viewport = viewportMatch ? viewportMatch[1] : null;

  // Headings
  const h1Matches = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)].map(m => m[1].replace(/<[^>]+>/g, '').trim());
  const h2Matches = [...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/gi)].map(m => m[1].replace(/<[^>]+>/g, '').trim());
  const h3Matches = [...html.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/gi)].map(m => m[1].replace(/<[^>]+>/g, '').trim());

  // Images
  const imgMatches = [...html.matchAll(/<img([^>]+)>/gi)];
  const images = imgMatches.map(m => {
    const rawAttrs = m[1];
    const src = (rawAttrs.match(/src="([^"]+)"/i) || [])[1] || '';
    const alt = (rawAttrs.match(/alt="([^"]*)"/i) || [])[1];
    const width = (rawAttrs.match(/width="([^"]+)"/i) || [])[1] || null;
    const height = (rawAttrs.match(/height="([^"]+)"/i) || [])[1] || null;
    const loading = (rawAttrs.match(/loading="([^"]+)"/i) || [])[1] || null;
    return { src, alt, width, height, loading };
  });

  // Internal Links
  const linkMatches = [...html.matchAll(/<a\s+[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi)];
  const links = linkMatches.map(m => {
    const href = m[1];
    const anchorText = m[2].replace(/<[^>]+>/g, '').trim();
    if (href.startsWith('/') || href.includes('netraniscubadive.in')) {
      let norm = href;
      if (norm.startsWith('https://www.netraniscubadive.in')) norm = norm.replace('https://www.netraniscubadive.in', '');
      if (!norm) norm = '/';
      norm = norm.split('?')[0].split('#')[0];
      allInternalLinks.add(norm);
    }
    return { href, anchorText };
  });

  // Open Graph
  const ogTitle = (html.match(/<meta\s+property="og:title"\s+content="([^"]*)"/i) || [])[1] || null;
  const ogDesc = (html.match(/<meta\s+property="og:description"\s+content="([^"]*)"/i) || [])[1] || null;
  const ogImage = (html.match(/<meta\s+property="og:image"\s+content="([^"]*)"/i) || [])[1] || null;
  const ogUrl = (html.match(/<meta\s+property="og:url"\s+content="([^"]*)"/i) || [])[1] || null;

  // JSON-LD
  const jsonLdBlocks = [];
  const scriptMatches = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)];
  scriptMatches.forEach(sm => {
    try {
      const parsed = JSON.parse(sm[1]);
      jsonLdBlocks.push(parsed);
    } catch (e) {
      jsonLdBlocks.push({ error: e.message, raw: sm[1].slice(0, 100) });
    }
  });

  auditResults.push({
    file: relative,
    url: pageUrl,
    canonical,
    title,
    titleLength: title ? title.length : 0,
    description,
    descLength: description ? description.length : 0,
    robots,
    lang,
    viewport,
    h1Count: h1Matches.length,
    h1: h1Matches,
    h2Count: h2Matches.length,
    h3Count: h3Matches.length,
    imagesCount: images.length,
    imagesWithoutAlt: images.filter(img => img.alt === undefined || img.alt === null),
    emptyAlt: images.filter(img => img.alt === ''),
    images,
    linksCount: links.length,
    links,
    ogTitle,
    ogDesc,
    ogImage,
    ogUrl,
    jsonLdBlocks
  });
});

fs.writeFileSync('scratch/full_crawl_audit.json', JSON.stringify(auditResults, null, 2), 'utf8');
console.log(`Saved audit for ${auditResults.length} pages to scratch/full_crawl_audit.json`);
