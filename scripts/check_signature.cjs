const fs = require('fs');
const path = require('path');

const logosDir = path.join(__dirname, '..', 'artifacts', 'personal-brand', 'public', 'logos');
const files = ['logo_unpad.jpg', 'logo_bnsp.png', 'logo_dicoding.png'];

for (const file of files) {
  const p = path.join(logosDir, file);
  if (!fs.existsSync(p)) continue;
  const buffer = fs.readFileSync(p);
  const hex = buffer.slice(0, 4).toString('hex').toUpperCase();
  console.log(`${file} first 4 bytes (hex): ${hex}`);
  
  if (hex === '89504E47') {
    console.log(`- ${file} is a PNG`);
  } else if (hex.startsWith('FFD8')) {
    console.log(`- ${file} is a JPEG`);
  } else {
    console.log(`- ${file} is unknown: ${hex}`);
  }
}
