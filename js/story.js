(() => {
  "use strict";

  const story = document.getElementById("story-stage");
  const stage = story && story.querySelector(".stage");
  const canvas = story && story.querySelector(".mosaic-field");
  const heroEl = document.getElementById("hero-section");
  const aboutEl = document.getElementById("about-section");
  if (!story || !stage || !canvas || !heroEl || !aboutEl) return;

  const mqDesktop = matchMedia("(min-width: 861px) and (min-height: 520px)");
  const mqReduced = matchMedia("(prefers-reduced-motion: reduce)");
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const COLS = 46;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const smooth = (a, b, v) => {
    const t = clamp((v - a) / (b - a));
    return t * t * (3 - 2 * t);
  };
  const lerp = (a, b, t) => a + (b - a) * t;

  let live = false;
  let patches = [];
  let patchBounds = { x0: 0, y0: 0, x1: 1, y1: 1 };
  let rows = 0;
  let stageW = 0;
  let stageH = 0;
  let heroBox = { x: 0, y: 0, w: 0, h: 0 };
  let aboutBox = { x: 0, y: 0, w: 0, h: 0 };
  let rafQueued = false;

  // Hash returns a deterministic 0..1 value per grid cell so no patch flickers.
  function cellHash(x, y) {
    let n = (x * 374761393 + y * 668265263) ^ 0x5bd1e995;
    n = Math.imul(n ^ (n >>> 15), 2246822519);
    return ((n ^ (n >>> 13)) >>> 0) / 4294967296;
  }

  function samplePortrait(img) {
    rows = Math.round(COLS * (img.naturalHeight / img.naturalWidth));
    const off = document.createElement("canvas");
    off.width = COLS;
    off.height = rows;
    const octx = off.getContext("2d", { willReadFrequently: true });
    octx.drawImage(img, 0, 0, COLS, rows);
    const { data } = octx.getImageData(0, 0, COLS, rows);

    let minX = 1, maxX = 0, minY = 1, maxY = 0;
    const out = [];
    for (let y = 0; y < rows; y++) {
      const vNorm = y / Math.max(1, rows - 1);
      const bottomFade = vNorm > 0.72 ? clamp((0.98 - vNorm) / 0.26) : 1;
      for (let x = 0; x < COLS; x++) {
        const i = (y * COLS + x) * 4;
        const alpha = (data[i + 3] / 255) * bottomFade;
        if (alpha < 0.25) continue;
        const lum = (0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]) / 255;
        const ink = clamp(1 - lum * 0.92);
        const sNorm = (0.24 + ink * 0.68) * Math.min(1, alpha * 1.15);
        if (sNorm < 0.2) continue;
        const nx = (x + 0.5) / COLS;
        const ny = (y + 0.5) / rows;
        if (nx < minX) minX = nx;
        if (nx > maxX) maxX = nx;
        if (ny < minY) minY = ny;
        if (ny > maxY) maxY = ny;
        const h = cellHash(x, y);
        out.push({
          nx,
          ny,
          sNorm,
          ink,
          fade: bottomFade,
          // Diagonal left-to-right wave order like a Vision Transformer / AOI scan sweep.
          delay: ((1 - nx) * 0.58 + ny * 0.42) * 0.34,
          arcY: (ny - 0.48) * 68 + (h - 0.5) * 18,
          accent: h > 0.935 && ink > 0.35,
        });
      }
    }
    patchBounds = { x0: minX, y0: minY, x1: maxX, y1: maxY };
    return out;
  }

  function containedRect(el) {
    const sRect = stage.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    return { x: r.left - sRect.left, y: r.top - sRect.top, w: r.width, h: r.height };
  }

  function measure() {
    if (!live) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    stageW = stage.clientWidth;
    stageH = stage.clientHeight;
    canvas.width = Math.max(1, Math.round(stageW * dpr));
    canvas.height = Math.max(1, Math.round(stageH * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const portrait = heroEl.querySelector(".hero-portrait-stage");
    const spot = aboutEl.querySelector(".about-spot-img");
    if (portrait && portrait.naturalWidth) heroBox = containedRect(portrait);
    if (spot) aboutBox = containedRect(spot);
  }

  function drawCornerBrackets(box, alpha) {
    if (alpha <= 0.01) return;
    const arm = 14;
    const pad = 12;
    const x0 = box.x + patchBounds.x0 * box.w - pad;
    const y0 = Math.max(0, box.y - 6);
    const x1 = box.x + patchBounds.x1 * box.w + pad;
    const y1 = Math.min(box.y + box.h - 4, box.y + patchBounds.y1 * box.h + pad);
    ctx.strokeStyle = `rgba(0, 102, 204, ${(0.36 * alpha).toFixed(3)})`;
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.moveTo(x0, y0 + arm); ctx.lineTo(x0, y0); ctx.lineTo(x0 + arm, y0);
    ctx.moveTo(x1 - arm, y0); ctx.lineTo(x1, y0); ctx.lineTo(x1, y0 + arm);
    ctx.moveTo(x0, y1 - arm); ctx.lineTo(x0, y1); ctx.lineTo(x0 + arm, y1);
    ctx.moveTo(x1 - arm, y1); ctx.lineTo(x1, y1); ctx.lineTo(x1, y1 - arm);
    ctx.stroke();
  }

  function draw(progress) {
    const p = clamp(progress);

    const heroOpacity = 1 - smooth(0.06, 0.42, p);
    const heroLift = -52 * smooth(0, 0.52, p);
    heroEl.style.setProperty("--scene-o", heroOpacity.toFixed(3));
    heroEl.style.setProperty("--scene-y", `${heroLift.toFixed(1)}px`);
    heroEl.classList.toggle("is-active", heroOpacity > 0.45);

    const aboutOpacity = smooth(0.56, 0.92, p);
    const aboutLift = 44 * (1 - smooth(0.52, 0.98, p));
    aboutEl.style.setProperty("--scene-o", aboutOpacity.toFixed(3));
    aboutEl.style.setProperty("--scene-y", `${aboutLift.toFixed(1)}px`);
    aboutEl.classList.toggle("is-active", aboutOpacity > 0.45);

    const photoFade = 1 - smooth(0.02, 0.22, p);
    const patchFade = smooth(0.02, 0.18, p) * (1 - smooth(0.78, 0.96, p));
    const spotFade = smooth(0.76, 0.95, p);
    const bracketAlpha = smooth(0.76, 0.96, p);
    const portrait = heroEl.querySelector(".hero-portrait-stage");
    const spot = aboutEl.querySelector(".about-spot-img");
    if (portrait) portrait.style.opacity = photoFade.toFixed(3);
    if (spot) spot.style.opacity = spotFade.toFixed(3);
    canvas.style.opacity = patchFade > 0.01 || bracketAlpha > 0.01 ? "1" : "0";

    ctx.clearRect(0, 0, stageW, stageH);
    if (!heroBox.w || !aboutBox.w) return;

    if (patchFade > 0.01 && patches.length) {
      const baseHeroCell = heroBox.w / COLS;
      const baseAboutCell = aboutBox.w / COLS;
      const morph = smooth(0.08, 0.88, p);

      for (let i = 0; i < patches.length; i++) {
        const d = patches[i];
        const local = clamp((morph - d.delay) / (1 - d.delay));
        const eased = local * local * (3 - 2 * local);
        const wave = Math.sin(eased * Math.PI);

        const x0 = heroBox.x + d.nx * heroBox.w;
        const y0 = heroBox.y + d.ny * heroBox.h;
        const x1 = aboutBox.x + d.nx * aboutBox.w;
        const y1 = aboutBox.y + d.ny * aboutBox.h;

        const cx = lerp(x0, x1, eased);
        const cy = lerp(y0, y1, eased) + d.arcY * wave;
        const size = lerp(d.sNorm * baseHeroCell, d.sNorm * baseAboutCell, eased) * (1 + 0.12 * wave);

        // Cobalt-blue tint flashes lightly on ~6% of patches only while sweeping across.
        const a = (0.28 + d.ink * 0.68) * d.fade * patchFade;
        if (d.accent && wave > 0.18) {
          const mix = clamp((wave - 0.18) * 1.15);
          const r = Math.round(lerp(29, 0, mix));
          const g = Math.round(lerp(29, 102, mix));
          const b = Math.round(lerp(31, 204, mix));
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${a.toFixed(2)})`;
        } else {
          ctx.fillStyle = `rgba(29, 29, 31, ${a.toFixed(2)})`;
        }
        ctx.fillRect(cx - size / 2, cy - size / 2, size, size);
      }
    }

    drawCornerBrackets(aboutBox, bracketAlpha);
  }

  function readScroll() {
    if (!live) return;
    const box = story.getBoundingClientRect();
    const run = Math.max(1, box.height - stage.offsetHeight);
    draw(clamp(-box.top / run));
  }

  function queue() {
    if (rafQueued || !live) return;
    rafQueued = true;
    requestAnimationFrame(() => {
      rafQueued = false;
      readScroll();
    });
  }

  function setMode() {
    const shouldLive = mqDesktop.matches && !mqReduced.matches;
    if (shouldLive === live) return;
    live = shouldLive;
    document.documentElement.classList.toggle("has-story", live);

    if (!live) {
      heroEl.style.removeProperty("--scene-o");
      heroEl.style.removeProperty("--scene-y");
      aboutEl.style.removeProperty("--scene-o");
      aboutEl.style.removeProperty("--scene-y");
      heroEl.classList.remove("is-active");
      aboutEl.classList.remove("is-active");
      const portrait = heroEl.querySelector(".hero-portrait-stage");
      const spot = aboutEl.querySelector(".about-spot-img");
      if (portrait) portrait.style.removeProperty("opacity");
      if (spot) spot.style.removeProperty("opacity");
      canvas.style.opacity = "0";
      return;
    }

    const img = heroEl.querySelector(".hero-portrait-stage");
    const init = () => {
      if (!live) return;
      if (!patches.length && img && img.naturalWidth) patches = samplePortrait(img);
      measure();
      readScroll();
    };
    if (img && img.complete && img.naturalWidth) init();
    else if (img) img.addEventListener("load", init, { once: true });
  }

  document.addEventListener("click", (e) => {
    const link = e.target.closest('a[href="#about-section"]');
    if (!link || !live) return;
    e.preventDefault();
    const targetY = story.offsetTop + Math.max(0, story.offsetHeight - stage.offsetHeight);
    window.scrollTo({ top: targetY, behavior: "smooth" });
  });

  new ResizeObserver(() => {
    if (!live) return;
    measure();
    readScroll();
  }).observe(aboutEl);

  // Re-sync opacity/boxes when language toggle re-renders Hero or About DOM nodes.
  const rerenderObserver = new MutationObserver(() => {
    if (!live) return;
    measure();
    readScroll();
  });
  rerenderObserver.observe(heroEl, { childList: true });
  rerenderObserver.observe(aboutEl, { childList: true });

  addEventListener("scroll", queue, { passive: true });
  addEventListener("resize", () => {
    if (!live) return;
    measure();
    readScroll();
  });
  mqDesktop.addEventListener("change", setMode);
  mqReduced.addEventListener("change", setMode);

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      if (!live) return;
      measure();
      readScroll();
    });
  }

  setMode();
})();
