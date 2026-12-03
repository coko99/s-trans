import { mkdir } from "node:fs/promises";
import sharp from "sharp";

const dir = "public/images/platzhalter";
await mkdir(dir, { recursive: true });

const photos = {
  u1: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=2000&q=75",
  u2: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=2000&q=75",
  u3: "https://images.unsplash.com/photo-1519003300449-424ad0405076?auto=format&fit=crop&w=1800&q=75",
  u4: "https://images.unsplash.com/photo-1592838064575-70ed626d3a0e?auto=format&fit=crop&w=1800&q=75",
  u5: "https://images.unsplash.com/photo-1501700493788-fa1a4fc9fe62?auto=format&fit=crop&w=1800&q=75",
  u6: "https://images.unsplash.com/photo-1416339306562-f3d12fefd36f?auto=format&fit=crop&w=1800&q=75",
  u7: "https://images.unsplash.com/photo-1580674285054-bed31e145f59?auto=format&fit=crop&w=1600&q=75",
  u8: "https://images.unsplash.com/photo-1494412651409-8963ce7935a7?auto=format&fit=crop&w=1800&q=75",
  u9: "https://images.unsplash.com/photo-1616432043562-367adfac5e3e?auto=format&fit=crop&w=1800&q=75",
  u10: "https://images.unsplash.com/photo-1591768793355-74d04bb6608f?auto=format&fit=crop&w=1800&q=75",
  p1: "https://images.pexels.com/photos/2199293/pexels-photo-2199293.jpeg?auto=compress&cs=tinysrgb&w=2000",
  p2: "https://images.pexels.com/photos/93398/pexels-photo-93398.jpeg?auto=compress&cs=tinysrgb&w=2000",
  p3: "https://images.pexels.com/photos/1118448/pexels-photo-1118448.jpeg?auto=compress&cs=tinysrgb&w=1800",
  p4: "https://images.pexels.com/photos/1427107/pexels-photo-1427107.jpeg?auto=compress&cs=tinysrgb&w=1800",
  p5: "https://images.pexels.com/photos/210182/pexels-photo-210182.jpeg?auto=compress&cs=tinysrgb&w=1800",
  p6: "https://images.pexels.com/photos/1267338/pexels-photo-1267338.jpeg?auto=compress&cs=tinysrgb&w=1600",
  p7: "https://images.pexels.com/photos/4391470/pexels-photo-4391470.jpeg?auto=compress&cs=tinysrgb&w=1600",
  p8: "https://images.pexels.com/photos/385998/pexels-photo-385998.jpeg?auto=compress&cs=tinysrgb&w=1800",
  p9: "https://images.pexels.com/photos/2905529/pexels-photo-2905529.jpeg?auto=compress&cs=tinysrgb&w=1600",
  p10: "https://images.pexels.com/photos/6169668/pexels-photo-6169668.jpeg?auto=compress&cs=tinysrgb&w=1600",
  p11: "https://images.pexels.com/photos/4246120/pexels-photo-4246120.jpeg?auto=compress&cs=tinysrgb&w=1600",
  p12: "https://images.pexels.com/photos/1427541/pexels-photo-1427541.jpeg?auto=compress&cs=tinysrgb&w=1800",
  p13: "https://images.pexels.com/photos/906494/pexels-photo-906494.jpeg?auto=compress&cs=tinysrgb&w=1800",
  p14: "https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=1800",
  p15: "https://images.pexels.com/photos/4481259/pexels-photo-4481259.jpeg?auto=compress&cs=tinysrgb&w=1600",
  p16: "https://images.pexels.com/photos/6169056/pexels-photo-6169056.jpeg?auto=compress&cs=tinysrgb&w=1600",
};

for (const [name, url] of Object.entries(photos)) {
  try {
    const res = await fetch(url, {
      headers: { "User-Agent": "S-TRANS-website/1.0", Accept: "image/*" },
    });
    if (!res.ok) {
      console.log("FAIL", name, res.status);
      continue;
    }
    const buf = Buffer.from(await res.arrayBuffer());
    const out = `${dir}/${name}.webp`;
    await sharp(buf)
      .rotate()
      .resize({ width: name === "u1" || name === "p1" || name === "p2" ? 2000 : 1600, withoutEnlargement: true })
      .webp({ quality: 74 })
      .toFile(out);
    const meta = await sharp(out).metadata();
    console.log("OK", name, `${meta.width}x${meta.height}`);
  } catch (error) {
    console.log("ERR", name, error instanceof Error ? error.message : error);
  }
}
