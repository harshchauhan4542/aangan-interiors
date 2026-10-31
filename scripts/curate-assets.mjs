// Curation pass: resolves the hand-picked frames (chosen from the contact sheets produced by
// scrape-assets.mjs + contact-sheet.mjs), re-validates every responsive variant, reads true pixel
// dimensions, and writes src/data/scraped-assets.json together with the project narratives.
// Usage: node scripts/curate-assets.mjs
import { writeFile } from "node:fs/promises";

const UA = "OrielAtelierAssetBot/1.0 (portfolio build; contact: studio@oriel.example)";
const PROBE_ORIGIN = "https://oriel-atelier.example";
// Widths the site's image loader may request; each is probed before it is allowed.
const WIDTHS = [640, 960, 1280, 1920];

/** Hand-picked frames. `u:` = Unsplash CDN id, `c:` = Wikimedia Commons file title. */
const PICKS = {
  // Residences
  archLiving: ["u:1600210491892-03d54c0aaf87", "Double-height living room with tall arched black-framed windows, exposed timber beams and a white fireplace."],
  velvetDining: ["u:1617806118233-18e1de247200", "Dining room with emerald velvet chairs around a marble table under a sculptural globe chandelier."],
  chandelierBedroom: ["u:1617098900591-3f90928e8c54", "Master bedroom with a crystal chandelier, upholstered headboard and framed gold-leaf artworks."],
  oakKitchen: ["u:1600585152220-90363fe7e115", "Kitchen with a white quartz island, oak tall units and three black pendant lights."],
  stoneBath: ["u:1507652313519-d4e9174996dd", "Blush stone bathtub set on river pebbles against a honed grey stone wall."],
  villaDusk: ["u:1600585154340-be6161a56a0c", "Two-storey villa clad in dark timber at dusk, every window glowing warm beneath a large tree."],
  walnutLiving: ["u:1600607687939-ce8a6c25118c", "Open living room with a full-height wood-panelled wall, pale sofas and floor-to-ceiling glazing."],
  stairHall: ["u:1502005229762-cf1b2da7c5d6", "Double-height white stair hall with oak treads and a slim steel balustrade."],
  poolStair: ["u:1600573472550-8090b5e0745e", "Floating timber stair beside full-height glazing that opens onto a pool deck."],
  tuftedBedroom: ["u:1616594039964-ae9021a400a0", "Bedroom with a channel-tufted grey headboard, brass pendant lights and soft layered bedding."],
  artLiving: ["u:1618219740975-d40978bb7378", "Living room with a deep olive feature wall, three framed ink artworks and a low walnut coffee table."],
  caneConsole: ["u:1618219908412-a29a1bb7b86e", "Cane-fronted oak console under a round mirror and a woven pendant."],
  greenKitchen: ["u:1600489000022-c2086d79f9d4", "Kitchen with dark green shaker cabinets, white tiles, open shelves and brass hardware."],
  greyBath: ["u:1604709177225-055f99402ea3", "Grey stone bathroom with a black vessel basin, backlit round mirror and freestanding tub."],
  mirrorLiving: ["u:1631679706909-1844bbd07221", "Cream living room with a curved boucle sofa, sunburst mirrors and a round marble coffee table."],
  orangeBedroom: ["u:1540518614846-7eded433c457", "Bedroom with a navy rug, rust upholstered ottomans and a vivid abstract painting above the bed."],
  whiteKitchen: ["u:1484154218962-a197022b5858", "White modular kitchen with handle-less shutters, a breakfast counter and black pendant lights."],
  brightLiving: ["u:1616137466211-f939a420be84", "Bright living room with grey sofas, white shutters and a low white coffee table."],
  poolVilla: ["u:1613490493576-7fde63acd811", "White bungalow with a timber-lined overhang reflected in a long swimming pool."],
  clerestoryLiving: ["u:1618221195710-dd6b41faaea6", "Low living room lit by a long ribbon window, oak floor, linen sofa and a sculptural floor lamp."],
  greySofa: ["u:1583847268964-b28dc8f51f92", "Grey sofa with a chunky knit throw, round timber side tables and framed prints."],
  whiteBath: ["u:1620626011761-996317b8d101", "Freestanding white bath beneath a clerestory window with a wall-mounted tap."],
  sunroom: ["u:1503174971373-b1f69850bded", "Sunroom living area with white sofas, black armchairs and glazing on three sides."],
  leatherLiving: ["u:1600210492486-724fe5c67fb0", "Living room with a cognac leather sofa, a gallery wall of black-and-white prints and potted palms."],
  greyBedroom: ["u:1595526114035-0d45ed16cfbf", "Bedroom in white and grey with a black side chair and framed art above the bed."],
  lifestyleKitchen: ["u:1556911220-bff31c812dba", "Kitchen counter in grey marble with copper cookware, fresh lemons and herbs."],
  roundTableLiving: ["u:1616486338812-3dadae4b4ace", "Light living room with a round pedestal table, neutral sofa and a gallery wall."],
  rattanLiving: ["u:1615529182904-14819c35db37", "Living room with rattan pendant lamps, a mustard pouf and a grey sofa against a grey wall."],
  // Workplace and hospitality
  officeWhite: ["c:White minimal interior (Unsplash).jpg", "Bright office with a long white meeting table, blue chairs and a blue lounge sofa."],
  officeLounge: ["u:1524758631624-e2822e304c36", "Office lounge with sculptural armchairs, a black arc lamp and tall factory windows."],
  officeCorridor: ["u:1497366216548-37526070297c", "Office corridor with a polished concrete floor, slate walls and a pantry with black appliances."],
  officeDesk: ["c:Minimalist office decor at 1540 7th St (Unsplash).jpg", "A desk corner with a wall lamp and a timber ladder shelf holding magazines."],
  resortCourt: ["u:1551882547-ff40c63fe5fa", "Whitewashed boutique hotel at dusk, palms mirrored in a still pool."],
  hotelRoom: ["u:1582719478250-c89cae4dc85b", "Guest room with a low timber bench at the foot of the bed and tall sheer-curtained windows."],
  warmDining: ["c:Warm light in the dining room (Unsplash).jpg", "Dining room in low light, two enamel pendants pooling warm light over the table."],
  poolDeck: ["u:1566073771259-6a8506099945", "Resort pool deck with timber loungers and a thatched pavilion at sunset."],
  // Indian craft and material
  havaliCourt: ["c:Le Prince Haveli courtyard.JPG", "Painted haveli courtyard in Shekhawati with arched doorways, frescoes and a central fountain."],
  sandstoneCourt: ["c:Carved sandstone courtyard interior, Jaisalmer.jpg", "Carved golden sandstone courtyard in Jaisalmer with jharokha balconies and a chequered floor."],
  carvedDoor: ["c:WLA haa Carved Wooden Doors South India ca 18th century.jpg", "Pair of carved teak doors from South India with studded square panels."],
  terrazzo: ["c:A terrazzo floor in an old Indian Home.jpg", "Terrazzo floor with marble chips in white, red and green from an old Indian home."],
  palaceArches: ["c:Jaipur city palace interior.jpg", "Scalloped arches and a chequered marble floor in the City Palace, Jaipur."],
  mirrorWork: ["c:Amber Palace ,Jaipur (96010).jpg", "Sheesh mahal wall of inlaid mirror work around a lattice window, Amber, Jaipur."],
  blockPrint: ["c:Jaipur 03-2016 10 textile printing.jpg", "Artisan hand block-printing cotton on a long padded table in a Jaipur workshop."],
  brassDiya: ["c:Indian Arati diya.jpg", "Five-wick brass aarti diya resting on a terrazzo floor."],
  litDiya: ["c:A lit Diyo.jpg", "A single oil diya burning in a brass lamp, warm against a dark background."],
  walnut: ["c:Oberfläche Wohnzimmertisch.JPG", "Oiled walnut tabletop with dark heartwood figure."],
  // Process
  drafting: ["u:1503387762-592deb58ef4e", "Hands drafting a floor plan in pencil with a scale rule."],
  site: ["u:1504307651254-35680f356dfd", "Site team in hard hats reviewing work on a building floor."],
};

