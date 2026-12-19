const http = require('http');
const fs = require('fs');
const v = JSON.parse(fs.readFileSync('node_modules/chalk/package.json')).version;
http.createServer((q, r) => r.end('Service A memakai chalk ' + v + '\n')).listen(3000);
