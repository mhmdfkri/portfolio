const fs = require('fs');
const path = require('path');

const src = 'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\42a49f9e-23e2-4c4e-b526-c269d5a9938c\\avatar_cheerful_1784348373355.jpg';
const dest = path.join(__dirname, '..', 'artifacts', 'personal-brand', 'public', 'avatar_cheerful.jpg');

if (fs.existsSync(src)) {
  fs.copyFileSync(src, dest);
  console.log(`Successfully copied generated avatar to ${dest}`);
} else {
  console.error(`Source avatar not found at ${src}`);
}
