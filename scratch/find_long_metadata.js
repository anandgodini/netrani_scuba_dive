const fs = require('fs');

const audit = JSON.parse(fs.readFileSync('scratch/full_crawl_audit.json', 'utf8'));

console.log('=== 37 TITLES > 65 CHARACTERS ===');
const longTitles = audit
  .filter(p => p.titleLength > 65 && !p.url.includes('_global-error'))
  .map(p => ({
    url: p.url,
    title: p.title,
    len: p.titleLength
  }));

console.log(`Count: ${longTitles.length}`);
longTitles.forEach((t, i) => {
  console.log(`${i + 1}. [len: ${t.len}] ${t.url}`);
  console.log(`   Current: "${t.title}"`);
});

console.log('\n=== 14 DESCRIPTIONS > 165 CHARACTERS ===');
const longDescs = audit
  .filter(p => p.descLength > 165 && !p.url.includes('_global-error'))
  .map(p => ({
    url: p.url,
    desc: p.description,
    len: p.descLength
  }));

console.log(`Count: ${longDescs.length}`);
longDescs.forEach((d, i) => {
  console.log(`${i + 1}. [len: ${d.len}] ${d.url}`);
  console.log(`   Current: "${d.desc}"`);
});

fs.writeFileSync('scratch/long_titles.json', JSON.stringify(longTitles, null, 2));
fs.writeFileSync('scratch/long_descs.json', JSON.stringify(longDescs, null, 2));
