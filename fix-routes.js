const fs = require('fs');
const path = require('path');

const walkSync = function(dir, filelist) {
  const files = fs.readdirSync(dir);
  filelist = filelist || [];
  files.forEach(function(file) {
    if (fs.statSync(dir + '/' + file).isDirectory()) {
      filelist = walkSync(dir + '/' + file, filelist);
    } else {
      if (file.endsWith('.tsx') || file.endsWith('.ts')) {
        filelist.push(path.join(dir, file));
      }
    }
  });
  return filelist;
};

const dirsToSearch = [
  'app/(dashboard)/participant',
  'app/(landing)'
];

let files = [];
dirsToSearch.forEach(dir => {
  const fullPath = path.join(__dirname, dir);
  if (fs.existsSync(fullPath)) {
    files = files.concat(walkSync(fullPath));
  }
});

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  let originalContent = content;
  
  content = content.replace(/\/peserta\/beranda/g, '/participant/home');
  content = content.replace(/\/peserta\/lomba/g, '/participant/competition');
  content = content.replace(/\/peserta\/riwayat-lomba/g, '/participant/history');
  content = content.replace(/\/peserta\/profil/g, '/participant/profile');

  if (content !== originalContent) {
    fs.writeFileSync(file, content, 'utf8');
    console.log(`Updated: ${file}`);
  }
});
