import assets from "@/data/scraped-assets.json";

export type Asset = {
  key: string;
  alt: string;
  source: "unsplash" | "wikimedia-commons";
  src: string;
  width: number;
  height: number;
  credit: string;
  license?: string;
  page: string;
};

const images = assets.images as unknown as Record<string, Asset>;

export const allImages = Object.values(images);

export function img(key: string): Asset {
  const a = images[key];
  if (!a) throw new Error(`Unknown asset "${key}"`);
  return a;
}

/** Social-card sized version of a library image. */
export function ogImage(key: string) {
  const a = img(key);
  const url = a.source === "unsplash" ? a.src.replace(/w=\d+/, "w=1280") : a.src.replace(/\/\d+px-/, "/1280px-");
  return { url, width: 1280, height: Math.round((1280 * a.height) / a.width), alt: a.alt };
}
