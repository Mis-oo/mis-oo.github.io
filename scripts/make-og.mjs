/**
 * Builds the 1200×630 social share image in public/og-image.jpg.
 * Uses local TTF fonts in assets-src/fonts so the card matches the site.
 * Run with: npm run make:og
 */
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const fontsDir = path.join(root, 'assets-src', 'fonts');
const cacheDir = path.join(root, '.font-cache');
const output = path.join(root, 'public', 'og-image.jpg');

await mkdir(cacheDir, { recursive: true });
const fontConfigPath = path.join(cacheDir, 'fonts.conf');
await writeFile(
  fontConfigPath,
  `<?xml version="1.0"?>
<!DOCTYPE fontconfig SYSTEM "urn:fontconfig:fonts.dtd">
<fontconfig>
  <dir>${fontsDir}</dir>
  <cachedir>${cacheDir}</cachedir>
  <config></config>
</fontconfig>
`,
);
process.env.FONTCONFIG_FILE = fontConfigPath;

const { default: sharp } = await import('sharp');

const serif = 'Newsreader';
const mono = 'IBM Plex Mono';

const backdrop = Buffer.from(`
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#0e2023"/>

  <!-- Measurement grid -->
  <g stroke="#eff6f3" stroke-opacity="0.07" stroke-width="1">
    <path d="M0 80H1200M0 160H1200M0 240H1200M0 320H1200M0 400H1200M0 480H1200M0 560H1200"/>
    <path d="M100 0V630M200 0V630M300 0V630M400 0V630M500 0V630M600 0V630M700 0V630M800 0V630M900 0V630M1000 0V630M1100 0V630"/>
  </g>

  <!-- Signal glow -->
  <circle cx="1000" cy="190" r="310" fill="#77d9cc" opacity="0.09"/>

  <!-- Eyebrow -->
  <circle cx="84" cy="86" r="5" fill="#f0b45e"/>
  <text x="102" y="92" font-family="${mono}" font-size="17" font-weight="500" letter-spacing="1.8" fill="#a9beb9">ELECTRICAL &amp; ELECTRONICS ENGINEERING</text>

  <!-- Name -->
  <text x="72" y="264" font-family="${serif}" font-size="126" font-weight="600" letter-spacing="-5" fill="#eff6f3">Mison Gautam</text>
  <text x="80" y="344" font-family="${serif}" font-size="48" font-style="italic" font-weight="400" letter-spacing="-1" fill="#77d9cc">From physical signals to useful decisions.</text>

  <!-- Event waveform -->
  <path d="M80 428H690C728 428 738 400 752 366C768 326 790 326 808 366C826 404 848 428 890 428H1120" fill="none" stroke="#77d9cc" stroke-width="4" stroke-linecap="round"/>
  <path d="M760 384H840" fill="none" stroke="#f0b45e" stroke-width="2" stroke-dasharray="4 8"/>
  <circle cx="800" cy="384" r="8" fill="#f0b45e"/>

  <!-- Footer -->
  <line x1="80" y1="486" x2="1120" y2="486" stroke="#eff6f3" stroke-opacity="0.2" stroke-width="1.5"/>
  <text x="80" y="538" font-family="${mono}" font-size="17" font-weight="500" letter-spacing="1.6" fill="#eff6f3">MIS-OO.GITHUB.IO</text>
  <text x="1120" y="538" text-anchor="end" font-family="${mono}" font-size="17" font-weight="500" letter-spacing="1.6" fill="#a9beb9">KATHMANDU UNIVERSITY · EXPECTED 2027</text>
</svg>
`);

await sharp(backdrop)
  .jpeg({ quality: 90, chromaSubsampling: '4:4:4' })
  .toFile(output);

console.log(`Open Graph image written to ${path.relative(root, output)}`);
