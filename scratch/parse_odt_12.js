const fs = require('fs');
const path = require('path');

const contentXmlPath = path.join(__dirname, 'odt_extracted_12', 'content.xml');
if (!fs.existsSync(contentXmlPath)) {
  console.error("File not found:", contentXmlPath);
  process.exit(1);
}

const xml = fs.readFileSync(contentXmlPath, 'utf8');

// Parse text lines
const tagRegex = /<text:(p|h|list-item|table-cell)[^>]*>(.*?)<\/text:\1>/gs;
let match;
const lines = [];

while ((match = tagRegex.exec(xml)) !== null) {
  const type = match[1];
  let text = match[2];
  text = text.replace(/<[^>]+>/g, '').trim();
  if (text) {
    lines.push(`[${type}] ${text}`);
  }
}

console.log("Total lines extracted:", lines.length);
console.log("\n--- FIRST 40 LINES ---");
console.log(lines.slice(0, 40).join('\n'));
console.log("\n--- LAST 30 LINES ---");
console.log(lines.slice(-30).join('\n'));

fs.writeFileSync(path.join(__dirname, 'parsed_odt_12.txt'), lines.join('\n'), 'utf8');
console.log("\nFull text saved to scratch/parsed_odt_12.txt");

// Check links
const linkRegex = /<text:a[^>]*xlink:href="([^"]*)"[^>]*>(.*?)<\/text:a>/gs;
console.log("\n--- EMBEDDED LINKS ---");
while ((match = linkRegex.exec(xml)) !== null) {
  const url = match[1];
  const text = match[2].replace(/<[^>]+>/g, '').trim();
  console.log(`Text: "${text}" -> URL: "${url}"`);
}
