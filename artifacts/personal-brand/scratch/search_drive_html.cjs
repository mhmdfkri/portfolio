const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'drive.html');
if (!fs.existsSync(filePath)) {
  console.error("drive.html does not exist!");
  process.exit(1);
}

const html = fs.readFileSync(filePath, 'utf8');
console.log(`Loaded HTML of length ${html.length}`);

const keywords = ['Dicoding', 'Fabric', 'AWS', 'Leadership', 'UGM', 'Machine', 'Learning', 'Fabric', 'Azure', 'Kiro', 'Komdigi', 'Tut Wuri'];
for (const word of keywords) {
  const count = (html.match(new RegExp(word, 'gi')) || []).length;
  console.log(`Keyword "${word}": ${count} matches`);
}

// Let's print out lines matching any scripts that might have initialDataState
const lines = html.split('\n');
for (let i = 0; i < lines.length; i++) {
  const line = lines[i];
  if (line.includes('initialDataState') || line.includes('window.lh') || line.includes('ds:')) {
    console.log(`Line ${i} matches:`, line.substring(0, 300));
  }
}
