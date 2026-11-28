const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');

function ensureDir(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

// 1. Copy Alpine.js from node_modules to js/vendor/alpine.min.js
const vendorJsDir = path.join(root, 'js', 'vendor');
ensureDir(vendorJsDir);
const alpineSrc = path.join(root, 'node_modules', 'alpinejs', 'dist', 'cdn.min.js');
const alpineDest = path.join(vendorJsDir, 'alpine.min.js');
if (fs.existsSync(alpineSrc)) {
  fs.copyFileSync(alpineSrc, alpineDest);
  console.log('Copied Alpine.js to js/vendor/alpine.min.js');
}

// 2. Copy local font files from @fontsource to assets/fonts
const fontsDir = path.join(root, 'assets', 'fonts');
ensureDir(fontsDir);

const fontFilesToCopy = [
  { pkg: '@fontsource/cormorant-garamond', file: 'cormorant-garamond-latin-300-normal.woff2' },
  { pkg: '@fontsource/cormorant-garamond', file: 'cormorant-garamond-latin-400-normal.woff2' },
  { pkg: '@fontsource/cormorant-garamond', file: 'cormorant-garamond-latin-400-italic.woff2' },
  { pkg: '@fontsource/cormorant-garamond', file: 'cormorant-garamond-latin-500-normal.woff2' },
  { pkg: '@fontsource/cormorant-garamond', file: 'cormorant-garamond-latin-600-normal.woff2' },
  { pkg: '@fontsource/cormorant-garamond', file: 'cormorant-garamond-latin-700-normal.woff2' },
  { pkg: '@fontsource/plus-jakarta-sans', file: 'plus-jakarta-sans-latin-300-normal.woff2' },
  { pkg: '@fontsource/plus-jakarta-sans', file: 'plus-jakarta-sans-latin-400-normal.woff2' },
  { pkg: '@fontsource/plus-jakarta-sans', file: 'plus-jakarta-sans-latin-500-normal.woff2' },
  { pkg: '@fontsource/plus-jakarta-sans', file: 'plus-jakarta-sans-latin-600-normal.woff2' },
  { pkg: '@fontsource/plus-jakarta-sans', file: 'plus-jakarta-sans-latin-700-normal.woff2' }
];

for (const item of fontFilesToCopy) {
  const src = path.join(root, 'node_modules', item.pkg, 'files', item.file);
  const dest = path.join(fontsDir, item.file);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, dest);
    console.log(`Copied font: ${item.file}`);
  }
}

// 3. Copy and normalize image filenames from Assets/ to assets/images/ (while keeping Assets/ intact)
const srcAssetsDir = path.join(root, 'Assets');
const destImagesDir = path.join(root, 'assets', 'images');
ensureDir(destImagesDir);

if (fs.existsSync(srcAssetsDir)) {
  const files = fs.readdirSync(srcAssetsDir);
  for (const file of files) {
    const fullSrc = path.join(srcAssetsDir, file);
    if (!fs.statSync(fullSrc).isFile()) continue;

    // Also copy with original name into assets/images
    fs.copyFileSync(fullSrc, path.join(destImagesDir, file));

    // Create clean slug aliases for reliable cross-platform URL loading
    const lower = file.toLowerCase();
    if (lower.includes('596375')) {
      fs.copyFileSync(fullSrc, path.join(destImagesDir, 'villa-minimalist-sky.jpg'));
    } else if (lower.includes('home image')) {
      fs.copyFileSync(fullSrc, path.join(destImagesDir, 'villa-twilight-facade.jpg'));
    } else if (lower.includes('puerto rico')) {
      fs.copyFileSync(fullSrc, path.join(destImagesDir, 'coastal-terraces.jpg'));
    } else if (lower.includes('photo editing')) {
      fs.copyFileSync(fullSrc, path.join(destImagesDir, 'courtyard-living-pavilion.jpg'));
    } else if (lower.includes('unlock your dream')) {
      fs.copyFileSync(fullSrc, path.join(destImagesDir, 'sunset-horizon-estate.jpg'));
    }
  }
  console.log('Synchronized property images from Assets/ to assets/images/');
}
