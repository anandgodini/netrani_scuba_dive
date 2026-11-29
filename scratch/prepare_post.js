const fs = require('fs');
const path = require('path');

const parsedText = fs.readFileSync(path.join(__dirname, 'parsed_odt_4.txt'), 'utf8');
const lines = parsedText.split('\n');

console.log("Total lines:", lines.length);
