const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const HOST = '0.0.0.0';

const srcDir = path.join(__dirname, 'src');

app.use(express.static(srcDir));

app.get('*', (_req, res) => {
  res.sendFile(path.join(srcDir, 'index.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`PawIDE server running at http://${HOST}:${PORT}`);
});
