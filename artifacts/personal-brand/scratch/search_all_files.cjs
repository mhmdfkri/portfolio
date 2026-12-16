const fs = require('fs');
const path = require('path');

const scratchDir = 'C:\\Users\\ACER\\Downloads\\Fikri-Personal-Website (1)\\Fikri-Personal-Website\\artifacts\\42a49f9e-23e2-4c4e-b526-c269d5a9938c\\scratch';

const files = fs.readdirSync(scratchDir).filter(f => f.endsWith('.html') || f.endsWith('.json'));

const keywords = [
  '1xsZ4bCkquEIoQv7HrU2dWVhfu5NZ7B1R', // Dicoding Machine Learning Systems
  '1uS-njGdqPNWcU1JD0IqyyUQVe-cwGat4', // UGM Leadership
  'Dicoding',
  'Machine',
  'Deep',
  'Fabric',
  'Azure',
  'AWS',
  'UGM',
  'Leadership',
  'Komdigi',
  'Kampus',
  'Tut Wuri'
];

console.log("=== SCANNING ALL SCRATCH FILES FOR KEYWORDS ===");

files.forEach(file => {
  const filePath = path.join(scratchDir, file);
  const content = fs.readFileSync(filePath, 'utf8');
  
  keywords.forEach(word => {
    let idx = 0;
    let found = false;
    while ((idx = content.indexOf(word, idx)) !== -1) {
      if (!found) {
        console.log(`\n>>> Found "${word}" in [${file}]`);
        found = true;
      }
      console.log(`Context at idx ${idx}:`);
      console.log(content.substring(Math.max(0, idx - 100), Math.min(content.length, idx + 250)));
      idx += word.length;
      break; // Just print the first occurrence in each file to keep it short
    }
  });
});
