import sharp from "sharp";
import path from "node:path";

const dir = "public/images/platzhalter";

async function meta(file) {
  return sharp(path.join(dir, file)).metadata();
}

function box(m, rel) {
  let left = Math.max(0, Math.round(rel.x * m.width));
  let top = Math.max(0, Math.round(rel.y * m.height));
  let width = Math.round(rel.w * m.width);
  let height = Math.round(rel.h * m.height);
  if (left + width > m.width) width = m.width - left;
  if (top + height > m.height) height = m.height - top;
  return { left, top, width, height };
}

async function crop(src, dest, rel, width = 1800) {
  const m = await meta(src);
  const extract = box(m, rel);
  await sharp(path.join(dir, src))
    .extract(extract)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 76 })
    .toFile(path.join(dir, dest));
  console.log("crop", dest, `${extract.width}x${extract.height}`);
}

async function copy(src, dest) {
  await sharp(path.join(dir, src))
    .resize({ width: 1800, withoutEnlargement: true })
    .webp({ quality: 76 })
    .toFile(path.join(dir, dest));
  console.log("copy", dest);
}

await crop("w7.webp", "hero.webp", { x: 0, y: 0.12, w: 0.68, h: 0.72 }, 2000);
await crop("w7.webp", "planen.webp", { x: 0.02, y: 0.28, w: 0.5, h: 0.62 }, 1600);
await crop("w1.webp", "national.webp", { x: 0.02, y: 0.18, w: 0.78, h: 0.7 }, 1800);
await copy("p2.webp", "international.webp");
await copy("u7.webp", "stueckgut.webp");
await copy("c3.webp", "teilladung.webp");
await copy("p1.webp", "express.webp");
await copy("c6.webp", "wab.webp");
await copy("c6.webp", "wab-fleet.webp");
await crop("c9.webp", "kuehl.webp", { x: 0.04, y: 0, w: 0.92, h: 0.78 }, 1400);
await copy("kuehl.webp", "kuehl-fleet.webp");
await copy("p7.webp", "kunden.webp");
await crop("w2.webp", "solo.webp", { x: 0, y: 0.08, w: 0.58, h: 0.86 }, 1600);
await crop("w2.webp", "transporter.webp", { x: 0, y: 0.12, w: 0.48, h: 0.78 }, 1400);
await copy("international.webp", "haenger.webp");
await copy("hero.webp", "gallery-1.webp");
await copy("teilladung.webp", "gallery-2.webp");
await copy("express.webp", "gallery-3.webp");
await copy("national.webp", "gallery-4.webp");
await copy("hero.webp", "about.webp");
await copy("international.webp", "cta.webp");

const hero = await sharp(path.join(dir, "hero.webp"))
  .resize(1200, 630, { fit: "cover", position: "centre" })
  .toBuffer();
const svg = Buffer.from(
  `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#08111c" stop-opacity="0.82"/><stop offset="0.55" stop-color="#08111c" stop-opacity="0.35"/><stop offset="1" stop-color="#08111c" stop-opacity="0.15"/></linearGradient></defs><rect width="1200" height="630" fill="url(#g)"/><text x="72" y="290" fill="#f7f5f1" font-family="Georgia, serif" font-size="54">Wir bewegen, was Ihnen wichtig ist.</text><text x="72" y="350" fill="#c4a36a" font-family="Arial, sans-serif" font-size="20" letter-spacing="3">S-TRANS  ·  SEIT 2007</text></svg>`,
);
await sharp(hero).composite([{ input: svg }]).jpeg({ quality: 78 }).toFile("public/og.jpg");
console.log("og ok");

const titles = [
  "File:A22 Kaisermuehlen.JPG",
  "File:W2428-Semi Tautliner OuvertureLaterale 4576N8.jpg",
  "File:Dornbirn-Swap body-02ASD.jpg",
  "File:WAHID refrigerated semi-trailer.jpg",
  "File:8783 Gaishorn am See, Rastplatz Gaishorn 02 2022-05-29.jpg",
  "File:12 t LKW (Mautfrei).JPG",
];
const api =
  "https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=extmetadata&titles=" +
  encodeURIComponent(titles.join("|"));
const res = await fetch(api, {
  headers: { "User-Agent": "S-TRANS-website/1.0 (s-trans@hotmail.com)" },
});
const data = await res.json();
for (const page of Object.values(data.query.pages)) {
  const meta = page.imageinfo?.[0]?.extmetadata || {};
  const artist = (meta.Artist?.value || "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const license = meta.LicenseShortName?.value || "";
  console.log("CREDIT", license, "|", artist.slice(0, 160));
  console.log(" ", page.title);
}
