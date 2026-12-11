import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const raw = (f) => path.join(root, 'raw', f);
const out = (f) => path.join(root, 'public', f);

const RED = { r: 238, g: 28, b: 36 };
const PHOTO_WIDTHS = [640, 1080, 1600, 2200];

// name, source (Instagram @incisamotorsrd), optional crop {left, top, width, height} in source pixels
const photos = [
  ['hero-showroom', 'ig-059.jpg'],
  ['kymco-rs-blanca', 'ig-018.jpg'],
  ['kymco-rs-roja', 'ig-090.jpg'],
  ['kymco-rs-gris', 'ig-008.jpg'],
  ['ktm-690', 'ig-053.jpg'],
  ['kayo-tt125', 'ig-048.jpg'],
  ['cuatrimoto-familia', 'ig-044.jpg'],
  ['pasola-clasica', 'ig-063.jpg'],
  ['pasola-blanca', 'ig-041.jpg'],
  ['toyota-passo', 'ig-001.jpg'],
  ['mazda-demio', 'ig-010.jpg'],
  ['daihatsu-hijet', 'ig-009.jpg'],
  ['vitrina', 'ig-069.jpg', { left: 0, top: 330, width: 1080, height: 1080 }],
];

async function optimizePhotos() {
  await mkdir(out('img'), { recursive: true });
  const manifest = {};
  for (const [name, src, crop] of photos) {
    let base = sharp(raw(src)).rotate();
    if (crop) base = base.extract(crop);
    const buf = await base.toBuffer();
    const meta = await sharp(buf).metadata();
    const widths = PHOTO_WIDTHS.filter((w) => w < meta.width).concat(meta.width <= 2200 ? [meta.width] : []);
    const uniq = [...new Set(widths)].sort((a, b) => a - b);
    for (const w of uniq) {
      await sharp(buf).resize({ width: w }).webp({ quality: 80, effort: 5 }).toFile(out(`img/${name}-${w}.webp`));
    }
    const { dominant } = await sharp(buf).stats();
    manifest[name] = { w: meta.width, h: meta.height, widths: uniq, dominant: `rgb(${dominant.r},${dominant.g},${dominant.b})` };
    console.log(name, meta.width, 'x', meta.height, uniq.join(','));
  }
  return manifest;
}

async function brandAssets() {
  await mkdir(out('brand'), { recursive: true });
  // official logo from incisamotors.com, trimmed and sized for the nav, loader and footer
  const logo = await sharp(raw('incisa-logo.png')).trim().png().toBuffer();
  await sharp(logo).resize({ width: 480 }).png({ compressionLevel: 9 }).toFile(out('brand/incisa-logo.png'));
  await sharp(logo).resize({ width: 480 }).webp({ quality: 90 }).toFile(out('brand/incisa-logo.webp'));
  await sharp(logo).resize({ width: 1100 }).webp({ quality: 90 }).toFile(out('brand/incisa-logo-lg.webp'));

  // favicon: black tile with the red-on-white "I" mark in the logo's slant
  const fav = 512;
  const svg = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${fav}" height="${fav}">` +
      `<rect width="${fav}" height="${fav}" rx="112" fill="#0a0a0a"/>` +
      `<ellipse cx="256" cy="256" rx="236" ry="150" transform="rotate(-12 256 256)" fill="none" stroke="#93abba" stroke-width="18"/>` +
      `<path d="M58 330 C 120 420, 330 430, 470 300 C 420 380, 250 450, 80 360 Z" fill="#ff0000"/>` +
      `<text x="256" y="318" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="230" fill="#ee1c24" stroke="#ffffff" stroke-width="10" paint-order="stroke" transform="skewX(-10) translate(56 0)">IM</text>` +
      `</svg>`
  );
  const favicon = await sharp(svg).png().toBuffer();
  await sharp(favicon).toFile(out('favicon-512.png'));
  await sharp(favicon).resize(180).flatten({ background: '#0a0a0a' }).toFile(out('apple-touch-icon.png'));
  await sharp(favicon).resize(48).toFile(out('favicon-48.png'));
  await sharp(favicon).resize(32).toFile(out('favicon-32.png'));

  // Open Graph card 1200x630: showroom photo, dark gradient, logo and tagline
  const W = 1200, H = 630;
  const photo = await sharp(raw('ig-059.jpg')).resize({ width: W, height: H, fit: 'cover', position: 'attention' }).toBuffer();
  const shade = Buffer.from(
    `<svg width="${W}" height="${H}"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a0a0a" stop-opacity="0.2"/><stop offset="0.5" stop-color="#0a0a0a" stop-opacity="0.6"/><stop offset="1" stop-color="#0a0a0a" stop-opacity="0.95"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#g)"/>` +
      `<text x="64" y="${H - 60}" font-family="Arial, Helvetica, sans-serif" font-size="28" font-weight="700" fill="#ffffff" letter-spacing="2">MOTOS · PASOLAS · CARROS · FINANCIAMIENTO · BONAO, RD</text></svg>`
  );
  const ogLogo = await sharp(logo).resize({ width: 520 }).toBuffer();
  const lm = await sharp(ogLogo).metadata();
  await sharp(photo)
    .composite([{ input: shade }, { input: ogLogo, left: 60, top: H - 60 - 44 - lm.height }])
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(out('og-image.jpg'));
  console.log('logo + favicon + og-image done');
}

const manifest = await optimizePhotos();
await brandAssets();
await writeFile(path.join(root, 'src', 'image-manifest.json'), JSON.stringify(manifest, null, 2));
console.log('manifest written');
