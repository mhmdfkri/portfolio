const fs = require('fs');
const path = require('path');

const folders = ['Fasilitator', 'Kaderisasi', 'Kepanitiaan', 'Kompetensi', 'Kursus'];
const scratchDir = path.join(__dirname, '..', 'artifacts', '42a49f9e-23e2-4c4e-b526-c269d5a9938c', 'scratch');

const results = {};

// Regex explanation:
// \\x5b\\x22([a-zA-Z0-9_-]{25,50})\\x22 -> ["fileId"
// ,\\x5b\\x22([a-zA-Z0-9_-]{25,50})\\x22\\x5d -> ,["parentId"]
// ,\\x22([^\\x22]+)\\x22 -> ,"fileName"
// Note that filename might contain hex escapes like \x20 for space, \x2e for dot, etc.
const itemRegex = /\\x5b\\x22([a-zA-Z0-9_-]{25,50})\\x22,\\x5b\\x22([a-zA-Z0-9_-]{25,50})\\x22\\x5d,\\x22([^\\x22]+)\\x22/g;

function decodeHex(str) {
  return str.replace(/\\x([0-9A-Fa-f]{2})/g, (match, p1) => {
    return String.fromCharCode(parseInt(p1, 16));
  }).replace(/\\/g, ''); // strip backslashes
}

for (const name of folders) {
  const filePath = path.join(scratchDir, `drive_${name}.html`);
  if (!fs.existsSync(filePath)) continue;
  
  const html = fs.readFileSync(filePath, 'utf-8');
  results[name] = [];
  
  let match;
  itemRegex.lastIndex = 0;
  while ((match = itemRegex.exec(html)) !== null) {
    const fileId = match[1];
    const parentId = match[2];
    const rawFileName = match[3];
    const decodedName = decodeHex(rawFileName);
    
    // Skip folders (mime type usually application/vnd.google-apps.folder, let's filter by folder name or extension)
    // If it has parentId equal to the folder's id, it's a child file!
    results[name].push({
      id: fileId,
      parentId: parentId,
      name: decodedName
    });
  }
}

// Dump results to check
console.log("=== Extracted Files ===");
for (const [folder, files] of Object.entries(results)) {
  console.log(`\nFolder: ${folder} (${files.length} items found)`);
  // Filter only items that are actual files (e.g. have .pdf, .png, .jpg, .jpeg, or don't look like folder name)
  const filtered = files.filter(f => {
    // If it matches the folder names themselves, skip
    if (f.name.includes("Sertifikat") && !f.name.includes(".")) return false;
    return true;
  });
  console.log(JSON.stringify(filtered.slice(0, 10), null, 2));
  results[folder] = filtered;
}

fs.writeFileSync(path.join(scratchDir, 'certificates_list.json'), JSON.stringify(results, null, 2));
console.log("\nSaved file list to certificates_list.json");
