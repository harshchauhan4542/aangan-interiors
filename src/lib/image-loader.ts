"use client";

// Widths validated for every frame by scripts/curate-assets.mjs.
const WIDTHS = [640, 960, 1280, 1920];
// Wikimedia's thumbnail CDN only serves its standard sizes; 640px returns 400.
const COMMONS_WIDTHS = [960, 1280, 1920];

type LoaderArgs = { src: string; width: number; quality?: number };

function bucket(width: number, widths = WIDTHS) {
  return widths.find((w) => w >= width) ?? widths[widths.length - 1];
}

export default function imageLoader({ src, width, quality }: LoaderArgs) {
  if (src.includes("images.unsplash.com")) {
    const url = new URL(src);
    url.searchParams.set("w", String(bucket(width)));
    url.searchParams.set("q", String(quality ?? 80));
    return url.toString();
  }
  if (/(upload|thumb)\.wikimedia\.org/.test(src)) {
    // Commons thumbs encode the width in the filename: .../1920px-Name.jpg
    return src.replace(/\/\d+px-/, `/${bucket(width, COMMONS_WIDTHS)}px-`);
  }
  return src;
}
