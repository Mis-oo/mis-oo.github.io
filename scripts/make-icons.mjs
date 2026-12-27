/**
 * Generates app icons from public/favicon.svg.
 * Run with: npm run make:icons
 */
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const svg = path.join(root, 'public', 'favicon.svg');

await Promise.all([
  sharp(svg, { density: 600 })
    .resize(180, 180)
    .png()
    .toFile(path.join(root, 'public', 'apple-touch-icon.png')),
  sharp(svg, { density: 600 })
    .resize(192, 192)
    .png()
    .toFile(path.join(root, 'public', 'favicon-192.png')),
  sharp(svg, { density: 600 })
    .resize(512, 512)
    .png()
    .toFile(path.join(root, 'public', 'favicon-512.png')),
]);

console.log('App icons generated from public/favicon.svg.');
