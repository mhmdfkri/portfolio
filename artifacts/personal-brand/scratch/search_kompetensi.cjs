const fs = require('fs');
const path = require('path');

const filePath = 'C:\\Users\\ACER\\Downloads\\Fikri-Personal-Website (1)\\Fikri-Personal-Website\\artifacts\\42a49f9e-23e2-4c4e-b526-c269d5a9938c\\scratch\\drive_Kompetensi.html';

if (!fs.existsSync(filePath)) {
  console.error("drive_Kompetensi.html does not exist.");
  process.exit(1);
}

const html = fs.readFileSync(filePath, 'utf8');
console.log(`Loaded Kompetensi HTML of length ${html.length}`);

// We want to find keywords like "Machine Learning", "Fabric", "Azure", "AWS", "Kiro", "Dicoding", "Komdigi", "Leadership", "Tut Wuri"
const searchTerms = ['Machine', 'Deep', 'AWS', 'Fabric', 'Azure', 'Kiro', 'Dicoding', 'Komdigi', 'Kampus', 'Leadership', 'UGM'];

searchTerms.forEach(term => {
  let idx = 0;
  let matchesCount = 0;
  while ((idx = html.indexOf(term, idx)) !== -1) {
    matchesCount++;
    console.log(`\nMatch for "${term}" #${matchesCount} at index ${idx}:`);
    console.log(html.substring(Math.max(0, idx - 150), Math.min(html.length, idx + 250)));
    idx += term.length;
    if (matchesCount >= 10) {
      console.log(`Truncating further matches for "${term}"`);
      break;
    }
  }
});
