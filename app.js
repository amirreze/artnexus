/* ===================================================================
   Art Nexus
   app.js
   -------------------------------------------------------------------
   Engine:
     • Lenis smooth scroll (lerp 0.05, smoothWheel, wheelMultiplier 1)
     • GSAP + ScrollTrigger, ticker-bound to Lenis
     • Canvas frame-sequence scrubbing driven by ScrollTrigger.progress
   Critical rules enforced:
     • Media sequence lives INSIDE .media-container (floating card,
       1px gold border, 16px radius). Never full-bleed background.
     • Frame rendering via requestAnimationFrame + ctx.drawImage.
     • Pointer-events disabled on canvas (no scroll hijack).
     • GPU acceleration: translate3d + will-change.
   Frame source:
     • Set FRAMES_BASE_URL to a directory of extracted WebP frames
       named 0001.webp ... 0NNN.webp. Leave null to use the built-in
       procedural generator so the scrub mechanic works out-of-box.
   =================================================================== */

(() => {
  "use strict";

  // Mark <html> as JS-ready immediately. This is what authorizes the
  // kinetic-text initial offsets in CSS. If JS never runs (e.g. script
  // blocked), the class is never added and all text stays visible —
  // so the page is never blank.
  document.documentElement.classList.add("js-ready");

  /* --------------------------------------------------------------- */
  /* Configuration                                                   */
  /* --------------------------------------------------------------- */
  const CONFIG = {
    // Real extracted WebP frames from the POV cinematic sequence.
    // Stitched: scene1-workshop + scene2-gallery + scene3-paris +
    // scene4-london + scene5-seal (36 s → 216 frames at 6 fps).
    // Frames are pre-brightened via ffmpeg eq filter (gamma/brightness lift).
    FRAMES_BASE_URL: "./assets/frames/hero/",
    FRAME_COUNT: 216,
    FRAME_PAD: 4, // 0001, 0002 ...
    FRAME_EXT: ".webp",

	    // POV journey scene map — scroll ranges are proportional to the
	    // clip durations (8 / 8 / 8 / 6 / 6 s out of 36 s total).
	    SCENE_MAP: [
	      { name: "The Workshop",       start: 0.0000, end: 0.2222, caption: "Where mastery begins" },
	      { name: "The First Gallery",  start: 0.2222, end: 0.4444, caption: "First major placement secured" },
	      { name: "Paris",              start: 0.4444, end: 0.6667, caption: "International elevation" },
	      { name: "London Art Fair",    start: 0.6667, end: 0.8333, caption: "Major fair representation" },
	      { name: "The Closing Seal",   start: 0.8333, end: 1.0000, caption: "Enduring partnership — representation, not consignment" },
	    ],

  };

  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  /* --------------------------------------------------------------- */
  /* Boot                                                            */
  /* --------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    const loader = document.querySelector("[data-loader]");
    const yearEl = document.querySelector("[data-year]");
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    initCursor();
    initHeader();
    initForm();
    initDiagnostic();

    // Hard safety net: no matter what the engine does (or fails to do),
    // never leave the user staring at a black loader. 6s max.
    const failSafe = setTimeout(() => {
      if (loader && !loader.classList.contains("is-ready")) {
        console.warn("[Art Nexus] engine timed out — revealing page.");
        loader.classList.add("is-ready");
      }
    }, 6000);

    // Wait for libraries, then start the engine.
    startEngine()
      .then(() => {
        clearTimeout(failSafe);
        if (loader) loader.classList.add("is-ready");
      })
      .catch((err) => {
        clearTimeout(failSafe);
        console.error("[Art Nexus] engine failed:", err);
        if (loader) loader.classList.add("is-ready");
      });
  });

  /* --------------------------------------------------------------- */
  /* On-page diagnostic overlay (toggle with ? key)                  */
  /* --------------------------------------------------------------- */
  function initDiagnostic() {
    const panel = document.createElement("div");
    panel.id = "an-diag";
    panel.setAttribute("aria-hidden", "true");
    panel.style.cssText = [
      "position:fixed","bottom:12px","right:12px","z-index:2147483647",
      "background:rgba(5,5,5,0.92)","color:#D4AF37",
      "font:11px/1.5 ui-monospace,Menlo,Consolas,monospace",
      "padding:10px 12px","border:1px solid #C5A059","border-radius:6px",
      "max-width:340px","pointer-events:none","display:none",
      "box-shadow:0 8px 24px rgba(0,0,0,0.6)",
      "white-space:pre"
    ].join(";");
    document.body.appendChild(panel);

    const update = () => {
      const loaded = window.__artnexus_frames_loaded__;
      const failed = window.__artnexus_frames_failed__;
      const cur    = window.__artnexus_current_frame__;
      const fc     = window.__artnexus_frame_count__;
      const prog   = window.__artnexus_current_progress__;
      const sm     = window.__artnexus_scene_map__;
      const scene  = (function(){
        if (!sm || prog == null) return "—";
        for (const s of sm) if (prog >= s.start && prog <= s.end) return s.name;
        return sm[sm.length-1] ? sm[sm.length-1].name : "—";
      })();
      const cv     = document.querySelector("canvas[data-frame-canvas]");
      const cvInfo = cv ? `${cv.width}×${cv.height}` : "no canvas";
      panel.textContent =
        "ART NEXUS — DIAGNOSTIC (? to hide)\n" +
        "─".repeat(36) + "\n" +
        "frame_count : " + (fc ?? "—") + "\n" +
        "loaded      : " + (loaded ?? "—") + "\n" +
        "failed      : " + (failed ?? "—") + "\n" +
        "current     : " + (cur ?? "0") + "\n" +
        "progress    : " + (prog != null ? prog.toFixed(3) : "—") + "\n" +
        "scene       : " + scene + "\n" +
        "canvas      : " + cvInfo;
    };
    setInterval(update, 250);

    document.addEventListener("keydown", (e) => {
      if (e.key === "?") {
        panel.style.display = panel.style.display === "none" ? "block" : "none";
      }
    });
    // Auto-show for first 8 seconds so you can spot issues on reload.
    panel.style.display = "block";
    setTimeout(() => { if (panel.style.display === "block") panel.style.display = "none"; }, 8000);
  }

  /* --------------------------------------------------------------- */
  /* Custom gold cursor                                              */
  /* --------------------------------------------------------------- */
  function initCursor() {
    const dot = document.querySelector("[data-cursor-dot]");
    const ring = document.querySelector("[data-cursor-ring]");
    if (!dot || !ring) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    let dx = 0,
      dy = 0,
      rx = 0,
      ry = 0,
      tx = 0,
      ty = 0;

    window.addEventListener("pointermove", (e) => {
      tx = e.clientX;
      ty = e.clientY;
      dx = tx;
      dy = ty;
    });

    function tick() {
      rx += (tx - rx) * 0.18;
      ry += (ty - ry) * 0.18;
      dot.style.transform = `translate(${dx}px, ${dy}px) translate(-50%, -50%)`;
      ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
      requestAnimationFrame(tick);
    }
    tick();

    document.querySelectorAll(
      "a, button, input, textarea, [data-apply-submit]"
    ).forEach((el) => {
      el.addEventListener("pointerenter", () => ring.classList.add("is-hover"));
      el.addEventListener("pointerleave", () =>
        ring.classList.remove("is-hover")
      );
    });
  }

  /* --------------------------------------------------------------- */
  /* Header scroll state                                             */
  /* --------------------------------------------------------------- */
  function initHeader() {
    const header = document.querySelector("[data-site-header]");
    if (!header) return;
    const onScroll = () => {
      if (window.scrollY > 40) header.classList.add("is-scrolled");
      else header.classList.remove("is-scrolled");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* --------------------------------------------------------------- */
  /* Application form (no backend — local validation + status)        */
  /* --------------------------------------------------------------- */
  function initForm() {
    const form = document.querySelector("[data-apply-form]");
    const status = document.querySelector("[data-apply-status]");
    if (!form || !status) return;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const name = (data.get("name") || "").toString().trim();
      const phone = (data.get("phone") || "").toString().trim();
      const portfolio = (data.get("portfolio") || "").toString().trim();
      const statement = (data.get("statement") || "").toString().trim();

      if (!name || !phone || !portfolio || !statement) {
        status.textContent = "Please complete every field before submitting.";
        status.style.color = "#d4af37";
        return;
      }
      try {
        new URL(portfolio);
      } catch {
        status.textContent = "Please enter a valid portfolio URL.";
        status.style.color = "#d4af37";
        return;
      }
      status.textContent =
        "Application received. Director Amirreza Parvizi will respond within 3 business days.";
      status.style.color = "#c5a059";
      form.reset();
    });
  }

  /* --------------------------------------------------------------- */
  /* Engine: Lenis + GSAP + ScrollTrigger + canvas scrub             */
  /* --------------------------------------------------------------- */
  async function startEngine() {
    const gsap = await waitFor(() => window.gsap);
    const ScrollTrigger = await waitFor(() => window.ScrollTrigger);
    let lenisLib = await waitFor(() => window.Lenis, 2500).catch(() => null);

    gsap.registerPlugin(ScrollTrigger);

    /* --- Lenis smooth scroll ------------------------------------- */
    let lenis = null;
    if (lenisLib && !prefersReduced) {
      lenis = new Lenis({
        lerp: 0.05,
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1.5,
      });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add((time) => lenis.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      // Fallback: native scroll still drives ScrollTrigger.
      window.addEventListener("scroll", () => ScrollTrigger.update(), {
        passive: true,
      });
    }

    /* --- Frame sequences ---------------------------------------- */
    const sequences = Array.from(
      document.querySelectorAll("[data-frame-canvas]")
    ).map((canvas) => createSequence(canvas));

    // Preload (or generate) frames, then reveal.
    await Promise.all(sequences.map((s) => s.ready));

    // Now build scroll choreography.
    buildKineticTypography(gsap, ScrollTrigger);
    buildServiceListHighlight(gsap, ScrollTrigger);
    buildPhaseListHighlight(gsap, ScrollTrigger);
    buildMediaCardParallax(gsap, ScrollTrigger);
    buildSceneScrubbing(gsap, ScrollTrigger, sequences);

    ScrollTrigger.refresh();
  }

  function waitFor(fn, timeout = 8000) {
    return new Promise((resolve, reject) => {
      const start = performance.now();
      const tick = () => {
        const v = fn();
        if (v) return resolve(v);
        if (performance.now() - start > timeout)
          return reject(new Error("timeout waiting for library"));
        requestAnimationFrame(tick);
      };
      tick();
    });
  }

  /* --------------------------------------------------------------- */
  /* Frame sequence (canvas)                                         */
  /* --------------------------------------------------------------- */
  function createSequence(canvas) {
    const ctx = canvas.getContext("2d", { alpha: false });
    const W = (canvas.width = 1280);
    const H = (canvas.height = 720);
    const count = CONFIG.FRAME_COUNT;
    const frames = new Array(count);
    let currentIdx = -1;

    // Draw a procedural placeholder so the scrub mechanic is fully
    // functional without real extracted frames. Replace by setting
    // CONFIG.FRAMES_BASE_URL to a folder of WebP frames.
    function drawProcedural(idx) {
      const t = idx / (count - 1); // 0..1
      ctx.fillStyle = "#0a0a0a";
      ctx.fillRect(0, 0, W, H);

      // Subtle moving radial vignette / light wash
      const g = ctx.createRadialGradient(
        W * (0.5 + 0.25 * Math.sin(t * Math.PI * 2)),
        H * (0.45 + 0.15 * Math.cos(t * Math.PI * 2)),
        60,
        W * 0.5,
        H * 0.5,
        W * 0.75
      );
      g.addColorStop(0, "rgba(197,160,89,0.18)");
      g.addColorStop(0.5, "rgba(197,160,89,0.05)");
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);

      // Enso arc that progresses with t — drawn as a sweeping gold ring
      const cx = W * 0.5;
      const cy = H * 0.5;
      const r = Math.min(W, H) * 0.32;
      const sweep = t * Math.PI * 2;
      ctx.lineWidth = 6;
      ctx.strokeStyle = "rgba(212,175,55,0.9)";
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + sweep);
      ctx.stroke();

      // Faint full ring
      ctx.lineWidth = 1;
      ctx.strokeStyle = "rgba(197,160,89,0.25)";
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();

      // Caption dot — phase marker
      ctx.fillStyle = "rgba(248,247,240,0.55)";
      ctx.font = "500 18px 'Cinzel', serif";
      const scene = sceneAt(t);
      ctx.fillText(`— ${scene.name} —`, 40, H - 40);
    }

    function sceneAt(progress) {
      const map = CONFIG.SCENE_MAP;
      for (const s of map) {
        if (progress >= s.start && progress <= s.end) return s;
      }
      return map[map.length - 1];
    }

	    async function loadRealFrames() {
	      // CRITICAL: file:// protocol security origin error is blocking canvas.
	      // We MUST use the base64 data URIs from frames-data.js (window.ART_NEXUS_FRAMES).
	      // Never fall back to local file:// URLs — Chrome treats them as unique origins.
	      const dataURIs = window.ART_NEXUS_FRAMES || [];
	      if (!dataURIs.length) {
	        console.error("[Art Nexus] CRITICAL: frames-data.js not loaded. Base64 frames required for file://.");
	        return false;
	      }

	      console.log(`[Art Nexus] Loading ${dataURIs.length} base64 frames (file:// safe path)`);


	      // Load sequentially from base64 (required for file:// security policy).
	      // Parallel loading often fails silently on file://.
	      let loaded = 0;
	      let failed = 0;
	      for (let i = 0; i < frames.length; i++) {
	        try {
	          frames[i] = await loadOneFrame(dataURIs[i]);
	          loaded++;
	        } catch (e) {
	          failed++;
	          console.warn(`Frame ${i} failed to load`);
	        }
	        if (i % 24 === 0 || i === frames.length - 1) {
	          window.__artnexus_frames_loaded__ = loaded;
	          window.__artnexus_frames_failed__ = failed;
	        }
	      }
	      console.log(`[Art Nexus] Frames loaded: ${loaded}/${frames.length}`);
	      window.__artnexus_frames_loaded__ = loaded;
	      window.__artnexus_frames_failed__ = failed;
	      return loaded > 0;

    }

    function loadOneFrame(dataURI) {
      return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = () => reject(new Error("frame load error"));
        img.src = dataURI;
      });
    }

    const ready = loadRealFrames().catch(() => null);

    function render(progress) {
      const idx = Math.min(
        count - 1,
        Math.max(0, Math.floor(progress * (count - 1)))
      );
      if (idx === currentIdx) return;
      currentIdx = idx;
      window.__artnexus_current_frame__ = idx;
      if (frames[idx]) {
        ctx.drawImage(frames[idx], 0, 0, W, H);
      } else {
        drawProcedural(idx);
      }
    }

    // Initial paint
    render(0);

    return { render, ready, canvas };
  }

  /* --------------------------------------------------------------- */
  /* Kinetic typography — per scene entrance/exit                    */
  /* --------------------------------------------------------------- */
	  function buildKineticTypography(gsap, ScrollTrigger) {
	    document.querySelectorAll("[data-kinetic]").forEach((root) => {
	      const items = root.querySelectorAll("[data-stagger]");
	      const isHero = root.closest(".scene--hero") !== null;

	      // entrance
	      gsap.to(items, {
	        opacity: 1,
	        y: 0,
	        duration: 1.2,
	        ease: "power3.out",
	        stagger: 0.1,
	        scrollTrigger: {
	          trigger: root,
	          start: "top 78%",
	          toggleActions: "play none none reverse",
	        },
	      });

	      // For the hero we want the main headline + lede to stay visible
	      // throughout the long cinematic scrub. Only the act-marker cycles.
	      if (isHero) return;

	      // exit for all other sections
	      const scene = root.closest(".scene");
	      if (!scene) return;
	      gsap.to(items, {
	        opacity: 0,
	        y: -40,
	        duration: 0.6,
	        ease: "power2.in",
	        scrollTrigger: {
	          trigger: scene,
	          start: "bottom 90%",
	          toggleActions: "play none none reverse",
	        },
	      });
	    });
	  }


  /* --------------------------------------------------------------- */
  /* Service list highlight (inactive 0.3 → active 1 by scroll)     */
  /* --------------------------------------------------------------- */
  function buildServiceListHighlight(gsap, ScrollTrigger) {
    const items = document.querySelectorAll(".service-list__item");
    if (!items.length) return;
    items.forEach((item, i) => {
      const total = items.length;
      const seg = 1 / total;
      ScrollTrigger.create({
        trigger: item.closest(".scene"),
        start: () => `top+=${i * seg * 100}% top`,
        end: () => `top+=${(i + 1) * seg * 100}% top`,
        onEnter: () => item.classList.add("is-active"),
        onLeaveBack: () => item.classList.remove("is-active"),
        onEnterBack: () => item.classList.add("is-active"),
        onLeave: () => item.classList.remove("is-active"),
      });
    });
  }

  /* --------------------------------------------------------------- */
  /* Phase list highlight                                            */
  /* --------------------------------------------------------------- */
  function buildPhaseListHighlight(gsap, ScrollTrigger) {
    const items = document.querySelectorAll(".phase-list__item");
    if (!items.length) return;
    items.forEach((item, i) => {
      const total = items.length;
      const seg = 1 / total;
      ScrollTrigger.create({
        trigger: item.closest(".scene"),
        start: () => `top+=${i * seg * 100}% top`,
        end: () => `top+=${(i + 1) * seg * 100}% top`,
        onEnter: () => item.classList.add("is-active"),
        onLeaveBack: () => item.classList.remove("is-active"),
        onEnterBack: () => item.classList.add("is-active"),
        onLeave: () => item.classList.remove("is-active"),
      });
    });
  }

  /* --------------------------------------------------------------- */
  /* Media card parallax — shifts right (scene 2) / left (scene 3)  */
  /* --------------------------------------------------------------- */
	  /* Media card parallax removed — hero is now the only canvas (full-bleed) */
	  function buildMediaCardParallax(gsap, ScrollTrigger) {
	    // No longer used. Duplicate canvases have been removed.
	  }


  /* --------------------------------------------------------------- */
  /* Scene scrubbing — map scroll progress to canvas frame index    */
  /* --------------------------------------------------------------- */
	  function buildSceneScrubbing(gsap, ScrollTrigger, sequences) {
	    if (!sequences.length) return;

	    const hero = document.querySelector(".scene--hero");
	    if (!hero) {
	      // fallback for safety
	      const body = document.body;
	      ScrollTrigger.create({
	        trigger: body,
	        start: "top top",
	        end: "bottom bottom",
	        scrub: 0.4,
	        onUpdate: (self) => {
	          const p = self.progress;
	          sequences.forEach((s) => s.render(p));
	          window.__artnexus_current_progress__ = p;
	        },
	      });
	      return;
	    }

	    // Hero-scoped scrub: only the tall cinematic hero drives the full journey.
	    // This prevents the same progress being fed to multiple canvases (the previous
	    // repetition bug) and keeps text overlays perfectly in sync with the video.
	    ScrollTrigger.create({
	      trigger: hero,
	      start: "top top",
	      end: "bottom bottom",
	      scrub: 0.5,
	      onUpdate: (self) => {
	        const p = self.progress;
	        sequences.forEach((s) => s.render(p));
	        syncActLabel(p);
	        window.__artnexus_current_progress__ = p;
	      },
	    });

	    window.__artnexus_frame_count__ = CONFIG.FRAME_COUNT;
	    window.__artnexus_scene_map__ = CONFIG.SCENE_MAP;
	  }

	  function syncActLabel(progress) {
	    const labelEl = document.querySelector("[data-act-label]");
	    const captionEl = document.querySelector("[data-act-caption]");
	    const marker = document.querySelector("[data-act-marker]");

	    if (!labelEl || !captionEl || !marker) return;

	    const map = CONFIG.SCENE_MAP;
	    let activeScene = map[map.length - 1];

	    for (const scene of map) {
	      if (progress >= scene.start && progress <= scene.end) {
	        activeScene = scene;
	        break;
	      }
	    }

	    const newLabel = `Act ${map.indexOf(activeScene) + 1} — ${activeScene.name}`;
	    const newCaption = activeScene.caption || "";

	    if (labelEl.textContent !== newLabel) {
	      marker.classList.remove("is-active");
	      setTimeout(() => {
	        labelEl.textContent = newLabel;
	        captionEl.textContent = newCaption;
	        marker.classList.add("is-active");
	      }, 180);
	    }
	  }

})();
