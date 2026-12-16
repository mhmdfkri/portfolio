const fs = require('fs');
const path = require('path');

const filePath = 'C:\\Users\\ACER\\Downloads\\Fikri-Personal-Website (1)\\Fikri-Personal-Website\\artifacts\\42a49f9e-23e2-4c4e-b526-c269d5a9938c\\scratch\\drive_Kompetensi.html';

if (!fs.existsSync(filePath)) {
  console.error("drive_Kompetensi.html does not exist.");
  process.exit(1);
}

const html = fs.readFileSync(filePath, 'utf8');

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

console.log("=== SEARCHING FOR CERTIFICATE NUMBERS IN HTML ===");

credentials.forEach(cred => {
  const index = html.indexOf(cred.certNo);
  if (index !== -1) {
    console.log(`Found "${cred.certNo}" (${cred.name}) at index ${index}`);
    console.log(html.substring(Math.max(0, index - 150), Math.min(html.length, index + 250)));
  } else {
    // Search case-insensitively just in case
    const indexLower = html.toLowerCase().indexOf(cred.certNo.toLowerCase());
    if (indexLower !== -1) {
      console.log(`Found case-insensitive "${cred.certNo}" (${cred.name}) at index ${indexLower}`);
    } else {
      console.log(`NOT FOUND: "${cred.certNo}" (${cred.name})`);
    }
  }
});
