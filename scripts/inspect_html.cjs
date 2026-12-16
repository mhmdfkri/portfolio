const fs = require('fs');
const path = require('path');

const htmlPath = path.join(__dirname, '..', 'artifacts', '42a49f9e-23e2-4c4e-b526-c269d5a9938c', 'scratch', 'drive_raw.html');
const html = fs.readFileSync(htmlPath, 'utf-8');

// Let's search for "Sertifikat" or "Fikri" in the html
const keywords = ["Sertifikat", "Fikri", "Cert", "Dicoding", "BNSP", "UGM", "Unpad"];
for (const kw of keywords) {
  const count = (html.match(new RegExp(kw, 'gi')) || []).length;
  console.log(`Keyword "${kw}" count:`, count);
}

// Let's search for any script tags containing initData or similar
const scripts = html.match(/<script[^>]*>([\s\S]*?)<\/script>/gi) || [];
console.log(`Total script tags: ${scripts.length}`);
for (let i = 0; i < scripts.length; i++) {
  const content = scripts[i];
  if (content.includes("initData") || content.includes("ds:") || content.includes("window.lh")) {
    console.log(`Script ${i} matches initData/ds/lh, length: ${content.length}`);
    fs.writeFileSync(`scratch/script_${i}.js`, content);
  }
}
