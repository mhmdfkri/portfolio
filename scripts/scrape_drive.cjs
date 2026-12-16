const https = require('https');
const fs = require('fs');
const path = require('path');

const url = 'https://drive.google.com/drive/folders/1lXCKWniwjAlkBosy9W10jsjw9ln-mA3r?usp=drive_link';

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
    console.log('Downloaded HTML, length:', data.length);
    const scratchDir = path.join(__dirname, '..', 'artifacts', '42a49f9e-23e2-4c4e-b526-c269d5a9938c', 'scratch');
    if (!fs.existsSync(scratchDir)) {
      fs.mkdirSync(scratchDir, { recursive: true });
    }
    const dest = path.join(scratchDir, 'drive_raw.html');
    fs.writeFileSync(dest, data, 'utf-8');
    console.log('Saved raw HTML to:', dest);
  });
}).on('error', (err) => {
  console.error('Error downloading:', err);
});