async function probe(url) {
  const headers = { "user-agent": UA, referer: `${PROBE_ORIGIN}/`, origin: PROBE_ORIGIN };
  const head = await fetch(url, { method: "HEAD", headers });
  const type = head.headers.get("content-type") || "";
  return {
    ok: head.status === 200 && type.startsWith("image/"),
    status: head.status,
    contentType: type,
    cors: head.headers.get("access-control-allow-origin"),
  };
}

const strip = (s = "") => s.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();

async function resolveUnsplash(id) {
  const base = `https://images.unsplash.com/photo-${id}`;
  const meta = await (await fetch(`${base}?fm=json`, { headers: { "user-agent": UA } })).json();
  const width = meta.PixelWidth, height = meta.PixelHeight;
  const variants = {};
  for (const w of WIDTHS) {
    const url = `${base}?auto=format&fit=crop&w=${w}&q=85`;
    const v = await probe(url);
    if (v.ok) variants[w] = url;
  }
  const hiRes = `${base}?auto=format&fit=crop&w=2000&q=85`;
  const validation = await probe(hiRes);
  return {
    source: "unsplash", src: hiRes, width, height, variants, validation,
    credit: "Unsplash", license: "Unsplash License", page: `https://unsplash.com/photos/${id}`,
  };
}

