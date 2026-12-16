const https = require('https');
const fs = require('fs');
const path = require('path');

const url = 'https://drive.google.com/drive/folders/1lXCKWniwjAlkBosy9W10jsjw9ln-mA3r?usp=drive_link';

const options = {
  headers: {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36'
  }
};

https.get(url, options, (res) => {
  let data = '';
  res.on('data', (chunk) => { data += chunk; });
  res.on('end', () => {
    console.log(`Downloaded ${data.length} bytes.`);
    
    // Save raw HTML
    const dest = path.join(__dirname, 'drive.html');
    fs.writeFileSync(dest, data, 'utf8');
    console.log(`Saved raw HTML to ${dest}`);
    
    // Search for known ID
    const targetId = '1xsZ4bCkquEIoQv7HrU2dWVhfu5NZ7B1R';
    const index = data.indexOf(targetId);
    if (index !== -1) {
      console.log(`Found target ID at index ${index}!`);
      console.log('Context:', data.substring(index - 200, index + 300));
    } else {
      console.log('Target ID not found.');
    }
  });
}).on('error', (err) => {
  console.error('Error fetching URL:', err);
});
