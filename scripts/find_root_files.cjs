const fs = require('fs');
const path = require('path');

const htmlPath = path.join(__dirname, '..', 'artifacts', '42a49f9e-23e2-4c4e-b526-c269d5a9938c', 'scratch', 'drive_raw.html');
const html = fs.readFileSync(htmlPath, 'utf-8');

const itemRegex = /\\x5b\\x22([a-zA-Z0-9_-]{25,50})\\x22,\\x5b\\x22([a-zA-Z0-9_-]{25,50})\\x22\\x5d,\\x22([^\\x22]+)\\x22/g;

function decodeHex(str) {
  return str.replace(/\\x([0-9A-Fa-f]{2})/g, (match, p1) => {
    return String.fromCharCode(parseInt(p1, 16));
  }).replace(/\\/g, '');
}

console.log("=== Root Folder Files ===");
let match;
itemRegex.lastIndex = 0;
while ((match = itemRegex.exec(html)) !== null) {
  const fileId = match[1];
  const parentId = match[2];
  const rawFileName = match[3];
  const decodedName = decodeHex(rawFileName);
  
  // If parentId matches the root folder id, let's print it
  if (parentId === "1lXCKWniwjAlkBosy9W10jsjw9ln-mA3r") {
    console.log(`File: ${decodedName} (ID: ${fileId})`);
  }
}
