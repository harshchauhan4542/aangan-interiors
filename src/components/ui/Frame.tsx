import Image from "next/image";
import { img } from "@/lib/data";

type FrameProps = {
  asset: string;
  /** width / height; defaults to the photograph's own proportion */
  ratio?: number;
  sizes: string;
  lcp?: boolean;
  caption?: string;
  className?: string;
  /** Classes for the cropping box (radius, arch, height overrides) */
  boxClassName?: string;
  imageClassName?: string;
  /** Scale the photograph slightly so it can drift inside its frame */
  parallax?: boolean;
  focus?: string;
};

export function Frame({
  asset,
  ratio,
  sizes,
  lcp,
  caption,
  className = "",
  boxClassName = "",
  imageClassName = "",
  parallax,
  focus,
}: FrameProps) {
  const a = img(asset);
  const aspect = ratio ?? a.width / a.height;

  return (
    <figure className={className}>
      <div className={`relative w-full overflow-hidden bg-sand ${boxClassName}`} style={{ aspectRatio: aspect }}>
        <div
          className={parallax ? "absolute inset-x-0 -top-[8%] h-[116%]" : "absolute inset-0"}
          {...(parallax ? { "data-parallax": "" } : {})}
        >
          <Image
            src={a.src}
            alt={a.alt}
            fill
            sizes={sizes}
            loading={lcp ? "eager" : "lazy"}
            fetchPriority={lcp ? "high" : "auto"}
            className={`object-cover ${imageClassName}`}
            style={focus ? { objectPosition: focus } : undefined}
          />
        </div>
      </div>
      {caption && <figcaption className="mt-3 text-sm text-muted">{caption}</figcaption>}
    </figure>
  );
}
