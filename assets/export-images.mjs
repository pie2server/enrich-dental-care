// Turns the Blender PNG renders into the WebP files in public/images. Usage: node assets/export-images.mjs <render_dir>
import { readdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const from = process.argv[2];
for (const file of (await readdir(from)).filter((f) => f.endsWith(".png"))) {
  // The hero still is lifted to match the live tooth.
  await sharp(path.join(from, file)).modulate({ brightness: file === "poster-tooth.png" ? 1.17 : 1 }).webp({ quality: 84, alphaQuality: 90 }).toFile(`public/images/${file.replace(".png", ".webp")}`);
}
await sharp(path.join(from, "still-arch.png")).resize(1200, 630, { fit: "cover" }).jpeg({ quality: 84 }).toFile("public/images/og.jpg");
