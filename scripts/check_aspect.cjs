const fs = require('fs');
const path = require('path');

const logosDir = path.join(__dirname, '..', 'artifacts', 'personal-brand', 'public', 'logos');

function getJpgSize(filePath) {
  const buffer = fs.readFileSync(filePath);
  let i = 4;
  while (i < buffer.length) {
    const marker = buffer.readUInt16BE(i);
    i += 2;
    if (marker === 0xFFC0 || marker === 0xFFC2) {
      const height = buffer.readUInt16BE(i + 3);
      const width = buffer.readUInt16BE(i + 5);
      return { width, height };
    }
    const size = buffer.readUInt16BE(i);
    i += size;
  }
  return null;
}

function getPngSize(filePath) {
  const buffer = fs.readFileSync(filePath);
  // PNG IHDR chunk is at offset 12-29
  // width at 16-19, height at 20-23
  const width = buffer.readUInt32BE(16);
  const height = buffer.readUInt32BE(20);
  return { width, height };
}

const files = ['logo_unpad.jpg', 'logo_bnsp.png', 'logo_dicoding.png'];
for (const file of files) {
  const p = path.join(logosDir, file);
  if (!fs.existsSync(p)) {
    console.log(`${file} does not exist`);
    continue;
  }
  let size = null;
  if (file.endsWith('.jpg')) {
    size = getJpgSize(p);
  } else if (file.endsWith('.png')) {
    size = getPngSize(p);
  }
  if (size) {
    const ratio = size.width / size.height;
    console.log(`${file}: width=${size.width}, height=${size.height}, aspect_ratio=${ratio.toFixed(2)}`);
  } else {
    console.log(`Failed to parse size of ${file}`);
  }
}
