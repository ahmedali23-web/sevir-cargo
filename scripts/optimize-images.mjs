import sharp from "sharp";
import fs from "node:fs";

const dir = "public/images";
for (const f of fs.readdirSync(dir)) {
  if (!/\.(jpg|jpeg|png)$/i.test(f)) continue;
  const src = `${dir}/${f}`;
  const out = `${dir}/${f.replace(/\.(jpg|jpeg|png)$/i, ".webp")}`;
  const meta = await sharp(src).metadata();
  const width = Math.min(meta.width ?? 2000, 2200);
  await sharp(src).rotate().resize({ width, withoutEnlargement: true }).webp({ quality: 82, effort: 5 }).toFile(out);
  const st = fs.statSync(out);
  console.log(out, `${Math.round(st.size / 1024)}KB`, `${width}px`);
}
