const fs = require('fs');
const path = require('path');

const scratchDir = 'C:\\Users\\ACER\\Downloads\\Fikri-Personal-Website (1)\\Fikri-Personal-Website\\artifacts\\42a49f9e-23e2-4c4e-b526-c269d5a9938c\\scratch';

const itemRegex = /\\x5b\\x22([a-zA-Z0-9_-]{25,50})\\x22,\\x5b\\x22([a-zA-Z0-9_-]{25,50})\\x22\\x5d,\\x22([^\\x22]+)\\x22/g;

function decodeHex(str) {
  return str.replace(/\\x([0-9A-Fa-f]{2})/g, (match, p1) => {
    return String.fromCharCode(parseInt(p1, 16));
  }).replace(/\\/g, '');
}

const files = fs.readdirSync(scratchDir).filter(f => f.startsWith('drive_') && f.endsWith('.html'));

console.log("=== SCANNING ALL DRIVE HTML FILES ===");
const allItems = [];

for (const file of files) {
  const filePath = path.join(scratchDir, file);
  const html = fs.readFileSync(filePath, 'utf-8');
  
  let match;
  itemRegex.lastIndex = 0;
  while ((match = itemRegex.exec(html)) !== null) {
    const fileId = match[1];
    const parentId = match[2];
    const rawFileName = match[3];
    const decodedName = decodeHex(rawFileName);
    
    // Skip general subfolder name matches
    if (decodedName.includes("Artificial Intelligence") || decodedName.includes("Digital Marketing") || 
        decodedName.includes("Japanese") || decodedName.includes("Leadership") || 
        decodedName.includes("Project Management") || decodedName.includes("Writing")) {
      if (!decodedName.includes(".")) continue;
    }
    
    allItems.push({
      sourceFile: file,
      id: fileId,
      name: decodedName
    });
  }
}

console.log(`Found total of ${allItems.length} files.`);
fs.writeFileSync(path.join(scratchDir, 'all_parsed_drive_items.json'), JSON.stringify(allItems, null, 2));

// Print items containing keywords
const searchKeywords = ['Dicoding', 'Machine', 'Deep', 'AWS', 'Fabric', 'Kampus', 'Leadership', 'UGM', 'Komdigi', 'Sertifikat'];
console.log("\n=== KEYWORD MATCHES ===");
for (const item of allItems) {
  if (searchKeywords.some(kw => item.name.toLowerCase().includes(kw.toLowerCase()))) {
    console.log(`- [${item.sourceFile}] ${item.name} -> ID: ${item.id}`);
  }
}
