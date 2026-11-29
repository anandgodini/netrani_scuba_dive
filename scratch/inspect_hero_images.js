const fs = require('fs');

const pages = [
  'src/app/page.tsx',
  'src/app/scuba-diving-murudeshwar/page.tsx',
  'src/app/netrani-scuba-diving/page.tsx',
  'src/app/intro-scuba-diving/page.tsx',
  'src/app/bulk-scuba-booking/page.tsx',
  'src/app/team/page.tsx',
  'src/app/how-to-reach-murudeshwar/page.tsx'
];

pages.forEach(p => {
  if (fs.existsSync(p)) {
    const content = fs.readFileSync(p, 'utf8');
    const images = [...content.matchAll(/<Image\s+[^>]+>/gs)].map(m => m[0]);
    console.log(`\n=== ${p} (Found ${images.length} Image tags) ===`);
    images.slice(0, 3).forEach((img, idx) => {
      console.log(`--- Image ${idx + 1} ---`);
      console.log(img);
    });
  } else {
    console.log(`File not found: ${p}`);
  }
});
