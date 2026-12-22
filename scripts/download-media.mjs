import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const imagesDir = path.join(rootDir, 'public', 'media', 'images');
const videosDir = path.join(rootDir, 'public', 'media', 'videos');

fs.mkdirSync(imagesDir, { recursive: true });
fs.mkdirSync(videosDir, { recursive: true });

// Maps exact Pexels URLs (or fallback by Pexels asset ID) to short readable local names.
const URL_MAP = new Map([
  // Videos (1280p HD or lower for fast loading)
  [
    'https://videos.pexels.com/video-files/39429847/16791017_3840_2160_24fps.mp4',
    {
      downloadUrl: 'https://videos.pexels.com/video-files/39429847/16791017_3840_2160_24fps.mp4',
      localPath: '/media/videos/hero.mp4',
    },
  ],
  [
    'https://videos.pexels.com/video-files/12327828/12327828-hd_1920_1080_24fps.mp4',
    {
      downloadUrl: 'https://videos.pexels.com/video-files/12327828/12327828-hd_1280_720_24fps.mp4',
      localPath: '/media/videos/kitchen.mp4',
    },
  ],
  [
    'https://videos.pexels.com/video-files/12327828/12327828-sd_960_540_24fps.mp4',
    {
      downloadUrl: 'https://videos.pexels.com/video-files/12327828/12327828-hd_1280_720_24fps.mp4',
      localPath: '/media/videos/kitchen.mp4',
    },
  ],

  // Posters & dishes & hall photos
  [
    'https://images.pexels.com/photos/39323513/pexels-photo-39323513.jpeg?auto=compress&cs=tinysrgb&w=1600',
    { localPath: '/media/images/hero-poster.jpg' },
  ],
  [
    'https://images.pexels.com/photos/39323513/pexels-photo-39323513.jpeg?auto=compress&cs=tinysrgb&w=1400',
    { localPath: '/media/images/thali.jpg' },
  ],
  [
    'https://images.pexels.com/photos/39323513/pexels-photo-39323513.jpeg?auto=compress&cs=tinysrgb&w=1200',
    { localPath: '/media/images/thali.jpg' },
  ],
  [
    'https://images.pexels.com/photos/31521713/pexels-photo-31521713.jpeg?auto=compress&cs=tinysrgb&w=1600',
    { localPath: '/media/images/kitchen-poster.jpg' },
  ],
  [
    'https://images.pexels.com/photos/31521713/pexels-photo-31521713.jpeg?auto=compress&cs=tinysrgb&w=1200',
    { localPath: '/media/images/kitchen-poster.jpg' },
  ],
  [
    'https://images.pexels.com/photos/17223837/pexels-photo-17223837.jpeg?auto=compress&cs=tinysrgb&w=1200',
    { localPath: '/media/images/misal.jpg' },
  ],
  [
    'https://images.pexels.com/photos/12392915/pexels-photo-12392915.jpeg?auto=compress&cs=tinysrgb&w=1200',
    { localPath: '/media/images/dosa.jpg' },
  ],
  [
    'https://images.pexels.com/photos/11115801/pexels-photo-11115801.jpeg?auto=compress&cs=tinysrgb&w=1200',
    { localPath: '/media/images/paneer.jpg' },
  ],
  [
    'https://images.pexels.com/photos/17433352/pexels-photo-17433352.jpeg?auto=compress&cs=tinysrgb&w=1200',
    { localPath: '/media/images/vada-pav.jpg' },
  ],
  [
    'https://images.pexels.com/photos/29650995/pexels-photo-29650995.jpeg?auto=compress&cs=tinysrgb&w=1200',
    { localPath: '/media/images/chai.jpg' },
  ],
  [
    'https://images.pexels.com/photos/5504609/pexels-photo-5504609.jpeg?auto=compress&cs=tinysrgb&w=1600',
    { localPath: '/media/images/spices.jpg' },
  ],
  [
    'https://images.pexels.com/photos/5504609/pexels-photo-5504609.jpeg?auto=compress&cs=tinysrgb&w=1200',
    { localPath: '/media/images/spices.jpg' },
  ],
  [
    'https://images.pexels.com/photos/36870366/pexels-photo-36870366.jpeg?auto=compress&cs=tinysrgb&w=2000',
    { localPath: '/media/images/spices-wide.jpg' },
  ],
  [
    'https://images.pexels.com/photos/36870366/pexels-photo-36870366.jpeg?auto=compress&cs=tinysrgb&w=600',
    { localPath: '/media/images/ig-spices.jpg' },
  ],
  [
    'https://images.pexels.com/photos/2387675/pexels-photo-2387675.jpeg?auto=compress&cs=tinysrgb&w=1600',
    { localPath: '/media/images/dining-hall.jpg' },
  ],
  [
    'https://images.pexels.com/photos/2387675/pexels-photo-2387675.jpeg?auto=compress&cs=tinysrgb&w=1200',
    { localPath: '/media/images/dining-hall.jpg' },
  ],
  [
    'https://images.pexels.com/photos/279768/pexels-photo-279768.jpeg?auto=compress&cs=tinysrgb&w=1400',
    { localPath: '/media/images/dining-hall-2.jpg' },
  ],
  [
    'https://images.pexels.com/photos/279768/pexels-photo-279768.jpeg?auto=compress&cs=tinysrgb&w=1200',
    { localPath: '/media/images/dining-hall-2.jpg' },
  ],
  [
    'https://images.pexels.com/photos/13869884/pexels-photo-13869884.jpeg?auto=compress&cs=tinysrgb&w=1400',
    { localPath: '/media/images/interior.jpg' },
  ],
  [
    'https://images.pexels.com/photos/13869884/pexels-photo-13869884.jpeg?auto=compress&cs=tinysrgb&w=1200',
    { localPath: '/media/images/interior.jpg' },
  ],
  [
    'https://images.pexels.com/photos/8818741/pexels-photo-8818741.jpeg?auto=compress&cs=tinysrgb&w=1600',
    { localPath: '/media/images/family.jpg' },
  ],
  [
    'https://images.pexels.com/photos/9345661/pexels-photo-9345661.jpeg?auto=compress&cs=tinysrgb&w=1400',
    { localPath: '/media/images/family-meal.jpg' },
  ],
  [
    'https://images.pexels.com/photos/9345661/pexels-photo-9345661.jpeg?auto=compress&cs=tinysrgb&w=1200',
    { localPath: '/media/images/family-meal.jpg' },
  ],
  [
    'https://images.pexels.com/photos/8818723/pexels-photo-8818723.jpeg?auto=compress&cs=tinysrgb&w=1400',
    { localPath: '/media/images/serving.jpg' },
  ],
  [
    'https://images.pexels.com/photos/8818667/pexels-photo-8818667.jpeg?auto=compress&cs=tinysrgb&w=1400',
    { localPath: '/media/images/prayer.jpg' },
  ],
  [
    'https://images.pexels.com/photos/35008222/pexels-photo-35008222.jpeg?auto=compress&cs=tinysrgb&w=1200',
    { localPath: '/media/images/parcel.jpg' },
  ],
  [
    'https://images.pexels.com/photos/5589943/pexels-photo-5589943.jpeg?auto=compress&cs=tinysrgb&w=1200',
    { localPath: '/media/images/chapati.jpg' },
  ],
  [
    'https://images.pexels.com/photos/5589945/pexels-photo-5589945.jpeg?auto=compress&cs=tinysrgb&w=1200',
    { localPath: '/media/images/chapati-rolling.jpg' },
  ],
  [
    'https://images.pexels.com/photos/6808976/pexels-photo-6808976.jpeg?auto=compress&cs=tinysrgb&w=1200',
    { localPath: '/media/images/spice-bowls.jpg' },
  ],
  [
    'https://images.pexels.com/photos/36460902/pexels-photo-36460902.jpeg?auto=compress&cs=tinysrgb&w=1200',
    { localPath: '/media/images/paneer-clay.jpg' },
  ],
  [
    'https://images.pexels.com/photos/16479364/pexels-photo-16479364.jpeg?auto=compress&cs=tinysrgb&w=900',
    { localPath: '/media/images/cook-elder.jpg' },
  ],
  [
    'https://images.pexels.com/photos/6182692/pexels-photo-6182692.jpeg?auto=compress&cs=tinysrgb&w=900',
    { localPath: '/media/images/cook-home.jpg' },
  ],
  [
    'https://images.pexels.com/photos/36900229/pexels-photo-36900229.jpeg?auto=compress&cs=tinysrgb&w=900',
    { localPath: '/media/images/cook-trad.jpg' },
  ],
  [
    'https://images.pexels.com/photos/37167997/pexels-photo-37167997.jpeg?auto=compress&cs=tinysrgb&w=1400',
    { localPath: '/media/images/street-cooking.jpg' },
  ],

  // Instagram strip thumbnails
  [
    'https://images.pexels.com/photos/5775684/pexels-photo-5775684.jpeg?auto=compress&cs=tinysrgb&w=600',
    { localPath: '/media/images/ig-thali.jpg' },
  ],
  [
    'https://images.pexels.com/photos/9619560/pexels-photo-9619560.jpeg?auto=compress&cs=tinysrgb&w=600',
    { localPath: '/media/images/ig-dosa.jpg' },
  ],
  [
    'https://images.pexels.com/photos/17433337/pexels-photo-17433337.jpeg?auto=compress&cs=tinysrgb&w=600',
    { localPath: '/media/images/ig-vada-pav.jpg' },
  ],
  [
    'https://images.pexels.com/photos/28447406/pexels-photo-28447406.jpeg?auto=compress&cs=tinysrgb&w=600',
    { localPath: '/media/images/ig-flatbread.jpg' },
  ],
  [
    'https://images.pexels.com/photos/36662612/pexels-photo-36662612.jpeg?auto=compress&cs=tinysrgb&w=600',
    { localPath: '/media/images/ig-chai.jpg' },
  ],
]);

