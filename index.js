const http = require('http');
http.createServer((req,res)=>res.end('FAIZ-X-HACKER-MD is online')).listen(process.env.PORT || 3000);
require('./app.js');
