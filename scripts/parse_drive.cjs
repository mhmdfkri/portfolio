const fs = require('fs');
const path = require('path');

const htmlPath = path.join(__dirname, '..', 'artifacts', '42a49f9e-23e2-4c4e-b526-c269d5a9938c', 'scratch', 'drive_raw.html');
if (!fs.existsSync(htmlPath)) {
  console.error("HTML file not found at", htmlPath);
  process.exit(1);
}

const html = fs.readFileSync(htmlPath, 'utf-8');

// In public Google Drive folders, the file data is embedded in a JS array inside a script block.
// Each file item is typically an array that contains:
// [id, name, mimeType, ...]
// Let's find all script blocks or try to match filenames with drive IDs.
// A common structure is:
// ["<id>", "<name>", ... ]
// Let's use a regex to look for strings that look like file objects.
// Let's find all occurrences of strings ending in .pdf, .jpg, .jpeg, .png, etc.

const fileRegex = /"([a-zA-Z0-9_-]{25,50})"\s*,\s*"([^"]+\.(?:pdf|png|jpg|jpeg|gif|doc|docx))"/gi;
const matches = [];
let match;
while ((match = fileRegex.exec(html)) !== null) {
  matches.push({
    id: match[1],
    name: match[2]
  });
}

console.log(`Found ${matches.length} matches via simple regex:`);
console.log(JSON.stringify(matches, null, 2));

// If no matches, let's search for just the filenames and list them to see what format they are in
if (matches.length === 0) {
  console.log("No simple matches. Searching for strings containing '.pdf' or '.png' or '.jpg'...");
  const nameRegex = /"([^"]+\.(?:pdf|png|jpg|jpeg))"/gi;
  const names = [];
  while ((match = nameRegex.exec(html)) !== null) {
    names.push(match[1]);
  }
  console.log(`Found ${names.length} filenames in HTML:`, names.slice(0, 30));
}
