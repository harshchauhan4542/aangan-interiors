// Asset extraction + validation.
//  1. Queries the open Wikimedia Commons API across curated buckets (textures, architecture).
//  2. Validates a curated list of Unsplash CDN frames (editorial architecture & interiors).
// Every candidate is probed with HEAD + ranged GET (status, content-type, hotlink referer, CORS).
// Usage: node scripts/scrape-assets.mjs [outFile]
import { writeFile } from "node:fs/promises";

const UA = "OrielAtelierAssetBot/1.0 (portfolio build; contact: studio@oriel.example)";
const PROBE_ORIGIN = "https://oriel-atelier.example";

const COMMONS_BUCKETS = {
  texture: [
    "travertine texture",
    "walnut wood grain",
    "linen fabric texture",
    "patinated bronze texture",
    "lime plaster wall texture",
    "limestone surface",
  ],
  hero: ["minimalist concrete house", "Tadao Ando concrete interior"],
};

// Curated Unsplash frames, grouped by narrative bucket.
const UNSPLASH = {
  hero: [
    "1600585154340-be6161a56a0c", "1600596542815-ffad4c1539a9", "1613490493576-7fde63acd811",
    "1613977257363-707ba9348227", "1512917774080-9991f1c4c750", "1580587771525-78b9dba3b914",
    "1564013799919-ab600027ffc6", "1487958449943-2429e8be8625", "1511818966892-d7d671e672a2",
    "1600585152220-90363fe7e115", "1600047509358-9dc75507daeb", "1494526585095-c41746248156",
  ],
  living: [
    "1600607687939-ce8a6c25118c", "1600210492486-724fe5c67fb0", "1600210491892-03d54c0aaf87",
    "1600585154526-990dced4db0d", "1600607687644-c7171b42498f", "1600566752355-35792bedcfea",
    "1600573472550-8090b5e0745e", "1600047509807-ba8f99d2cdde", "1600121848594-d8644e57abab",
    "1586023492125-27b2c045efd7", "1618221195710-dd6b41faaea6", "1618220179428-22790b461013",
    "1616486338812-3dadae4b4ace", "1616594039964-ae9021a400a0", "1616137466211-f939a420be84",
    "1615873968403-89e068629265", "1615874959474-d609969a20ed", "1631679706909-1844bbd07221",
    "1600489000022-c2086d79f9d4", "1502005229762-cf1b2da7c5d6", "1493809842364-78817add7ffb",
    "1505691938895-1758d7feb511", "1522708323590-d24dbb6b0267", "1524758631624-e2822e304c36",
    "1574362848149-11496d93a7c7", "1560448204-e02f11c3d0e2", "1583847268964-b28dc8f51f92",
    "1595526114035-0d45ed16cfbf", "1540518614846-7eded433c457", "1567016432779-094069958ea5",
    "1555041469-a586c61ea9bc", "1617806118233-18e1de247200", "1618219908412-a29a1bb7b86e",
    "1618219740975-d40978bb7378", "1617098900591-3f90928e8c54", "1600880292203-757bb62b4baf",
    "1503174971373-b1f69850bded", "1560185007-cde436f6a4d0", "1560184897-ae75f418493e",
  ],
  kitchenBath: [
    "1600566753190-17f0baa2a6c3", "1484154218962-a197022b5858", "1556911220-bff31c812dba",
    "1556909114-f6e7ad7d3136", "1552321554-5fefe8c9ef14", "1620626011761-996317b8d101",
    "1564540586988-aa4e53c3d799", "1507652313519-d4e9174996dd", "1604709177225-055f99402ea3",
    "1600494603989-9650cf6ddd3d", "1600566753086-00f18fb6b3ea",
  ],
  hospitality: [
    "1566073771259-6a8506099945", "1542314831-068cd1dbfeeb", "1582719478250-c89cae4dc85b",
    "1590490360182-c33d57733427", "1551882547-ff40c63fe5fa", "1520250497591-112f2f40a3f4",
    "1544161515-4ab6ce6db874", "1631049307264-da0ec9d70304", "1618773928121-c32242e63f39",
    "1497366216548-37526070297c",
  ],
  texture: [
    "1604147706283-d7119b5b822c", "1615800098779-1be32e60cca3", "1550684376-efcbd6e3f031",
    "1558618666-fcd25c85cd64", "1615529182904-14819c35db37", "1617791160505-6f00504e3519",
    "1533035353720-f1c6a75cd8ab", "1541123437800-1bb1317badc2",
  ],
  portrait: [
    "1507003211169-0a1dd7228f2d", "1494790108377-be9c29b29330", "1438761681033-6461ffad8d80",
    "1500648767791-00dcc994a43e", "1534528741775-53994a69daeb", "1544005313-94ddf0286df2",
    "1506794778202-cad84cf45f1d",
  ],
  construction: [
    "1503387762-592deb58ef4e", "1541888946425-d81bb19240f5", "1504307651254-35680f356dfd",
    "1505843513577-22bb7d21e455",
  ],
};

