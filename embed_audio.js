const fs = require('fs');
const path = require('path');

const mp3Path = path.join(process.env.USERPROFILE, 'Downloads', 'hrudayam-ekkadunnadi-sensongsmp3co_w7rGZddh.mp3');
const stats = fs.statSync(mp3Path);
console.log('File size:', (stats.size / 1024 / 1024).toFixed(2), 'MB');

const mp3Data = fs.readFileSync(mp3Path);
const base64 = mp3Data.toString('base64');
const dataUri = 'data:audio/mpeg;base64,' + base64;

// Read the HTML file
const htmlPath = path.join('c:', 'Users', 'w', 'Desktop', 'sri', 'Durga_Teja_Wedding_Invitation.html');
let html = fs.readFileSync(htmlPath, 'utf8');

// Replace the audio source
html = html.replace(
    /<audio id="bgm" loop preload="auto">\s*<source src="bgm\.mp3" type="audio\/mpeg">\s*<\/audio>/,
    `<audio id="bgm" loop preload="auto">\n        <source src="${dataUri}" type="audio/mpeg">\n    </audio>`
);

fs.writeFileSync(htmlPath, html, 'utf8');
console.log('Done! MP3 embedded as base64 in HTML. New file size:', (Buffer.byteLength(html) / 1024 / 1024).toFixed(2), 'MB');
