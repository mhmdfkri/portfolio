const fs = require('fs');
const path = require('path');

const srcDir = 'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\42a49f9e-23e2-4c4e-b526-c269d5a9938c';
const destDir = path.join(__dirname, '..', 'artifacts', 'personal-brand', 'public', 'logos');

const copies = [
  { src: 'media__1784357951747.png', dest: 'logo_kemdikbud.png' },
  { src: 'media__1784357951749.png', dest: 'logo_ugm.png' },
  { src: 'media__1784357966343.png', dest: 'logo_komdigi.png' }
];

for (const copy of copies) {
  const srcPath = path.join(srcDir, copy.src);
  const destPath = path.join(destDir, copy.dest);
  if (fs.existsSync(srcPath)) {
    fs.copyFileSync(srcPath, destPath);
    console.log(`Copied ${copy.src} to ${destPath}`);
  } else {
    console.error(`Source not found: ${srcPath}`);
  }
}
