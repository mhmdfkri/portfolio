const https = require('https');
const fs = require('fs');

const fileMappings = [
  { id: '1h_AsL1le4SjhzJKe-cQKBOyDZNn29vtE', course: '86' },
  { id: '1o8Xovg_QoPaJGORle6QL5NlSOELnCOm3', course: '184' },
  { id: '1Wjb9pZMi6n4g2WW7b-f2MXZQggvhUe7a', course: '185' },
  { id: '12YGtPK8nI_4OLxfAckCv6LKD9RaQU4OT', course: '251' },
  { id: '1XtpskWRiycZ7x8-0FCqDOv1CsF7M-V_R', course: '653' },
  { id: '1Z6oE7E6f6ZHYgEm8KCTcQzBMMJ_1B8Om', course: '708' },
  { id: '1xsZ4bCkquEIoQv7HrU2dWVhfu5NZ7B1R', course: '713' },
  { id: '1hDZ_plMIQ0q5LMOUq--pUWzhJdfHf84D', course: '862' },
  { id: '1cgXyTvajJsBoxCizSK333TjpSLKNJ_Ih', course: '867' },
  { id: '1PUKwN1O7uNoY9oJzWUNzRiumDhoTEC3U', course: '899' },
  { id: '1udB6NY5TubnRfNrY3CzX35681vu0VQw5', course: '902' },
  { id: '1cZtYroqtiJGSMRSWQexY2CwZZDUtwRu7', course: '929' }
];

const credentials = [
  { name: 'Membangun Sistem Machine Learning', certNo: '1RXYW86M3ZVM' },
  { name: 'Belajar Fundamental Deep Learning', certNo: '72ZDJWMVJZYW' },
  { name: 'Belajar Dasar Cloud dan Gen AI di AWS', certNo: '6RPN75Y64X2M' },
  { name: 'Spec-Driven Development dengan Kiro', certNo: '1OP8R84Y1ZQK' },
  { name: 'Belajar Fundamental Pemrosesan Data', certNo: 'EYX4QNRKJPDL' },
  { name: 'Membangun Aplikasi Gen AI dengan Microsoft Azure', certNo: '07Z6766YRPQR' },
  { name: 'Belajar Machine Learning untuk Pemula', certNo: 'L4PQ9LL94PO1' },
  { name: 'Penerapan Data Science dengan Microsoft Fabric', certNo: 'MEPJO1VNJZ3V' },
  { name: 'Memulai Pemrograman dengan Python', certNo: '07Z67E1E2PQR' },
  { name: 'Belajar Dasar AI', certNo: 'RVZK0JWEQZD5' },
  { name: 'Belajar Penggunaan Generative AI', certNo: '1OP8RV32LZQK' },
  { name: 'AI Praktis untuk Produktivitas', certNo: 'GRX5WY8DKZ0M' }
];

const options = {
  headers: {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36'
  }
};

function testFile(mappingIndex) {
  if (mappingIndex >= fileMappings.length) {
    console.log("\n=== Finished checking all files. ===");
    return;
  }
  const mapping = fileMappings[mappingIndex];
  const url = `https://drive.google.com/file/d/${mapping.id}/view`;
  
  https.get(url, options, (res) => {
    let data = '';
    res.on('data', chunk => { data += chunk; });
    res.on('end', () => {
      console.log(`\nChecked ID: ${mapping.id} (course_${mapping.course}) -> Length: ${data.length}`);
      
      let matched = false;
      credentials.forEach(cred => {
        if (data.includes(cred.certNo)) {
          console.log(`   MATCH FOUND! -> ${cred.name} (CertNo: ${cred.certNo})`);
          matched = true;
        }
      });
      if (!matched) {
        console.log("   No direct certificate number matched in HTML viewer.");
        
        // Let's print out if there's any file name or other string
        const titleMatch = data.match(/<title>([^<]+)<\/title>/);
        if (titleMatch) {
          console.log(`   Title in HTML: ${titleMatch[1]}`);
        }
      }
      // Check next file
      setTimeout(() => testFile(mappingIndex + 1), 1000);
    });
  }).on('error', err => {
    console.error(`Error on ${mapping.id}:`, err);
    testFile(mappingIndex + 1);
  });
}

testFile(0);
