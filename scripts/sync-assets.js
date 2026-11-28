import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const root = path.resolve(__dirname, '..');

function ensureDir(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

const publicImages = path.join(root, 'public', 'assets', 'images');
const publicInteriors = path.join(publicImages, 'interiors');
const publicVideos = path.join(root, 'public', 'assets', 'video');
const publicIcons = path.join(root, 'public', 'assets', 'icons');
ensureDir(publicImages);
ensureDir(publicInteriors);
ensureDir(publicVideos);
ensureDir(publicIcons);

// 1. Sync & losslessly trim Hero Section animated WebP before the "NICOLAS GROUP" outro (frames 0..2323, 77.544s, loops=0)
function trimAnimatedWebpFrames(srcPath, destPath, maxFrames) {
  const buf = fs.readFileSync(srcPath);
  if (
    buf.length < 12 ||
    buf.toString('ascii', 0, 4) !== 'RIFF' ||
    buf.toString('ascii', 8, 12) !== 'WEBP'
  ) {
    fs.copyFileSync(srcPath, destPath);
    return { frames: 0, bytes: buf.length };
  }

  let off = 12;
  let frameCount = 0;
  let cutOffset = buf.length;

  while (off + 8 <= buf.length) {
    const fourcc = buf.toString('ascii', off, off + 4);
    const size = buf.readUInt32LE(off + 4);
    const nextOff = off + 8 + size + (size % 2);
    if (fourcc === 'ANMF') {
      if (frameCount >= maxFrames) {
        cutOffset = off;
        break;
      }
      frameCount++;
    } else if (fourcc === 'ANIM' && off + 14 <= buf.length) {
      // Ensure infinite replay (loops = 0)
      buf.writeUInt16LE(0, off + 12);
    }
    off = nextOff;
  }

  const trimmed = Buffer.from(buf.subarray(0, cutOffset));
  trimmed.writeUInt32LE(trimmed.length - 8, 4);
  fs.writeFileSync(destPath, trimmed);
  return { frames: frameCount, bytes: trimmed.length };
}

const heroDirCandidates = [
  path.join(root, 'Assets', 'Hero section'),
  path.join(root, 'Assets', 'Hero Section video')
];
for (const oldName of [
  'hero-architectural-showcase.webp',
  'hero-showcase-hq.webp',
  'hero-section-video.webp'
]) {
  const stalePath = path.join(publicVideos, oldName);
  if (fs.existsSync(stalePath)) {
    fs.unlinkSync(stalePath);
  }
}
for (const dir of heroDirCandidates) {
  if (!fs.existsSync(dir)) continue;
  const webpFiles = fs
    .readdirSync(dir)
    .filter((f) => f.toLowerCase().endsWith('.webp'))
    .map((f) => ({ name: f, mtimeMs: fs.statSync(path.join(dir, f)).mtimeMs }))
    .sort((a, b) => b.mtimeMs - a.mtimeMs);
  const chosen =
    webpFiles.find((f) => f.name === 'Hero section video.WEBP.webp') ||
    webpFiles[0];
  if (chosen) {
    // Keep frames 0..2323 (2,324 frames = 77.544s), cutting right before frame 2324 ("NICOLAS GROUP" outro)
    const dest = path.join(publicVideos, 'hero-section-trimmed.webp');
    const info = trimAnimatedWebpFrames(path.join(dir, chosen.name), dest, 2324);
    console.log(
      `Synced & trimmed Hero animated WebP: ${chosen.name} -> public/assets/video/hero-section-trimmed.webp (${info.frames} frames, ${info.bytes} bytes)`
    );
    break;
  }
}

// 2. Sync Primary Landing Page images from Assets/New designs images/
const newImagesDir = path.join(root, 'Assets', 'New designs images');
if (fs.existsSync(newImagesDir)) {
  const files = fs.readdirSync(newImagesDir);
  for (const file of files) {
    const src = path.join(newImagesDir, file);
    if (!fs.statSync(src).isFile()) continue;

    const lower = file.toLowerCase();
    let destName = null;
    if (file === 'download.jpg') {
      destName = 'card-1-solstice-pavilion.jpg';
    } else if (file === 'download (5).jpg') {
      destName = 'card-2-casa-ulivo.jpg';
    } else if (lower.includes('thinking of selling')) {
      destName = 'card-3-villa-alba.jpg';
    } else if (file === 'download (2).jpg') {
      destName = 'card-4-bahia-terraces.jpg';
    } else if (file === 'download (1).jpg') {
      destName = 'card-5-aurelia-estate.jpg';
    } else if (file === 'download (6).jpg') {
      destName = 'card-6-villa-nocturne.jpg';
    } else if (file === 'download (4).jpg') {
      destName = 'hero-courtyard-living.jpg';
    } else if (lower.includes('sunset dreams')) {
      destName = 'hero-sunset-villa.jpg';
    } else if (lower.includes('closing table')) {
      destName = 'bookings-inspection-bg.jpg';
    }

    if (destName) {
      fs.copyFileSync(src, path.join(publicImages, destName));
      console.log(`Synced ${file} -> public/assets/images/${destName}`);
    }
  }
}

// 3. Sync Additional Screen Assets from Extra images for the other screens if needed/
const extraDir = path.join(newImagesDir, 'Extra images for the other screens if needed');
if (fs.existsSync(extraDir)) {
  const files = fs.readdirSync(extraDir);
  for (const file of files) {
    const src = path.join(extraDir, file);
    if (!fs.statSync(src).isFile()) continue;

    const lower = file.toLowerCase();
    if (lower.endsWith('.webp')) {
      fs.copyFileSync(src, path.join(publicVideos, 'property-details-walkthrough.webp'));
      console.log(`Synced ${file} -> public/assets/video/property-details-walkthrough.webp`);
    } else if (file === 'download (3).jpg') {
      fs.copyFileSync(src, path.join(publicImages, 'auth-login-residence.jpg'));
      console.log(`Synced ${file} -> public/assets/images/auth-login-residence.jpg`);
    } else if (lower.includes('mallorca')) {
      fs.copyFileSync(src, path.join(publicImages, 'auth-register-villa.jpg'));
      console.log(`Synced ${file} -> public/assets/images/auth-register-villa.jpg`);
    } else if (lower.includes('vida residences')) {
      fs.copyFileSync(src, path.join(publicImages, 'details-interior-marina.jpg'));
      console.log(`Synced ${file} -> public/assets/images/details-interior-marina.jpg`);
    } else if (lower.includes('be informed')) {
      fs.copyFileSync(src, path.join(publicImages, 'details-advisor-tour.jpg'));
      console.log(`Synced ${file} -> public/assets/images/details-advisor-tour.jpg`);
    }
  }
}

// 4. Sync all 14 Interior Images from Assets/New designs images/Interior images/
const interiorDir = path.join(newImagesDir, 'Interior images');
if (fs.existsSync(interiorDir)) {
  const interiorMap = {
    'Cozy Living Room_ Modern TV Wall Mount Dream.jpg': 'interior-media-lounge.jpg',
    'download.jpg': 'interior-open-kitchen.jpg',
    'download (1).jpg': 'interior-marble-atrium.jpg',
    'download (2).jpg': 'interior-spa-bath.jpg',
    'download (3).jpg': 'interior-garden-walkway.jpg',
    'download (4).jpg': 'interior-covered-loggia.jpg',
    'download (5).jpg': 'interior-formal-salon.jpg',
    'download (6).jpg': 'interior-cove-lounge.jpg',
    'download 7.jpg': 'interior-floating-stair.jpg',
    'download 8.jpg': 'interior-curved-stair.jpg',
    'download 9.jpg': 'interior-marble-hallway.jpg',
    'download 10.jpg': 'interior-drapery-gallery.jpg',
    'download 11.jpg': 'interior-reception-lounge.jpg',
    'download 12.jpg': 'interior-penthouse-gallery.jpg'
  };

  for (const [srcFile, destFile] of Object.entries(interiorMap)) {
    const src = path.join(interiorDir, srcFile);
    if (fs.existsSync(src)) {
      fs.copyFileSync(src, path.join(publicInteriors, destFile));
      console.log(`Synced interior ${srcFile} -> public/assets/images/interiors/${destFile}`);
    }
  }
}