const unsplashSrc = (id, w = 2000) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=85`;

async function probe(url) {
  const headers = { "user-agent": UA, referer: `${PROBE_ORIGIN}/`, origin: PROBE_ORIGIN };
  try {
    const head = await fetch(url, { method: "HEAD", headers, redirect: "follow" });
    const get = await fetch(url, { headers: { ...headers, range: "bytes=0-4095" }, redirect: "follow" });
    await get.arrayBuffer();
    const type = head.headers.get("content-type") || "";
    return {
      ok: head.status === 200 && [200, 206].includes(get.status) && type.startsWith("image/"),
      status: head.status,
      contentType: type,
      cors: head.headers.get("access-control-allow-origin"),
    };
  } catch (e) {
    return { ok: false, status: 0, error: String(e) };
  }
}

async function commons(query) {
  const api = new URL("https://commons.wikimedia.org/w/api.php");
  Object.entries({
    action: "query", format: "json", generator: "search", gsrsearch: `${query} filetype:bitmap`,
    gsrnamespace: "6", gsrlimit: "12", prop: "imageinfo",
    iiprop: "url|size|extmetadata|mime", iiurlwidth: "2000",
  }).forEach(([k, v]) => api.searchParams.set(k, v));
  const res = await fetch(api, { headers: { "user-agent": UA } });
  if (!res.ok) throw new Error(`commons ${res.status}`);
  const json = await res.json();
  return Object.values(json.query?.pages ?? {})
    .map((p) => ({ title: p.title, info: p.imageinfo?.[0] }))
    .filter((p) => p.info && p.info.mime === "image/jpeg" && Math.min(p.info.width, p.info.height) >= 2000);
}

const strip = (html = "") => html.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();

const out = { scrapedAt: new Date().toISOString(), buckets: {} };
const push = (bucket, rec) => (out.buckets[bucket] ??= []).push(rec);
let rejected = 0;

for (const [bucket, queries] of Object.entries(COMMONS_BUCKETS)) {
  for (const q of queries) {
    let results = [];
    try {
      results = await commons(q);
    } catch (e) {
      console.warn("commons failed", q, e.message);
    }
    for (const r of results.slice(0, 6)) {
      const src = r.info.thumburl;
      const v = await probe(src);
      if (!v.ok) { rejected++; continue; }
      const meta = r.info.extmetadata ?? {};
      push(bucket, {
        id: `commons:${r.title.replace(/^File:/, "")}`,
        source: "wikimedia-commons",
        query: q,
        src,
        width: r.info.width,
        height: r.info.height,
        alt: strip(meta.ImageDescription?.value) || r.title.replace(/^File:|\.\w+$/g, ""),
        credit: strip(meta.Artist?.value),
        license: meta.LicenseShortName?.value,
        page: r.info.descriptionurl,
        validation: v,
      });
    }
    console.log("commons", bucket, q, results.length);
  }
}

for (const [bucket, ids] of Object.entries(UNSPLASH)) {
  for (const id of ids) {
    const src = unsplashSrc(id);
    const v = await probe(src);
    if (!v.ok) { rejected++; console.warn("rejected", id, v.status); continue; }
    push(bucket, { id, source: "unsplash", src, validation: v });
  }
  console.log("unsplash", bucket, out.buckets[bucket]?.length ?? 0);
}

await writeFile(process.argv[2] || "raw-assets.json", JSON.stringify(out, null, 2));
console.log("validated", Object.values(out.buckets).flat().length, "rejected", rejected);
