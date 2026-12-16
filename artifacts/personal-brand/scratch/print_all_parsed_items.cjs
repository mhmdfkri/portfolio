const fs = require('fs');
const path = require('path');

const filePath = 'C:\\Users\\ACER\\Downloads\\Fikri-Personal-Website (1)\\Fikri-Personal-Website\\artifacts\\42a49f9e-23e2-4c4e-b526-c269d5a9938c\\scratch\\all_parsed_drive_items.json';

if (!fs.existsSync(filePath)) {
  console.error("JSON file does not exist.");
  process.exit(1);
}

const items = JSON.parse(fs.readFileSync(filePath, 'utf8'));

console.log("=== ALL PARSED ITEMS ===");
items.forEach((item, idx) => {
  console.log(`[${idx+1}] [${item.sourceFile}] ${item.name} -> ID: ${item.id}`);
});
