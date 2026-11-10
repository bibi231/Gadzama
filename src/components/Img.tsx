import type { CSSProperties } from "react";
import manifest from "@/content/image-manifest.json";

// Responsive <img> for the static export. Sources under /images/ are resolved
// through the build-time manifest (scripts/optimize-images.mjs) to hashed WebP
// variants with srcset, intrinsic width/height and a dominant-colour
// placeholder. The prop names follow next/image so call sites stay familiar.

type Variant = { w: number; h: number; src: string; bytes: number };
type Entry = {
  width: number;
  height: number;
  hasAlpha: boolean;
  color: string | null;
  variants: Variant[];
};

const images = manifest as Record<string, Entry>;

export function getImage(src: string): Entry {
  const entry = images[src];
  if (!entry) {
    throw new Error(`Img: "${src}" is not in the image manifest. Add it to assets/images and run npm run images.`);
  }
  return entry;
}

export function srcSetFor(src: string): string {
  return getImage(src)
    .variants.map((v) => `${v.src} ${v.w}w`)
    .join(", ");
}

/** URL of the smallest variant at least `minWidth` wide (or the largest). */
export function imageUrl(src: string, minWidth = 960): string {
  const { variants } = getImage(src);
  return (variants.find((v) => v.w >= minWidth) ?? variants[variants.length - 1]).src;
}

type ImgProps = {
  src: string;
  alt: string;
  sizes: string;
  /** Absolutely fill the (positioned) parent, like next/image `fill`. */
  fill?: boolean;
  /** Above-the-fold image: eager load. Only the LCP image should also set fetchPriority="high". */
  priority?: boolean;
  fetchPriority?: "high" | "low" | "auto";
  className?: string;
  style?: CSSProperties;
  /** Show the dominant colour while loading (default true for opaque photos). */
  placeholder?: boolean;
  /**
   * Media query under which this image is not downloaded at all (for art
   * direction where a sibling image is shown instead, e.g. "(min-width: 1280px)").
   * CSS must still hide the element in that range.
   */
  skipWhen?: string;
};

// 1x1 transparent GIF: the browser picks this source when `skipWhen` matches.
const BLANK = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

export default function Img({
  src,
  alt,
  sizes,
  fill = false,
  priority = false,
  fetchPriority,
  className,
  style,
  placeholder = true,
  skipWhen,
}: ImgProps) {
  const entry = getImage(src);
  const fallback = imageUrl(src, 960);
  const fillStyle: CSSProperties | undefined = fill
    ? { position: "absolute", inset: 0, width: "100%", height: "100%" }
    : undefined;
  const bg: CSSProperties | undefined =
    placeholder && entry.color ? { backgroundColor: entry.color } : undefined;

  const img = (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={fallback}
      srcSet={srcSetFor(src)}
      sizes={sizes}
      width={entry.width}
      height={entry.height}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={fetchPriority}
      className={className}
      style={{ ...bg, ...fillStyle, ...style }}
    />
  );

  if (!skipWhen) return img;
  return (
    <picture>
      <source media={skipWhen} srcSet={BLANK} />
      {img}
    </picture>
  );
}
