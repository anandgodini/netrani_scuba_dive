const { execSync } = require('child_process');
const fs = require('fs');

const files = [
  { name: 'blog-13', file: 'media_1795941379671_2360f53e.odt' },
  { name: 'blog-14', file: 'media_1795941389506_046acafa.odt' },
  { name: 'blog-15', file: 'media_1795941400698_b0aea8f6.odt' },
  { name: 'blog-16', file: 'media_1795941409939_4b462c52.odt' },
  { name: 'blog-17', file: 'media_1795941427341_1b36a0c9.odt' }
];

const dir = 'C:/Users/Reddy ManiDeep/.gemini/antigravity/brain/50733ebb-8788-4098-9455-bdd307572514/.user_uploaded';

for (const item of files) {
  const p = dir + '/' + item.file;
  const tmp = 'scratch/tmp_' + item.name;
  fs.mkdirSync(tmp, { recursive: true });
  execSync(`tar -xf "${p}" -C ${tmp}`);
  const xml = fs.readFileSync(tmp + '/content.xml', 'utf8');
  const titleMatch = xml.match(/<text:p[^>]*>(.*?)<\/text:p>/);
  console.log(item.name, '->', titleMatch ? titleMatch[1].replace(/<[^>]+>/g, '').trim() : 'No title');
}
