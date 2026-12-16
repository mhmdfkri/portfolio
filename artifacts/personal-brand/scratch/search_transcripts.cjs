const fs = require('fs');
const readline = require('readline');
const path = require('path');

const logFile = 'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\42a49f9e-23e2-4c4e-b526-c269d5a9938c\\.system_generated\\logs\\transcript_full.jsonl';

const rl = readline.createInterface({
  input: fs.createReadStream(logFile),
  output: process.stdout,
  terminal: false
});

console.log("Searching transcript_full.jsonl...");

rl.on('line', (line) => {
  if (line.includes('drive.google.com') && (line.includes('Dicoding') || line.includes('sertifikat') || line.includes('UGM') || line.includes('Komdigi'))) {
    // Print a snippet where the drive link occurs
    const idx = line.indexOf('drive.google.com');
    console.log("MATCH:", line.substring(Math.max(0, idx - 200), Math.min(line.length, idx + 400)));
    console.log("-----------------------------------------");
  }
});

rl.on('close', () => {
  console.log("Search finished.");
});
