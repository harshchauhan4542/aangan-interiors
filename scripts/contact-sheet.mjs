// Builds numbered contact sheets (one per bucket) for visual curation of validated assets.
// Usage: node scripts/contact-sheet.mjs <raw-assets.json> <outDir>
import sharp from "sharp";
import { readFile, mkdir } from "node:fs/promises";

const [, , input = "scripts/raw-assets.json", outDir = "scripts/sheets"] = process.argv;
const raw = JSON.parse(await readFile(input, "utf8"));
await mkdir(outDir, { recursive: true });

const W = 300, H = 220, COLS = 6;
const thumb = (a) =>
  a.source === "unsplash"
    ? `https://images.unsplash.com/photo-${a.id}?fm=jpg&fit=crop&w=${W * 2}&q=60`
    : a.src;

for (const [bucket, assets] of Object.entries(raw.buckets)) {
  const tiles = [];
  // sequential: Wikimedia rate-limits bursts of thumbnail requests
  for (const [i, a] of assets.entries()) {
    const label = Buffer.from(
      `<svg width="${W}" height="${H}"><rect x="0" y="0" width="44" height="30" fill="#000"/><text x="8" y="22" font-size="20" font-family="Arial" fill="#fff">${i}</text></svg>`
    );
    let base;
    try {
      const res = await fetch(thumb(a), { headers: { "user-agent": "OrielAtelierAssetBot/1.0" } });
      base = await sharp(Buffer.from(await res.arrayBuffer())).resize(W, H, { fit: "cover" }).toBuffer();
    } catch {
      base = await sharp({ create: { width: W, height: H, channels: 3, background: "#c00" } }).png().toBuffer();
    }
    tiles.push(await sharp(base).composite([{ input: label }]).jpeg().toBuffer());
  }
  const rows = Math.ceil(tiles.length / COLS);
  await sharp({ create: { width: COLS * W, height: rows * H, channels: 3, background: "#fff" } })
    .composite(tiles.map((t, i) => ({ input: t, left: (i % COLS) * W, top: Math.floor(i / COLS) * H })))
    .jpeg({ quality: 70 })
    .toFile(`${outDir}/${bucket}.jpg`);
  console.log(bucket, tiles.length);
}
