const fs = require('fs');
const path = require('path');

const existing = fs.readFileSync(path.join(__dirname, 'existing_murdeshwar_post.txt'), 'utf8');
const parsedOdt = fs.readFileSync(path.join(__dirname, 'parsed_odt_4.txt'), 'utf8');

console.log("Existing post contains 'Can Beginners Try a Scuba Dive in Murdeshwar?'", existing.includes('Can Beginners Try a Scuba Dive in Murdeshwar'));
console.log("Existing post contains 'Why Choose Murudeshwar for a Scuba Diving Experience?'", existing.includes('Why Choose Murudeshwar for a Scuba Diving Experience'));
console.log("Existing post date:", existing.match(/date:\s*["']([^"']+)["']/));
console.log("Existing post title:", existing.match(/title:\s*["']([^"']+)["']/));
