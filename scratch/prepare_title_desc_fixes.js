const fs = require('fs');

const audit = JSON.parse(fs.readFileSync('scratch/full_crawl_audit.json', 'utf8'));

const blogPostsData = JSON.parse(fs.readFileSync('scratch/long_titles.json', 'utf8'));
const blogDescsData = JSON.parse(fs.readFileSync('scratch/long_descs.json', 'utf8'));

console.log('--- ALL 37 TITLES ---');
blogPostsData.forEach((item, idx) => {
  console.log(`${idx + 1}. [len: ${item.len}] ${item.url}`);
  console.log(`   "${item.title}"`);
});

console.log('\n--- ALL 14 DESCRIPTIONS ---');
blogDescsData.forEach((item, idx) => {
  console.log(`${idx + 1}. [len: ${item.len}] ${item.url}`);
  console.log(`   "${item.desc}"`);
});
