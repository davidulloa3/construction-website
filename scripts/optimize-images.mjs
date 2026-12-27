import sharp from "sharp";
import path from "node:path";

const dir = path.join(process.cwd(), "public", "images");

// Oversized source photos rendered by raw <img> (the before/after slider),
// which next/image cannot optimize. Re-encode to resized WebP.
const jobs = [
  "IMG_0671.png", // 5712x4284, 18.6 MB
  "948faca5-dc3e-439f-94ed-5275d9ba7f87.png", // 1536x1024, 1.87 MB
  "IMG_1088.jpg",
  "IMG_1089.jpg",
  "IMG_1090.jpg",
  "IMG_1091.jpg",
];

for (const file of jobs) {
  const src = path.join(dir, file);
  const out = path.join(dir, file.replace(/\.(png|jpe?g)$/i, ".webp"));
  const info = await sharp(src)
    .resize({ width: 1600, withoutEnlargement: true })
    .webp({ quality: 80 })
    .toFile(out);
  console.log(`${file} -> ${path.basename(out)}  ${info.width}x${info.height}  ${(info.size / 1024).toFixed(0)} KiB`);
}
