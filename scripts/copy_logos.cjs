const fs = require('fs');
const path = require('path');

const srcDir = 'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\42a49f9e-23e2-4c4e-b526-c269d5a9938c';
const destDir = path.join(__dirname, '..', 'artifacts', 'personal-brand', 'public', 'logos');

if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true });
}

// Uploaded files:
// 1. media__1784337508527.jpg (28.8 KB)
// 2. media__1784337592116.png (49.9 KB)
// 3. media__1784337623419.png (686 KB)

// Let's copy them first
const files = [
  { src: 'media__1784337508527.jpg', dest: 'logo_unpad.jpg' }, // UNPAD logo is often a circular crest, might be the JPG or PNG
  { src: 'media__1784337592116.png', dest: 'logo_bnsp.png' },
  { src: 'media__1784337623419.png', dest: 'logo_dicoding.png' }
];

for (const file of files) {
  const srcPath = path.join(srcDir, file.src);
  const destPath = path.join(destDir, file.dest);
  if (fs.existsSync(srcPath)) {
    fs.copyFileSync(srcPath, destPath);
    console.log(`Copied ${file.src} to ${destPath}`);
  } else {
    console.error(`Source file not found: ${srcPath}`);
  }
}
