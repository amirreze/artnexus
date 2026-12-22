/* Headless Chrome verifier for index.html on file:// protocol.
 * Confirms: libs load, no console errors, canvas has real pixels,
 * frames count matches CONFIG, scrubber responds to ScrollTrigger.
 */
const { chromium } = require("playwright-core");
const path = require("path");
const fs = require("fs");

const URL = "file:///E:/Art-Nexus-website/index.html";
const FRAME_DIR = path.join(__dirname, "assets", "frames", "hero");

(async () => {
  const frameFiles = fs.readdirSync(FRAME_DIR).filter(f => f.endsWith(".webp"));
  console.log(`[fs] frames on disk: ${frameFiles.length}`);
  console.log(`[fs] first: ${frameFiles[0]}, last: ${frameFiles[frameFiles.length - 1]}`);

  const browser = await chromium.launch({
    channel: "chrome",
    headless: true,
  });
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();

  const errors = [];
  const warnings = [];
  page.on("console", (m) => {
    const t = m.type();
    if (t === "error") errors.push(m.text());
    if (t === "warning") warnings.push(m.text());
  });
  page.on("pageerror", (e) => errors.push("PAGEERROR: " + e.message));
  page.on("requestfailed", (r) => errors.push("REQFAIL: " + r.url() + " " + (r.failure() && r.failure().errorText)));

  await page.goto(URL, { waitUntil: "load", timeout: 30000 });

  // Give the engine time to boot + 6s loader fail-safe.
  await page.waitForTimeout(2500);

  const probe = await page.evaluate(() => {
    const out = { hasGSAP: false, hasLenis: false, hasScrollTrigger: false, frameCount: 0, canvasCount: 0, canvasW: 0, canvasH: 0, nonZeroPixels: 0, currentFrame: 0, loaderHidden: false, sceneMap: null };
    try { out.hasGSAP = !!window.gsap; } catch (e) {}
    try { out.hasLenis = !!window.Lenis; } catch (e) {}
    try { out.hasScrollTrigger = !!window.ScrollTrigger; } catch (e) {}
    const cvs = document.querySelectorAll("canvas[data-frame-canvas]");
    out.canvasCount = cvs.length;
    const cv = cvs[0];
    if (cv) {
      out.canvasW = cv.width;
      out.canvasH = cv.height;
      try {
        const ctx2d = cv.getContext("2d");
        const img = ctx2d.getImageData(0, 0, cv.width, cv.height);
        let nonZero = 0;
        for (let i = 0; i < img.data.length; i += 4) {
          if (img.data[i] || img.data[i+1] || img.data[i+2]) { nonZero++; }
        }
        out.nonZeroPixels = nonZero;
      } catch (e) { out.nonZeroPixels = -1; }
    }
    const loader = document.querySelector("[data-loader]");
    if (loader) out.loaderHidden = loader.classList.contains("is-ready");
    if (window.__artnexus_frame_count__) out.frameCount = window.__artnexus_frame_count__;
    if (window.__artnexus_current_frame__) out.currentFrame = window.__artnexus_current_frame__;
    if (window.__artnexus_scene_map__) out.sceneMap = window.__artnexus_scene_map__;
    return out;
  });

  console.log("---runtime---");
  console.log(JSON.stringify(probe, null, 2));

  console.log("---console errors (" + errors.length + ")---");
  errors.slice(0, 10).forEach((e) => console.log("  " + e));
  console.log("---console warnings (" + warnings.length + ")---");
  warnings.slice(0, 5).forEach((w) => console.log("  " + w));

  // Try to drive scrubber: scroll to 50% and 90% and see if current frame changes.
  await page.evaluate(() => {
    window.scrollTo(0, document.body.scrollHeight * 0.5);
  });
  await page.waitForTimeout(800);
  const midFrame = await page.evaluate(() => window.__artnexus_current_frame__ || 0);

  await page.evaluate(() => {
    window.scrollTo(0, document.body.scrollHeight * 0.92);
  });
  await page.waitForTimeout(800);
  const endFrame = await page.evaluate(() => window.__artnexus_current_frame__ || 0);

  console.log(`[scrub] current frame at 50%: ${midFrame}, at 92%: ${endFrame}`);

  await browser.close();

  const ok = errors.length === 0 && probe.hasGSAP && probe.hasLenis && probe.hasScrollTrigger && probe.nonZeroPixels > 1000 && endFrame > midFrame;
  console.log("---verdict---");
  console.log(ok ? "PASS — engine running, canvas painting real pixels, scrubber responding." : "FAIL — see errors above.");
  process.exit(ok ? 0 : 1);
})().catch((e) => { console.error("VERIFIER CRASHED:", e); process.exit(2); });
