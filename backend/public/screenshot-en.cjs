/* Take screenshots of index-en.html at multiple scroll positions
 * so we can compare what the headless browser renders vs what the
 * user sees. Saves PNGs to assets/frames/preview/.
 */
const { chromium } = require("playwright-core");
const path = require("path");

const URL = "file:///E:/Art-Nexus-website/index-en.html";
const OUT_DIR = path.join(__dirname, "assets", "frames", "preview");

(async () => {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();

  const errors = [];
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
  page.on("pageerror", (e) => errors.push("PAGEERROR: " + e.message));

  await page.goto(URL, { waitUntil: "load", timeout: 30000 });
  await page.waitForTimeout(3000);

  // Force the diagnostic panel to stay hidden for screenshots.
  await page.evaluate(() => {
    const p = document.getElementById("an-diag");
    if (p) p.style.display = "none";
  });

  // Sample canvas pixel data at top of page.
  const canvasTop = await page.evaluate(() => {
    const cv = document.querySelector("canvas[data-frame-canvas]");
    if (!cv) return null;
    const ctx = cv.getContext("2d");
    const samples = {};
    const points = [
      ["center", cv.width/2, cv.height/2],
      ["tl", cv.width*0.25, cv.height*0.25],
      ["tr", cv.width*0.75, cv.height*0.25],
      ["bl", cv.width*0.25, cv.height*0.75],
      ["br", cv.width*0.75, cv.height*0.75],
    ];
    for (const [name, x, y] of points) {
      const d = ctx.getImageData(x, y, 1, 1).data;
      samples[name] = `rgb(${d[0]},${d[1]},${d[2]})`;
    }
    // Also dominant colors via small downsample
    const small = ctx.getImageData(0, 0, cv.width, cv.height).data;
    let r=0, g=0, b=0, n=0;
    for (let i = 0; i < small.length; i += 40) { // sample every 10th pixel
      r += small[i]; g += small[i+1]; b += small[i+2]; n++;
    }
    samples.avg = `rgb(${Math.round(r/n)},${Math.round(g/n)},${Math.round(b/n)})`;
    return { w: cv.width, h: cv.height, samples };
  });
  console.log("---canvas pixel sample (top of page)---");
  console.log(JSON.stringify(canvasTop, null, 2));

  // Screenshot 1: top of page
  await page.screenshot({ path: path.join(OUT_DIR, "page-top.png"), fullPage: false });
  console.log("saved page-top.png");

  // Scroll to 25%
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight * 0.25));
  await page.waitForTimeout(1000);
  await page.screenshot({ path: path.join(OUT_DIR, "page-25.png"), fullPage: false });
  console.log("saved page-25.png");

  // Scroll to 50%
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight * 0.5));
  await page.waitForTimeout(1000);
  await page.screenshot({ path: path.join(OUT_DIR, "page-50.png"), fullPage: false });
  console.log("saved page-50.png");

  // Scroll to 75%
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight * 0.75));
  await page.waitForTimeout(1000);
  await page.screenshot({ path: path.join(OUT_DIR, "page-75.png"), fullPage: false });
  console.log("saved page-75.png");

  // Full page screenshot
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(OUT_DIR, "page-full.png"), fullPage: true });
  console.log("saved page-full.png");

  // Screenshot just the first media-container
  const mediaEl = await page.$("[data-media-container]");
  if (mediaEl) {
    const box = await mediaEl.boundingBox();
    console.log("media-container bbox:", JSON.stringify(box));
    await mediaEl.screenshot({ path: path.join(OUT_DIR, "media-container-only.png") });
    console.log("saved media-container-only.png");
  } else {
    console.log("NO media-container found!");
  }

  console.log("---errors (" + errors.length + ")---");
  errors.slice(0, 10).forEach((e) => console.log("  " + e));

  await browser.close();
})().catch((e) => { console.error("CRASHED:", e); process.exit(2); });
