// Script to remove white background from umbrella PNG and save as transparent PNG
import sharp from 'sharp';
import { readFileSync, writeFileSync } from 'fs';

const inputPath = './public/wagasa.png';
const outputPath = './public/wagasa-transparent.png';

const image = sharp(inputPath);
const { data, info } = await image.ensureAlpha().raw().toBuffer({ resolveWithObject: true });

const { width, height, channels } = info;
const pixelData = new Uint8Array(data);

// Threshold for "white-ish" pixels to remove
const THRESHOLD = 230;

for (let i = 0; i < pixelData.length; i += channels) {
  const r = pixelData[i];
  const g = pixelData[i + 1];
  const b = pixelData[i + 2];

  // If pixel is close to white, make it transparent
  if (r > THRESHOLD && g > THRESHOLD && b > THRESHOLD) {
    // Smooth transition near edges (anti-alias)
    const whiteness = Math.min(r, g, b);
    const alpha = Math.round((255 - whiteness) / (255 - THRESHOLD) * 255);
    pixelData[i + 3] = Math.min(pixelData[i + 3], alpha);
  }
}

await sharp(Buffer.from(pixelData), { raw: { width, height, channels } })
  .png()
  .toFile(outputPath);

console.log('Done! Transparent PNG saved to:', outputPath);
