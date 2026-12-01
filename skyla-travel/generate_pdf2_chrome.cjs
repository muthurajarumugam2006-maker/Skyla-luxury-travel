const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

const htmlFile = path.resolve(__dirname, 'SKYLA_Project_Interview_Viva_Preparation_Guide_Tanglish.html');
const pdfFile = path.resolve(__dirname, 'SKYLA_Project_Interview_Viva_Preparation_Guide_Tanglish.pdf');

console.log('HTML Input:', htmlFile);
console.log('Target PDF Output:', pdfFile);

const fileUrl = 'file:///' + htmlFile.replace(/\\/g, '/');

const args = [
  '--headless=new',
  '--disable-gpu',
  '--no-sandbox',
  '--no-pdf-header-footer',
  `--print-to-pdf=${pdfFile}`,
  fileUrl
];

console.log('Spawning Chrome with args:', args);

const chrome = spawn('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', args);

chrome.stdout.on('data', (d) => console.log('stdout:', d.toString()));
chrome.stderr.on('data', (d) => console.log('stderr:', d.toString()));

chrome.on('close', (code) => {
  console.log('Chrome process exited with code:', code);
  if (fs.existsSync(pdfFile)) {
    const stats = fs.statSync(pdfFile);
    console.log(`SUCCESS! Vector PDF generated: ${pdfFile} (${stats.size} bytes)`);
  } else {
    console.error('ERROR: Target PDF not found.');
  }
});
