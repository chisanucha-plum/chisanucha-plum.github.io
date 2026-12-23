(() => {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const LANG_KEY = "cp_portfolio_lang";
  const DEFAULT_STAGE = "diagram";
  const SUPPORTED_LANGS = Object.keys(data.ui);

  let lang = data.meta.defaultLang || SUPPORTED_LANGS[0];
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (SUPPORTED_LANGS.includes(saved)) lang = saved;
  } catch {}

  const carouselIndex = {};
  let activeModalTrigger = null;

  // Pick text for the current language, or return plain strings as-is.
  function t(value) {
    if (value && typeof value === "object" && !Array.isArray(value)) {
      if (value[lang] !== undefined) return value[lang];
      if (value.en !== undefined) return value.en;
      return "";
    }
    return value ?? "";
  }

  const ui = () => data.ui[lang];
  const byId = (id) => document.getElementById(id);

  function el(tag, attrs = {}, children = []) {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(attrs)) {
      if (value === undefined || value === null || value === false) continue;
      if (key === "className") {
        node.className = value;
      } else if (key === "text") {
        node.textContent = value;
      } else if (key.startsWith("on")) {
        node.addEventListener(key.slice(2).toLowerCase(), value);
      } else {
        node.setAttribute(key, String(value));
      }
    }

    const list = Array.isArray(children) ? children : [children];
    for (const child of list) {
      if (child === null || child === undefined || child === false) continue;
      if (typeof child === "string") {
        node.appendChild(document.createTextNode(child));
      } else {
        node.appendChild(child);
      }
    }
    return node;
  }

  function makeArrowIcon(direction) {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("width", "13");
    svg.setAttribute("height", "13");
    svg.setAttribute("viewBox", "0 0 16 16");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.5");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");
    const path = document.createElementNS(ns, "path");
    path.setAttribute("d", direction === "prev" ? "M10 3.5L5.5 8 10 12.5" : "M6 3.5L10.5 8 6 12.5");
    svg.appendChild(path);
    return svg;
  }

  function makeLogo(src, alt, className = "logo-bare") {
    const img = el("img", { src, alt, className, loading: "lazy" });
    img.addEventListener("error", () => { img.hidden = true; }, { once: true });
    return img;
  }

  function makePlate(item, stageVariant) {
    const captionText = t(item.caption);
    const img = el("img", {
      src: item.src,
      alt: captionText ? `${item.title} — ${captionText}` : item.title,
      className: item.cover ? "plate-img plate-img--cover" : "plate-img",
      loading: "lazy",
    });
    if (item.pos) img.style.objectPosition = item.pos;

    return el("figure", { className: "plate" }, [
      el(
        "button",
        {
          type: "button",
          className: `plate-stage plate-stage--${stageVariant}`,
          "aria-label": `${item.title} — ${ui().zoomHint}`,
          onClick: (e) => openModal(item, e.currentTarget),
        },
        img
      ),
      el("figcaption", { className: "plate-caption-bar" }, [
        el("div", { className: "plate-caption-text" }, [
          el("span", { className: "plate-title", text: item.title }),
          captionText && el("span", { className: "plate-desc", text: captionText }),
        ]),
        item.link &&
          el("a", {
            className: "org-link pager",
            href: item.link.href,
            target: "_blank",
            rel: "noopener noreferrer",
            text: t(item.link.label),
          }),
      ]),
    ]);
  }

  function makeCarousel(items, id, stageVariant) {
    const s = ui();
    const total = items.length;
    let index = carouselIndex[id] || 0;

    const img = el("img", { className: "plate-img", loading: "lazy" });
    const vid = el("video", { className: "plate-img", controls: true, preload: "metadata", playsinline: true });
    const titleEl = el("span", { className: "plate-title" });
    const descEl = el("span", { className: "plate-desc" });
    const countEl = el("span", { className: "pager-count" });

    const stage = el(
      "div",
      {
        className: `plate-stage plate-stage--${stageVariant}`,
        role: "button",
        tabindex: "0",
        "aria-label": s.zoomHint,
        onClick: (e) => {
          if (!items[index].video) openModal(items[index], e.currentTarget);
        },
      },
      img
    );

    function show(next) {
      // Wrap around at the first and last slides.
      if (next < 0) index = total - 1;
      else if (next >= total) index = 0;
      else index = next;

      carouselIndex[id] = index;
      const item = items[index];

      if (item.video) {
        vid.src = item.src;
        vid.className = "plate-img";
        stage.className = `plate-stage plate-stage--${stageVariant} plate-stage--video`;
        stage.replaceChildren(vid);
      } else {
        vid.pause();
        img.src = item.src;
        img.alt = `${item.title} — ${t(item.caption)}`;
        img.className = item.cover ? "plate-img plate-img--cover" : "plate-img";
        img.style.objectPosition = item.cover && item.pos ? item.pos : "";
        stage.className = `plate-stage plate-stage--${stageVariant}`;
        stage.replaceChildren(img);
      }

      titleEl.textContent = item.title;
      descEl.textContent = t(item.caption);
      countEl.textContent = `${index + 1}/${total}`;
    }

    const fig = el("figure", { className: "plate", tabindex: "0" }, [
      stage,
      el("figcaption", { className: "plate-caption-bar" }, [
        el("div", { className: "plate-caption-text" }, [titleEl, descEl]),
        el("div", { className: "pager", role: "group", "aria-label": s.zoomHint }, [
          el("button", { type: "button", className: "pager-btn", "aria-label": s.prevSlide, onClick: () => show(index - 1) }, makeArrowIcon("prev")),
          countEl,
          el("button", { type: "button", className: "pager-btn", "aria-label": s.nextSlide, onClick: () => show(index + 1) }, makeArrowIcon("next")),
        ]),
      ]),
    ]);

    fig.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        show(index - 1);
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        show(index + 1);
      }
    });

    show(index);
    return fig;
  }

  function makePubGrid(groups) {
    const columns = groups.map((group) =>
      el("div", { className: "pub-media-col" }, [
        el("h4", { className: "pub-group-label", text: t(group.label) }),
        makeCarousel(group.items, `pub-${group.id}`, "viewer"),
      ])
    );
    return el("div", { className: "pub-media-grid" }, columns);
  }

  function renderTopbar(s) {
    const { meta } = data;
    document.documentElement.lang = lang;
    document.title = lang === "th" ? (meta.nameTh || meta.name) : meta.name;
    byId("skip-link").textContent = s.skipToContent;
    byId("nav-writing").textContent = s.sectionWriting;
    byId("lang-group").setAttribute("aria-label", s.langLabel);
    byId("btn-lang-en").setAttribute("aria-pressed", String(lang === "en"));
    byId("btn-lang-th").setAttribute("aria-pressed", String(lang === "th"));
  }

  function makeContactItems() {
    const { meta } = data;
    const links = [
      { label: meta.email, href: `mailto:${meta.email}` },
      { label: meta.phoneDisplay, href: `tel:${meta.phoneHref}`, className: "footer-link mono" },
      meta.github && { label: "GitHub ↗", href: meta.github, external: true },
      meta.linkedin && { label: "LinkedIn ↗", href: meta.linkedin, external: true },
    ].filter(Boolean);

    const items = [];
    links.forEach((link, i) => {
      if (i > 0) items.push(el("span", { className: "lang-sep", "aria-hidden": "true", text: "·" }));
      items.push(
        el("a", {
          className: link.className || "footer-link",
          href: link.href,
          target: link.external ? "_blank" : undefined,
          rel: link.external ? "noopener noreferrer" : undefined,
          text: link.label,
        })
      );
    });
    return items;
  }

  function renderHero(s) {
    const { meta } = data;
    byId("hero-section").replaceChildren(
      el("div", {}, [
        el("h1", { id: "hero-name", className: "hero-name", text: meta.name }),
        el("nav", { className: "hero-contact", "aria-label": s.sectionContact }, makeContactItems()),
        el("p", { className: "hero-tagline", text: t(data.hero) }),
      ]),
      el("div", { className: "hero-portrait-frame" }, [
        el("img", { src: meta.portraitPath, alt: s.portraitAlt, className: "hero-portrait", loading: "eager" }),
      ])
    );
  }

  function renderEducation(s) {
    const edu = data.education;
    byId("education-section").replaceChildren(
      el("div", { className: "grid-row" }, [
        el("div", {}, [
          el("h2", { id: "heading-education", className: "rail-label", text: s.sectionEducation }),
          el("span", { className: "rail-meta", text: edu.period }),
        ]),
        el("div", { className: "edu-row" }, [
          el("div", { className: "edu-main" }, [
            makeLogo(edu.logo, edu.logoAlt || edu.school, "logo-bare logo-bare--kmutt"),
            el("div", { className: "edu-text" }, [
              el("h3", { className: "edu-school", text: edu.school }),
              el("p", { className: "edu-degree", text: t(edu.degree) }),
            ]),
          ]),
          el("span", { className: "edu-gpax", text: `${s.gpaxLabel} ${edu.gpax}` }),
        ]),
      ])
    );
  }

  function renderPublication(s) {
    const pub = data.publication;
    byId("publication-section").replaceChildren(
      el("div", { className: "grid-row" }, [
        el("div", {}, [
          el("h2", { id: "heading-publication", className: "rail-label", text: s.sectionPublication }),
          el("span", { className: "rail-meta", text: pub.date }),
        ]),
        el("div", { className: "pub-content" }, [
          el("div", { className: "pub-head" }, [
            el("div", { className: "pub-head-text" }, [
              el("p", { className: "pub-venue" }, [
                el("span", { className: "pub-role", text: `${s.firstAuthorLabel} · ` }),
                `${pub.venue}, ${pub.location}`,
              ]),
              el("h3", { className: "pub-title", text: pub.title }),
            ]),
            el(
              "div",
              { className: "pub-logos" },
              pub.logos.map((lg) =>
                makeLogo(lg.src, lg.alt, lg.dark ? "logo-bare logo-bare--dark" : "logo-bare logo-bare--pub")
              )
            ),
          ]),
          el("p", { className: "pub-dataset" }, [
            el("strong", { text: `${s.datasetLabel}: ` }),
            t(pub.dataset),
          ]),
          makePubGrid(pub.mediaGroups),
        ]),
      ]),
      el("div", { className: "section-sub grid-row" }, [
        el("h2", { className: "rail-label", text: s.sectionCertifications }),
        el(
          "ul",
          { className: "cert-list" },
          data.certifications.map((c) => {
            const label = c.url
              ? el("a", {
                  className: "org-link",
                  href: c.url,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  text: `${c.name} ↗`,
                })
              : el("span", { text: c.name });
            return el("li", { className: "cert-item" }, [
              el("span", { className: "cert-logo-slot" }, makeLogo(c.logo, c.name, `logo-bare ${c.logoClass}`)),
              label,
            ]);
          })
        ),
      ])
    );
  }

  function makeMediaNode(media) {
    if (media.slides) {
      return makeCarousel(media.slides, media.id, media.stage || DEFAULT_STAGE);
    }
    return makePlate(media, media.stage || DEFAULT_STAGE);
  }

  function renderExperience(s) {
    const expRows = data.experience.map((item) => {
      const logos = item.logos.map((lg) => {
        const img = makeLogo(lg.src, lg.alt, "logo-bare logo-bare--role");
        if (!lg.url) return img;
        return el("a", { href: lg.url, target: "_blank", rel: "noopener noreferrer", "aria-label": lg.alt }, img);
      });

      const orgNode = item.url
        ? el("a", { className: "org-link", href: item.url, target: "_blank", rel: "noopener noreferrer", text: `${item.org} ↗` })
        : item.org;

      const entries = t(item.items);
      const entryLabels = new Set(entries.map((entry) => entry.label));
      const allMedia = item.media || [];

      const bullets = entries.map((entry) => {
        const matched = allMedia.filter((m) => m.for === entry.label);
        const textNode = el("div", { className: "exp-item-text" }, [
          el("strong", { className: "bullet-label", text: `${entry.label}: ` }),
          entry.text,
          entry.stack && el("span", { className: "bullet-stack", text: entry.stack }),
        ]);

        if (matched.length > 0) {
          return el("li", { className: "exp-item exp-item--media" }, [
            textNode,
            el("div", { className: "exp-item-media" }, matched.map(makeMediaNode)),
          ]);
        }
        return el("li", { className: "exp-item" }, [textNode]);
      });

      // Fallback so media with an unmatched or missing "for" label still shows up.
      const unmatched = allMedia.filter((m) => !entryLabels.has(m.for));
      const rightChildren = [
        el("h3", { className: "exp-role", text: item.role }),
        el("p", { className: "exp-org" }, orgNode),
        el("ul", { className: "exp-bullets" }, bullets),
      ];
      if (unmatched.length > 0) {
        rightChildren.push(
          el("div", { className: "exp-item-media exp-item-media--fallback" }, unmatched.map(makeMediaNode))
        );
      }

      return el("article", { className: "exp-row grid-row" }, [
        el("div", { className: "exp-rail" }, [
          el("div", { className: "exp-period", text: item.period }),
          el("div", { className: "rail-logos" }, logos),
        ]),
        el("div", { className: "exp-body" }, rightChildren),
      ]);
    });

    byId("experience-section").replaceChildren(
      el("div", { className: "exp-section-head grid-row" }, [
        el("h2", { id: "heading-experience", className: "rail-label", text: s.sectionExperience }),
        el("span", { "aria-hidden": "true" }),
      ]),
      el("div", { className: "exp-list" }, expRows)
    );
  }

  function renderSkills(s) {
    byId("skills-section").replaceChildren(
      el("div", { className: "grid-row" }, [
        el("h2", { id: "heading-skills", className: "rail-label", text: s.sectionSkills }),
        el(
          "div",
          {},
          data.skills.map((row) =>
            el("div", { className: "skill-row" }, [
              el("span", { className: "skill-key", text: row.label }),
              el("p", { className: "skill-values", text: t(row.text) }),
            ])
          )
        ),
      ]),
      el("div", { className: "section-sub grid-row" }, [
        el("h2", { className: "rail-label", text: s.sectionActivities }),
        el(
          "div",
          { className: "activity-list" },
          data.activities.map((a) =>
            el("div", { className: "activity-item" }, [
              el("span", { className: "activity-name", text: a.name }),
              el("p", { className: "activity-detail", text: t(a.detail) }),
            ])
          )
        ),
      ])
    );
  }

  function renderFooter(s) {
    const { meta } = data;
    byId("footer-section").replaceChildren(
      el("div", { className: "footer-links" }, [
        el("span", { className: "footer-loc", text: meta.name }),
        el("span", { className: "footer-loc", text: s.footerNote }),
      ])
    );
  }

  function renderAll() {
    const s = ui();
    renderTopbar(s);
    renderHero(s);
    renderEducation(s);
    renderPublication(s);
    renderExperience(s);
    renderSkills(s);
    renderFooter(s);
  }

  function openModal(item, trigger) {
    const captionText = t(item.caption);
    activeModalTrigger = trigger || document.activeElement;
    byId("modal-title").textContent = item.title;
    const captionEl = byId("modal-caption");
    captionEl.textContent = captionText;
    captionEl.hidden = !captionText;
    const closeBtn = byId("modal-close");
    closeBtn.setAttribute("aria-label", ui().modalClose);
    byId("modal-body").replaceChildren(
      el("img", {
        src: item.src,
        alt: captionText ? `${item.title} — ${captionText}` : item.title,
        className: "modal-image",
      })
    );
    byId("media-modal").hidden = false;
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  }

  function closeModal() {
    const modal = byId("media-modal");
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (activeModalTrigger) activeModalTrigger.focus();
    activeModalTrigger = null;
  }

  function setLang(next) {
    if (next === lang) return;
    lang = next;
    try { localStorage.setItem(LANG_KEY, next); } catch {}
    renderAll();
  }

  byId("btn-lang-en").addEventListener("click", () => setLang("en"));
  byId("btn-lang-th").addEventListener("click", () => setLang("th"));
  byId("modal-close").addEventListener("click", closeModal);
  document.querySelectorAll("[data-modal-close]").forEach((n) => n.addEventListener("click", closeModal));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

  renderAll();
})();
