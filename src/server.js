const https = require('https');
const fs = require('fs');
const express = require('express');
const app = express();
const options = {
  key: fs.readFileSync('key.pem'),
  cert: fs.readFileSync('cert.pem'),
};

app.use(express.static('build')); // Replace 'build' with your build folder
const server = https.createServer(options, app);

server.listen(443, () => {
  console.log('Server running on https://localhost:443/');
});
