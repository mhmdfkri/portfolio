const fs = require('fs');
const path = require('path');

const htmlPath = path.join(__dirname, '..', 'artifacts', '42a49f9e-23e2-4c4e-b526-c269d5a9938c', 'scratch', 'drive_raw.html');
const html = fs.readFileSync(htmlPath, 'utf-8');

// Find all indexes of "Sertifikat" and print context
const keyword = "Sertifikat";
let idx = html.indexOf(keyword);
let count = 0;
while (idx !== -1 && count < 20) {
  const start = Math.max(0, idx - 100);
  const end = Math.min(html.length, idx + 150);
  console.log(`--- Match ${count} (index ${idx}) ---`);
  console.log(html.substring(start, end));
  idx = html.indexOf(keyword, idx + 1);
  count++;
}
