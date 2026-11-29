const https = require('https');
const http = require('http');

async function checkUrl(urlString, followRedirects = 0) {
  return new Promise((resolve) => {
    try {
      const url = new URL(urlString);
      const client = url.protocol === 'https:' ? https : http;
      const req = client.request(urlString, {
        method: 'GET',
        headers: {
          'User-Agent': 'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)',
          'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8'
        },
        timeout: 10000
      }, (res) => {
        let body = '';
        res.on('data', chunk => { if (body.length < 5000) body += chunk; });
        res.on('end', () => {
          resolve({
            url: urlString,
            statusCode: res.statusCode,
            headers: res.headers,
            location: res.headers.location,
            bodySnippet: body.slice(0, 500)
          });
        });
      });
      req.on('error', err => resolve({ url: urlString, error: err.message }));
      req.on('timeout', () => { req.destroy(); resolve({ url: urlString, error: 'Timeout' }); });
      req.end();
    } catch (e) {
      resolve({ url: urlString, error: e.message });
    }
  });
}

async function runAudit() {
  const testUrls = [
    'http://netraniscubadive.in/',
    'https://netraniscubadive.in/',
    'http://www.netraniscubadive.in/',
    'https://www.netraniscubadive.in/',
    'https://www.netraniscubadive.in/robots.txt',
    'https://www.netraniscubadive.in/sitemap.xml',
    'https://www.netraniscubadive.in/gallery',
    'https://www.netraniscubadive.in/gallery/',
    'https://www.netraniscubadive.in/scuba-diving-murudeshwar',
    'https://www.netraniscubadive.in/netrani-scuba-diving',
    'https://www.netraniscubadive.in/intro-scuba-diving',
    'https://www.netraniscubadive.in/bulk-scuba-booking',
    'https://www.netraniscubadive.in/contact',
    'https://www.netraniscubadive.in/team',
    'https://www.netraniscubadive.in/blog',
    'https://www.netraniscubadive.in/blog/netrani-scuba-dive-underwater-world',
    'https://www.netraniscubadive.in/blog/non-existent-page-test-404'
  ];

  console.log('Testing live endpoints...');
  const results = [];
  for (const u of testUrls) {
    const res = await checkUrl(u);
    results.push(res);
    console.log(`${res.statusCode || 'ERR'} | ${res.url} ${res.location ? '-> ' + res.location : ''}`);
  }

  const fs = require('fs');
  fs.writeFileSync('scratch/live_http_results.json', JSON.stringify(results, null, 2));
}

runAudit();
