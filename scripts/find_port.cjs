const http = require('http');

const ports = [5173, 5174, 3000, 3001, 8080];

function checkPort(index) {
  if (index >= ports.length) {
    console.log("No active dev server found on searched ports.");
    return;
  }
  const port = ports[index];
  const req = http.request({
    host: 'localhost',
    port: port,
    path: '/',
    method: 'GET',
    timeout: 1000
  }, (res) => {
    console.log(`ACTIVE PORT FOUND: http://localhost:${port} (Status: ${res.statusCode})`);
  });
  req.on('error', () => {
    checkPort(index + 1);
  });
  req.on('timeout', () => {
    req.destroy();
    checkPort(index + 1);
  });
  req.end();
}

checkPort(0);
