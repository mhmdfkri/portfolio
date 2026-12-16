const fs = require('fs');
const path = require('path');

const scratchDir = 'C:\\Users\\ACER\\Downloads\\Fikri-Personal-Website (1)\\Fikri-Personal-Website\\artifacts\\42a49f9e-23e2-4c4e-b526-c269d5a9938c\\scratch';

const files = fs.readdirSync(scratchDir).filter(f => f.endsWith('.html'));

console.log("=== EXTRACTING FILE NAMES AND IDS FROM ALL HTML FILES ===");

files.forEach(file => {
  const filePath = path.join(scratchDir, file);
  const html = fs.readFileSync(filePath, 'utf8');
  
  console.log(`\n--- Parsing [${file}] ---`);
  
  // We can search for aria-label and ssk patterns.
  // Google Drive HTML structure for file items:
  // aria-label="[filename]" ... ssk='5:auSv138:[id]-0-16'
  // Or data-id="[id]" ... aria-label="[filename]"
  
  // Let's use a regex to find all aria-labels in the file and print them if they look like a certificate file.
  // A certificate file usually ends with .pdf, .png, .jpg or has "Certificate" or "Sertifikat" in it.
  
  // Let's search for data-id matches and look for nearest aria-label or text.
  // We can find all occurrences of: data-id="([a-zA-Z0-9_-]{28,45})"
  const idRegex = /data-id="([a-zA-Z0-9_-]{28,45})"/g;
  let match;
  let count = 0;
  
  // Also search for ssk containing IDs
  // e.g. ssk='5:auSv138:([a-zA-Z0-9_-]{28,45})
  const sskRegex = /ssk='[^']*?:([a-zA-Z0-9_-]{28,45})[-']/g;
  
  const foundItems = new Map(); // id -> filename
  
  // Let's scan using a regex for table row pattern:
  // <tr ... data-id="ID" ... aria-label="FILENAME"
  // Let's search for any data-id and search 500 chars around it for aria-label
  idRegex.lastIndex = 0;
  while ((match = idRegex.exec(html)) !== null) {
    const id = match[1];
    if (id.length < 28) continue;
    
    // Search around index
    const start = Math.max(0, match.index - 500);
    const end = Math.min(html.length, match.index + 500);
    const chunk = html.substring(start, end);
    
    const labelMatch = chunk.match(/aria-label="([^"]+)"/);
    if (labelMatch) {
      const filename = labelMatch[1];
      if (!foundItems.has(id)) {
        foundItems.set(id, filename);
      }
    }
  }
  
  sskRegex.lastIndex = 0;
  while ((match = sskRegex.exec(html)) !== null) {
    const id = match[1];
    if (id.length < 28) continue;
    
    const start = Math.max(0, match.index - 500);
    const end = Math.min(html.length, match.index + 500);
    const chunk = html.substring(start, end);
    
    const labelMatch = chunk.match(/aria-label="([^"]+)"/);
    if (labelMatch) {
      const filename = labelMatch[1];
      if (!foundItems.has(id)) {
        foundItems.set(id, filename);
      }
    }
  }
  
  if (foundItems.size > 0) {
    console.log(`Found ${foundItems.size} items:`);
    for (const [id, name] of foundItems.entries()) {
      console.log(`- ID: ${id} -> Name: ${name}`);
    }
  } else {
    console.log("No items found using regex.");
  }
});
