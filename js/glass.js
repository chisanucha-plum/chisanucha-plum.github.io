(() => {
  "use strict";

  const nav = document.querySelector(".nav");
  if (!nav) return;

  const SVG_NS = "http://www.w3.org/2000/svg";
  const DRAG_THRESHOLD = 6;
  const links = Array.from(nav.querySelectorAll("a"));
  const mqDesktop = matchMedia("(min-width: 861px)");
  const mqReducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const mqSolid = matchMedia("(prefers-reduced-transparency: reduce)");
  const isChromium = Boolean(
    window.chrome || (navigator.userAgentData && navigator.userAgentData.brands.some((b) => b.brand === "Chromium"))
  );

  // One shared liquid capsule inside .nav (desktop hover + desktop/mobile finger scrub).
  const lens = document.createElement("span");
  lens.className = "nav-lens";
  lens.setAttribute("aria-hidden", "true");
  nav.prepend(lens);

  let hovering = null;
  let pointerId = null;
  let startX = 0;
  let releaseX = null;
  let scrubbing = false;
  let suppressClick = false;
  let filterSvg = null;
  let lastSize = "";

  const activeLink = () => nav.querySelector('a[aria-current="page"]');

  function clearOver() {
    for (const a of links) a.classList.remove("is-over");
  }

  function setLensRect(x, width, immediate = false) {
    if (immediate || mqReducedMotion.matches) lens.style.transition = "none";
    lens.style.width = `${width}px`;
    lens.style.transform = `translate3d(${x}px, 0, 0)`;
    lens.style.opacity = "1";
    if (immediate || mqReducedMotion.matches) {
      void lens.offsetWidth;
      lens.style.transition = "";
    }
  }

  function placeOnLink(link, immediate = false) {
    if (!link) {
      lens.style.opacity = "0";
      return;
    }
    setLensRect(link.offsetLeft, link.offsetWidth, immediate);
  }

  function syncActive(immediate = false) {
    if (scrubbing) return;
    placeOnLink(hovering || activeLink(), immediate);
  }

  function scrubTo(clientX) {
    const navRect = nav.getBoundingClientRect();
    const pad = mqDesktop.matches ? 4 : 5;
    const targetLink = links.reduce((best, a) => {
      const r = a.getBoundingClientRect();
      const dist = Math.abs(clientX - (r.left + r.width / 2));
      return !best || dist < best.dist ? { el: a, dist } : best;
    }, null)?.el;

    const width = targetLink ? targetLink.offsetWidth : lens.offsetWidth || 64;
    const rawX = clientX - navRect.left - width / 2;
    const minX = pad;
    const maxX = Math.max(pad, nav.clientWidth - pad - width);
    setLensRect(Math.min(maxX, Math.max(minX, rawX)), width, true);

    clearOver();
    if (targetLink) targetLink.classList.add("is-over");
  }

  function endScrub(e) {
    const wasScrubbing = scrubbing;
    if (pointerId !== null && nav.hasPointerCapture(pointerId)) {
      nav.releasePointerCapture(pointerId);
    }
    pointerId = null;
    scrubbing = false;
    nav.classList.remove("is-scrubbing");
    clearOver();
    if (wasScrubbing) {
      // Ignore synthetic pointerenter from releasePointerCapture until the mouse moves again.
      releaseX = e && typeof e.clientX === "number" ? e.clientX : null;
      hovering = null;
      placeOnLink(activeLink());
    }
  }

  // Dragging across .nav slides the glass droplet under the finger without changing pages.
  nav.addEventListener("pointerdown", (e) => {
    if (e.button > 0) return;
    pointerId = e.pointerId;
    startX = e.clientX;
    scrubbing = false;
    suppressClick = false;
  });

  nav.addEventListener("pointermove", (e) => {
    if (pointerId === null) {
      if (releaseX !== null && Math.abs(e.clientX - releaseX) > 3) releaseX = null;
      return;
    }
    if (e.pointerId !== pointerId) return;
    if (!scrubbing && Math.abs(e.clientX - startX) > DRAG_THRESHOLD) {
      scrubbing = true;
      suppressClick = true;
      nav.setPointerCapture(pointerId);
      nav.classList.add("is-scrubbing");
    }
    if (scrubbing) {
      e.preventDefault();
      scrubTo(e.clientX);
    }
  });

  nav.addEventListener("pointerup", endScrub);
  nav.addEventListener("pointercancel", endScrub);

  nav.addEventListener(
    "click",
    (e) => {
      if (!suppressClick) return;
      e.preventDefault();
      e.stopPropagation();
      suppressClick = false;
    },
    true
  );

  for (const link of links) {
    link.addEventListener("pointerenter", (e) => {
      if (e.pointerType !== "mouse" || scrubbing || releaseX !== null || !mqDesktop.matches) return;
      hovering = link;
      placeOnLink(link);
    });
    link.addEventListener("focus", () => {
      if (scrubbing || !mqDesktop.matches) return;
      hovering = link;
      placeOnLink(link);
    });
  }

  nav.addEventListener("pointerleave", () => {
    releaseX = null;
    hovering = null;
    syncActive();
  });
  nav.addEventListener("focusout", (e) => {
    if (nav.contains(e.relatedTarget)) return;
    hovering = null;
    syncActive();
  });

  // Follow scroll-spy aria-current updates from js/app.js.
  new MutationObserver(() => syncActive()).observe(nav, {
    subtree: true,
    attributes: true,
    attributeFilter: ["aria-current"],
  });

  function svgNode(tag, attrs = {}) {
    const node = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
    return node;
  }

  // Chromium refractive rim map for real Liquid Glass distortion behind desktop .nav.
  function updateLiquidFilter() {
    if (!isChromium || mqSolid.matches || !mqDesktop.matches) {
      nav.classList.remove("is-liquid");
      return;
    }
    const rect = nav.getBoundingClientRect();
    const w = Math.round(rect.width);
    const h = Math.round(rect.height);
    if (!w || !h) return;
    const key = `${w}x${h}`;
    if (key === lastSize) return;
    lastSize = key;

    const r = h / 2;
    const rim = 14;
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    const img = ctx.createImageData(w, h);
    const data = img.data;

    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const cx = Math.min(Math.max(x + 0.5, r), w - r);
        const dx = x + 0.5 - cx;
        const dy = y + 0.5 - r;
        const dist = Math.hypot(dx, dy) || 1;
        const bend = Math.max(0, 1 - (r - dist) / rim) ** 2;
        const i = (y * w + x) * 4;
        data[i] = 128 - (dx / dist) * bend * 127;
        data[i + 1] = 128 - (dy / dist) * bend * 127;
        data[i + 2] = 128;
        data[i + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);

    const svg = svgNode("svg", {
      width: 0,
      height: 0,
      style: "position:fixed;pointer-events:none",
      "aria-hidden": "true",
    });
    const filter = svgNode("filter", {
      id: "liquid-glass",
      x: 0,
      y: 0,
      width: w,
      height: h,
      filterUnits: "userSpaceOnUse",
      "color-interpolation-filters": "sRGB",
    });
    filter.append(
      svgNode("feImage", { href: canvas.toDataURL(), width: w, height: h, result: "map" }),
      svgNode("feDisplacementMap", {
        in: "SourceGraphic",
        in2: "map",
        scale: 28,
        xChannelSelector: "R",
        yChannelSelector: "G",
      })
    );
    svg.appendChild(filter);
    if (filterSvg) filterSvg.remove();
    filterSvg = svg;
    document.body.appendChild(svg);
    nav.classList.add("is-liquid");
  }

  function refresh() {
    syncActive(true);
    updateLiquidFilter();
  }

  new ResizeObserver(refresh).observe(nav);
  mqDesktop.addEventListener("change", refresh);
  mqSolid.addEventListener("change", updateLiquidFilter);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(refresh);
  addEventListener("blur", endScrub);

  refresh();
})();
