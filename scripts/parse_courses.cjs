const fs = require('fs');
const path = require('path');

const folders = ['Fasilitator', 'Kaderisasi', 'Kepanitiaan', 'Kompetensi'];
const courseFolders = ['AI', 'Marketing', 'Japanese', 'Leadership', 'Management', 'Writing'];
const scratchDir = path.join(__dirname, '..', 'artifacts', '42a49f9e-23e2-4c4e-b526-c269d5a9938c', 'scratch');

const results = {};

const itemRegex = /\\x5b\\x22([a-zA-Z0-9_-]{25,50})\\x22,\\x5b\\x22([a-zA-Z0-9_-]{25,50})\\x22\\x5d,\\x22([^\\x22]+)\\x22/g;

function decodeHex(str) {
  return str.replace(/\\x([0-9A-Fa-f]{2})/g, (match, p1) => {
    return String.fromCharCode(parseInt(p1, 16));
  }).replace(/\\/g, '');
}

// Parse main folders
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
    
    if (decodedName.includes("Sertifikat") && !decodedName.includes(".")) continue;
    results[name].push({
      id: fileId,
      parentId: parentId,
      name: decodedName
    });
  }
}

// Parse course folders
results['Kursus'] = {};
for (const name of courseFolders) {
  const filePath = path.join(scratchDir, `drive_course_${name}.html`);
  if (!fs.existsSync(filePath)) continue;
  const html = fs.readFileSync(filePath, 'utf-8');
  results['Kursus'][name] = [];
  
  let match;
  itemRegex.lastIndex = 0;
  while ((match = itemRegex.exec(html)) !== null) {
    const fileId = match[1];
    const parentId = match[2];
    const rawFileName = match[3];
    const decodedName = decodeHex(rawFileName);
    
    if (decodedName.includes("Artificial Intelligence") || decodedName.includes("Digital Marketing") || decodedName.includes("Japanese") || decodedName.includes("Leadership") || decodedName.includes("Project Management") || decodedName.includes("Writing")) {
      if (!decodedName.includes(".")) continue;
    }
    results['Kursus'][name].push({
      id: fileId,
      parentId: parentId,
      name: decodedName
    });
  }
}

// Output summary
console.log("=== COMBINED CERTIFICATES ===");
for (const [folder, files] of Object.entries(results)) {
  if (folder === 'Kursus') {
    for (const [sub, subFiles] of Object.entries(files)) {
      console.log(`Course subfolder: ${sub} (${subFiles.length} items)`);
      console.log(subFiles.slice(0, 5));
    }
  } else {
    console.log(`Main folder: ${folder} (${files.length} items)`);
    console.log(files.slice(0, 5));
  }
}

fs.writeFileSync(path.join(scratchDir, 'certificates_combined.json'), JSON.stringify(results, null, 2));
console.log("Saved combined list to certificates_combined.json");
