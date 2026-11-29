const fs = require('fs');
const path = require('path');

const contentXmlPath = path.join(__dirname, 'odt_extracted_4', 'content.xml');
if (!fs.existsSync(contentXmlPath)) {
  console.error("File not found:", contentXmlPath);
  process.exit(1);
}

const xml = fs.readFileSync(contentXmlPath, 'utf8');

// Simple regex parser for OpenDocument text
// Extract text:p and text:h elements
const tagRegex = /<text:(p|h|list-item|table-cell)[^>]*>(.*?)<\/text:\1>/gs;
let match;
const lines = [];

while ((match = tagRegex.exec(xml)) !== null) {
  const type = match[1];
  let text = match[2];
  // Remove inner xml tags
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

fs.writeFileSync(path.join(__dirname, 'parsed_odt_4.txt'), lines.join('\n'), 'utf8');
console.log("\nFull text saved to scratch/parsed_odt_4.txt");
