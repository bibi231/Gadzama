#!/usr/bin/env node
// Build-time image pipeline for the static export (next/image optimisation is
// off with `output: "export"`).
//
//   assets/images/**.{jpg,png}  ->  public/images/opt/<name>-<width>.<hash>.webp
//                               ->  src/content/image-manifest.json
//
// Each source gets responsive widths (capped at the source width), content
// hashed file names (so Apache can cache them for a year, immutable), the
// intrinsic size (for width/height attributes, no layout shift) and a dominant
// colour used as the placeholder background while the photo loads.
//
// Runs automatically before `npm run dev` and `npm run build`. Outputs that
// already exist are reused, so repeat runs take well under a second.

import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC_DIR = path.join(root, "assets", "images");
const OUT_DIR = path.join(root, "public", "images", "opt");
const MANIFEST = path.join(root, "src", "content", "image-manifest.json");
const PUBLIC_PREFIX = "/images/opt/";

const WIDTHS = [320, 480, 960, 1600];
// Bump to force every variant to be regenerated after changing settings.
const PIPELINE_VERSION = "1";

/** Per-image overrides (keyed by path relative to assets/images, no extension). */
const OVERRIDES = {
  // Blurred backdrop: soft by nature, so it compresses hard without visible loss.
  "hero-bokeh": { quality: 55, widths: [480, 960, 1600] },
  // Transparent cut-outs: keep the alpha edge clean.
  "chief-hero-cut": { quality: 80, alphaQuality: 90 },
  "chief-hero-cut-mobile": { quality: 80, alphaQuality: 90 },
};

const DEFAULTS = { quality: 72, alphaQuality: 85 };

function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]
  );
}

function toHex({ r, g, b }) {
  return "#" + [r, g, b].map((v) => Math.round(v).toString(16).padStart(2, "0")).join("");
}

async function main() {
  mkdirSync(OUT_DIR, { recursive: true });
  const sources = walk(SRC_DIR).filter((f) => /\.(jpe?g|png)$/i.test(f)).sort();
  const manifest = {};
  const keep = new Set();
  let generated = 0;
  let reused = 0;

  for (const file of sources) {
    const rel = path.relative(SRC_DIR, file).split(path.sep).join("/");
    const key = rel.replace(/\.[^.]+$/, "");
    const opts = { ...DEFAULTS, ...(OVERRIDES[key] || {}) };
    const input = readFileSync(file);
    const hash = createHash("sha1")
      .update(input)
      .update(JSON.stringify({ opts, v: PIPELINE_VERSION }))
      .digest("hex")
      .slice(0, 10);

    const meta = await sharp(input).metadata();
    const width = meta.width;
    const height = meta.height;
    const hasAlpha = !!meta.hasAlpha;

    let widths = (opts.widths || WIDTHS).filter((w) => w < width);
    if (!widths.includes(width) && width <= (opts.widths || WIDTHS).at(-1)) widths.push(width);
    if (widths.length === 0) widths = [width];
    widths = [...new Set(widths)].sort((a, b) => a - b);

    const variants = [];
    for (const w of widths) {
      const h = Math.round((height * w) / width);
      const name = `${key.replace(/\//g, "-")}-${w}.${hash}.webp`;
      const out = path.join(OUT_DIR, name);
      keep.add(name);
      if (!existsSync(out)) {
        await sharp(input)
          .rotate()
          .resize({ width: w, withoutEnlargement: true })
          .webp({
            quality: opts.quality,
            alphaQuality: opts.alphaQuality,
            effort: 6,
            smartSubsample: true,
          })
          .toFile(out);
        generated++;
      } else {
        reused++;
      }
      variants.push({ w, h, src: PUBLIC_PREFIX + name, bytes: statSync(out).size });
    }

    let color = null;
    if (!hasAlpha) {
      const { dominant } = await sharp(input).resize(32).stats();
      color = toHex(dominant);
    }

    manifest["/images/" + rel] = { width, height, hasAlpha, color, variants };
  }

  // Remove stale variants from earlier runs.
  for (const f of readdirSync(OUT_DIR)) {
    if (!keep.has(f)) rmSync(path.join(OUT_DIR, f));
  }

  const json = JSON.stringify(manifest, null, 2) + "\n";
  const prev = existsSync(MANIFEST) ? readFileSync(MANIFEST, "utf8") : "";
  if (prev !== json) writeFileSync(MANIFEST, json);

  const totalSrc = sources.reduce((s, f) => s + statSync(f).size, 0);
  const totalOut = [...keep].reduce((s, f) => s + statSync(path.join(OUT_DIR, f)).size, 0);
  console.log(
    `images: ${sources.length} sources (${(totalSrc / 1024).toFixed(0)} KB) -> ${keep.size} webp variants ` +
      `(${(totalOut / 1024).toFixed(0)} KB total), ${generated} generated, ${reused} reused`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
