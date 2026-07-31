const fs = require('fs');
const https = require('https');
const path = require('path');

const iconsDir = path.join(__dirname, 'public', 'assets', 'icons');
if (!fs.existsSync(iconsDir)) {
  fs.mkdirSync(iconsDir, { recursive: true });
}

const icons = ['user', 'settings', 'edit', 'trash-2', 'plus', 'menu', 'log-out', 'mail', 'phone', 'lock', 'eye', 'eye-off', 'check-circle', 'x-circle', 'activity', 'box', 'shopping-cart', 'shield', 'alert-circle', 'heart', 'calendar', 'home', 'chevron-left', 'stethoscope', 'pill'];

// Map of local file names to current Lucide icon names on GitHub
const renameMap = {
  'edit': 'pencil',
  'check-circle': 'circle-check',
  'x-circle': 'circle-x',
  'alert-circle': 'circle-alert',
  'home': 'house'
};

let completed = 0;
icons.forEach(icon => {
  const downloadName = renameMap[icon] || icon;
  const file = fs.createWriteStream(path.join(iconsDir, `${icon}.svg`));
  https.get(`https://raw.githubusercontent.com/lucide-icons/lucide/main/icons/${downloadName}.svg`, response => {
    response.pipe(file);
    file.on('finish', () => {
      file.close();
      completed++;
      if (completed === icons.length) {
        console.log('All icons downloaded successfully!');
      }
    });
  }).on('error', err => {
    fs.unlink(path.join(iconsDir, `${icon}.svg`));
    console.error(`Error downloading ${icon}:`, err.message);
  });
});
