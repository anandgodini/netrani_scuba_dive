const fs = require('fs');
const path = require('path');

const contentXmlPath = path.join(__dirname, 'odt_extracted_4', 'content.xml');
const xml = fs.readFileSync(contentXmlPath, 'utf8');

const linkRegex = /<text:a[^>]*xlink:href="([^"]*)"[^>]*>(.*?)<\/text:a>/gs;
let match;
console.log("--- EMBEDDED LINKS ---");
while ((match = linkRegex.exec(xml)) !== null) {
  const url = match[1];
  const text = match[2].replace(/<[^>]+>/g, '').trim();
  console.log(`Text: "${text}" -> URL: "${url}"`);
}
