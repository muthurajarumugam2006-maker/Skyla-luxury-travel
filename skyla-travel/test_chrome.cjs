const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

const htmlFile = path.resolve(__dirname, 'test.html');
const pdfFile = path.resolve(__dirname, 'test.pdf');

fs.writeFileSync(htmlFile, '<html><body><h1>Chrome Headless Test</h1><p>Visual diagram printing test.</p></body></html>');

const fileUrl = 'file:///' + htmlFile.replace(/\\/g, '/');
const args = [
  '--headless=new',
  '--disable-gpu',
  '--no-sandbox',
  '--no-pdf-header-footer',
  `--print-to-pdf=${pdfFile}`,
  fileUrl
];

console.log('Testing Chrome print...');
const chrome = spawn('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', args);

chrome.on('close', (code) => {
  console.log('Chrome exited with code:', code);
  if (fs.existsSync(pdfFile)) {
    console.log(`SUCCESS! PDF Generated: ${pdfFile} (${fs.statSync(pdfFile).size} bytes)`);
    fs.unlinkSync(pdfFile);
  }
  fs.unlinkSync(htmlFile);
});