async function resolveCommons(title) {
  const variants = {};
  let info;
  for (const w of WIDTHS) {
    const api = new URL("https://commons.wikimedia.org/w/api.php");
    Object.entries({
      action: "query", format: "json", titles: `File:${title}`, prop: "imageinfo",
      iiprop: "url|size|extmetadata", iiurlwidth: String(w),
    }).forEach(([k, v]) => api.searchParams.set(k, v));
    const json = await (await fetch(api, { headers: { "user-agent": UA } })).json();
    info = Object.values(json.query.pages)[0].imageinfo[0];
    if (w > info.width) continue;
    const v = await probe(info.thumburl);
    // Drop Commons' tracking parameters so the CDN URL is stable and cacheable.
    if (v.ok) variants[w] = info.thumburl.replace(/\?utm_.*$/, "");
    await new Promise((r) => setTimeout(r, 250));
  }
  const largest = Math.max(...Object.keys(variants).map(Number));
  const meta = info.extmetadata ?? {};
  return {
    source: "wikimedia-commons", src: variants[largest], width: info.width, height: info.height, variants,
    validation: await probe(variants[largest]),
    credit: strip(meta.Artist?.value) || "Wikimedia Commons", license: meta.LicenseShortName?.value,
    page: info.descriptionurl,
  };
}

const images = {};
for (const [key, [ref, alt]] of Object.entries(PICKS)) {
  const [kind, id] = [ref.slice(0, 1), ref.slice(2)];
  const rec = kind === "u" ? await resolveUnsplash(id) : await resolveCommons(id);
  if (!rec.validation.ok || Object.keys(rec.variants).length === 0) {
    throw new Error(`Validation failed for ${key}: ${JSON.stringify(rec.validation)}`);
  }
  images[key] = { key, alt, ...rec };
  console.log("ok", key, rec.width, "x", rec.height, Object.keys(rec.variants).join(","));
}

const all = Object.values(images);
const out = {
  meta: {
    generatedAt: new Date().toISOString(),
    pipeline: ["scripts/scrape-assets.mjs", "scripts/contact-sheet.mjs", "scripts/curate-assets.mjs"],
    sources: ["Unsplash CDN (images.unsplash.com)", "Wikimedia Commons API (upload.wikimedia.org)"],
    validated: all.length,
    variantsValidated: all.reduce((n, i) => n + Object.keys(i.variants).length, 0),
    note: "Library imagery for the prototype. Replace with the studio's own commissioned photography before launch.",
  },
  images,
};

await writeFile("src/data/scraped-assets.json", JSON.stringify(out, null, 2));
console.log("wrote", all.length, "images,", out.meta.variantsValidated, "validated variants");
