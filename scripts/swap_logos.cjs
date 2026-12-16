const fs = require('fs');
const path = require('path');

const srcDir = 'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\42a49f9e-23e2-4c4e-b526-c269d5a9938c';
const destDir = path.join(__dirname, '..', 'artifacts', 'personal-brand', 'public', 'logos');

// Swapping mappings based on user feedback:
// - media__1784337508527.jpg is the Dicoding logo
// - media__1784337623419.png is the UNPAD logo
// - media__1784337592116.png is the BNSP logo

// Delete the old swapped files if they exist to prevent confusion:
const oldFiles = ['logo_unpad.jpg', 'logo_dicoding.png'];
for (const file of oldFiles) {
  const p = path.join(destDir, file);
  if (fs.existsSync(p)) {
    fs.unlinkSync(p);
    console.log(`Deleted old file: ${p}`);
  }
}

// Copy the new correct mappings:
const copies = [
  { src: 'media__1784337508527.jpg', dest: 'logo_dicoding.jpg' },
  { src: 'media__1784337623419.png', dest: 'logo_unpad.png' },
  { src: 'media__1784337592116.png', dest: 'logo_bnsp.png' }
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
