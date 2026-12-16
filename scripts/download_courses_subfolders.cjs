const https = require('https');
const fs = require('fs');
const path = require('path');

const subfolders = [
  { name: 'AI', id: '1x65abAvMz9W8AH2tLC0ihqs1KKiaXNFC' },
  { name: 'Marketing', id: '1_jyjhIGa1bDRk50O-WhLScJ4A-te-fYA' },
  { name: 'Japanese', id: '1R7WkV0faZ7XEOWLOEQQyPvoFT9NNY9CE' },
  { name: 'Leadership', id: '1S0BVotaX3-Mo8I6GMz3G9CaSRaPO2hKt' },
  { name: 'Management', id: '1E38ouHR4hEV3YR0w52GjWgs_h2dq-Kgx' },
  { name: 'Writing', id: '1O8ANzvcZz0A41ofNY9ViVsXEboY5wzGa' }
];

const scratchDir = path.join(__dirname, '..', 'artifacts', '42a49f9e-23e2-4c4e-b526-c269d5a9938c', 'scratch');

function downloadSubfolder(index) {
  if (index >= subfolders.length) {
    console.log("All Course subfolders downloaded.");
    return;
  }
  const folder = subfolders[index];
  const url = `https://drive.google.com/drive/folders/${folder.id}?usp=drive_link`;
  console.log(`Downloading Course Subfolder: ${folder.name} (${folder.id})...`);
  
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
      console.log(`Downloaded Course ${folder.name}, length: ${data.length}`);
      const dest = path.join(scratchDir, `drive_course_${folder.name}.html`);
      fs.writeFileSync(dest, data, 'utf-8');
      downloadSubfolder(index + 1);
    });
  }).on('error', (err) => {
    console.error(`Error downloading Course ${folder.name}:`, err);
    downloadSubfolder(index + 1);
  });
}

downloadSubfolder(0);