function collectSourceFiles() {
  const files = [path.join(rootDir, 'index.html')];
  for (const dir of ['src/data', 'src/pages']) {
    const absDir = path.join(rootDir, dir);
    if (!fs.existsSync(absDir)) continue;
    for (const entry of fs.readdirSync(absDir)) {
      if (entry.endsWith('.ts') || entry.endsWith('.tsx')) {
        files.push(path.join(absDir, entry));
      }
    }
  }
  return files;
}

function extractPexelsUrls(files) {
  const regex = /https:\/\/(?:images|videos)\.pexels\.com\/[^\s'"`<>]+/g;
  const found = new Set();
  for (const file of files) {
    const content = fs.readFileSync(file, 'utf8');
    for (const match of content.matchAll(regex)) {
      found.add(match[0]);
    }
  }
  return [...found];
}

function fallbackTargetForUrl(url) {
  const isVideo = url.includes('videos.pexels.com');
  const cleanName = path.basename(url.split('?')[0]);
  if (isVideo) {
    const downgraded = url.replace('hd_1920_1080', 'hd_1280_720');
    return {
      downloadUrl: downgraded,
      localPath: `/media/videos/${cleanName.replace('hd_1920_1080', 'hd_1280_720')}`,
    };
  }
  const idMatch = url.match(/\/photos\/(\d+)\//);
  const name = idMatch ? `pexels-${idMatch[1]}.jpg` : cleanName;
  return { downloadUrl: url, localPath: `/media/images/${name}` };
}

async function downloadFile(downloadUrl, destPath) {
  const res = await fetch(downloadUrl, {
    headers: { 'User-Agent': 'Mozilla/5.0' },
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} for ${downloadUrl}`);
  }
  const buffer = Buffer.from(await res.arrayBuffer());
  if (buffer.length === 0) {
    throw new Error(`Empty response for ${downloadUrl}`);
  }
  fs.mkdirSync(path.dirname(destPath), { recursive: true });
  fs.writeFileSync(destPath, buffer);
  return buffer.length;
}

async function main() {
  const files = collectSourceFiles();
  let urls = extractPexelsUrls(files);

  if (urls.length === 0) {
    console.log('No Pexels URLs found in source files (already self-hosted); checking manifest...');
    urls = [...URL_MAP.keys()];
  }

  const downloadedTargets = new Set();
  console.log('\nOld URL -> New local path:');

  for (const oldUrl of urls) {
    const mapped = URL_MAP.get(oldUrl) ?? fallbackTargetForUrl(oldUrl);
    const downloadUrl = mapped.downloadUrl ?? oldUrl;
    const localPath = mapped.localPath;
    const destPath = path.join(rootDir, 'public', localPath.replace(/^\/+/, ''));

    if (!downloadedTargets.has(destPath)) {
      downloadedTargets.add(destPath);
      if (fs.existsSync(destPath) && fs.statSync(destPath).size > 0) {
        const sizeKB = Math.round(fs.statSync(destPath).size / 1024);
        console.log(`${oldUrl} -> ${localPath} (cached, ${sizeKB} KB)`);
        continue;
      }
      const bytes = await downloadFile(downloadUrl, destPath);
      const sizeKB = Math.round(bytes / 1024);
      console.log(`${oldUrl} -> ${localPath} (downloaded ${sizeKB} KB)`);
    } else {
      console.log(`${oldUrl} -> ${localPath} (shared asset)`);
    }
  }

  console.log(`\nDone. ${downloadedTargets.size} unique media files ready under public/media.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
