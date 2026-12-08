// Generates the link-preview image (1200x630) and the square share picture
// (1080x1080) for gadzama.com.
//
//   node scripts/generate-og.mjs
//
// Needs Google Chrome or Edge (headless, for rendering the HTML layout) and
// sharp (already a dev dependency). Set CHROME=/path/to/chrome to override
// the browser lookup. Output: public/og/gadzama-og-2026.jpg (<300 KB, because
// WhatsApp drops large previews) and public/og/gadzama-share-square-2026.jpg.
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const fonts = path.join(root, "scripts", "og-fonts");
const portrait = pathToFileURL(path.join(root, "assets", "images", "cases-portrait.jpg")).href;
const outDir = path.join(root, "public", "og");
const f = (name) => pathToFileURL(path.join(fonts, name)).href;

const NAVY = "#0B182F";
const GOLD = "#E7C97A";

const base = `
@font-face{font-family:"Old Standard TT";font-weight:400;src:url(${f("old-standard-400.woff2")}) format("woff2")}
@font-face{font-family:"Old Standard TT";font-weight:700;src:url(${f("old-standard-700.woff2")}) format("woff2")}
@font-face{font-family:Inter;font-weight:100 900;src:url(${f("inter-var.woff2")}) format("woff2")}
*{margin:0;padding:0;box-sizing:border-box}
html,body{background:${NAVY};color:#fff;font-family:Inter,sans-serif;-webkit-font-smoothing:antialiased}
.name{font-family:"Old Standard TT",serif;font-weight:700;letter-spacing:.2px;line-height:1.04}
.gold{color:${GOLD}}
.rule{height:3px;width:84px;background:${GOLD}}
.honours{font-family:"Old Standard TT",serif;font-weight:700;color:${GOLD}}
.role{font-weight:400;color:rgba(255,255,255,.86);letter-spacing:.2px}
.url{font-weight:500;color:${GOLD};letter-spacing:2.4px}
`;

const wide = `<!doctype html><meta charset="utf-8"><style>${base}
body{width:1200px;height:630px;position:relative;overflow:hidden}
.photo{position:absolute;top:0;right:0;width:790px;height:630px;background:url(${portrait}) 50% 14%/790px auto no-repeat;
  -webkit-mask-image:linear-gradient(to right,transparent 0,#000 26%);mask-image:linear-gradient(to right,transparent 0,#000 26%)}
.shade{position:absolute;inset:0;background:linear-gradient(to bottom,rgba(11,24,47,0) 62%,rgba(11,24,47,.55) 100%)}
.frame{position:absolute;left:0;top:0;bottom:0;width:10px;background:${GOLD}}
.text{position:absolute;left:78px;top:116px;width:620px}
.name{font-size:78px}
.rule{margin:30px 0 24px}
.honours{font-size:44px;letter-spacing:1px;margin-bottom:12px}
.role{font-size:21px;line-height:1.4;white-space:nowrap}
.url{position:absolute;left:78px;bottom:46px;font-size:21px}
</style>
<div class="photo"></div><div class="shade"></div><div class="frame"></div>
<div class="text"><div class="name">Chief Joe-Kyari<br>Gadzama</div><div class="rule"></div>
<div class="honours">OFR, SAN</div>
<div class="role">Senior Advocate of Nigeria · Chartered Arbitrator</div></div>
<div class="url">gadzama.com</div>`;

const square = `<!doctype html><meta charset="utf-8"><style>${base}
body{width:1080px;height:1080px;position:relative;overflow:hidden}
.photo{position:absolute;top:0;left:0;width:1080px;height:700px;background:url(${portrait}) 50% 8%/1080px auto no-repeat;
  -webkit-mask-image:linear-gradient(to bottom,#000 70%,transparent 100%);mask-image:linear-gradient(to bottom,#000 70%,transparent 100%)}
.frame{position:absolute;left:0;right:0;bottom:0;height:10px;background:${GOLD}}
.text{position:absolute;left:0;right:0;top:672px;text-align:center}
.name{font-size:84px}
.rule{margin:24px auto 20px}
.honours{font-size:44px;letter-spacing:1px;margin-bottom:10px}
.role{font-size:27px}
.url{position:absolute;left:0;right:0;bottom:44px;text-align:center;font-size:24px}
</style>
<div class="photo"></div><div class="frame"></div>
<div class="text"><div class="name">Chief Joe-Kyari Gadzama</div><div class="rule"></div>
<div class="honours">OFR, SAN</div>
<div class="role">Senior Advocate of Nigeria · Chartered Arbitrator</div></div>
<div class="url">gadzama.com</div>`;

function findChrome() {
  const c = [
    process.env.CHROME,
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  ].filter(Boolean);
  const hit = c.find((p) => existsSync(p));
  if (!hit) throw new Error("No Chrome or Edge found; set CHROME=/path/to/browser");
  return hit;
}

const chrome = findChrome();
const tmp = mkdtempSync(path.join(tmpdir(), "gadzama-og-"));
mkdirSync(outDir, { recursive: true });

async function render(html, w, h, outName, maxKb) {
  const htmlPath = path.join(tmp, outName + ".html");
  const pngPath = path.join(tmp, outName + ".png");
  writeFileSync(htmlPath, html);
  execFileSync(chrome, [
    "--headless=new", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=1",
    "--allow-file-access-from-files", `--window-size=${w},${h}`,
    `--screenshot=${pngPath}`, "--virtual-time-budget=4000", pathToFileURL(htmlPath).href,
  ], { stdio: "ignore" });
  const dest = path.join(outDir, outName + ".jpg");
  for (let q = 88; q >= 60; q -= 4) {
    // sharp strips metadata by default; output is sRGB.
    await sharp(pngPath).resize(w, h).toColorspace("srgb")
      .jpeg({ quality: q, mozjpeg: true, chromaSubsampling: "4:2:0" }).toFile(dest);
    if (statSync(dest).size <= maxKb * 1024) break;
  }
  console.log(`${dest} ${w}x${h} ${(statSync(dest).size / 1024).toFixed(0)} KB`);
}

try {
  await render(wide, 1200, 630, "gadzama-og-2026", 250);
  await render(square, 1080, 1080, "gadzama-share-square-2026", 400);
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
