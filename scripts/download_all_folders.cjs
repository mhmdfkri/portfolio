const https = require('https');
const fs = require('fs');
const path = require('path');

const folders = [
  { name: 'Fasilitator', id: '18D8G8I9AKQUVaxMTp_c6vW3KC4lKQ6aG' },
  { name: 'Kaderisasi', id: '1DTBqeye3h27z-fodqVnirX2V4dGLFSSS' },
  { name: 'Kepanitiaan', id: '1HPbxJE8fP32UaL2tIQ-oDKKlDDJ7P4tC' },
  { name: 'Kompetensi', id: '1ikuLwwNYvLf4kTBQhIzp0GTrebhfOcTx' },
  { name: 'Kursus', id: '1lOlZJqpTgb3UX3Q3tuATMgzbVn1M_k53' }
];

const scratchDir = path.join(__dirname, '..', 'artifacts', '42a49f9e-23e2-4c4e-b526-c269d5a9938c', 'scratch');
if (!fs.existsSync(scratchDir)) {
  fs.mkdirSync(scratchDir, { recursive: true });
}

function downloadFolder(index) {
  if (index >= folders.length) {
    console.log("All subfolders downloaded.");
    return;
  }
  const folder = folders[index];
  const url = `https://drive.google.com/drive/folders/${folder.id}?usp=drive_link`;
  console.log(`Downloading ${folder.name} (${folder.id})...`);
  
  const options = {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
    }
  };
  
  https.get(url, options, (res) => {
    let data = '';
    res.on('data', (chunk) => {
      data += chunk;
    });
    res.on('end', () => {
      console.log(`Downloaded ${folder.name}, length: ${data.length}`);
      const dest = path.join(scratchDir, `drive_${folder.name}.html`);
      fs.writeFileSync(dest, data, 'utf-8');
      downloadFolder(index + 1);
    });
  }).on('error', (err) => {
    console.error(`Error downloading ${folder.name}:`, err);
    downloadFolder(index + 1);
  });
}

downloadFolder(0);
