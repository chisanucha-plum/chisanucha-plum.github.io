(() => {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  const i18n = window.I18N || {};
  if (!data) return;

  const LANG_KEY = "cp_portfolio_lang";
  const DEFAULT_STAGE = "diagram";
  const ZH_FONT_URL =
    "https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;500;600;700&display=swap";

  const languages = data.meta.languages || [{ code: "en", short: "EN", name: "English", htmlLang: "en" }];
  const supportedCodes = languages.map((item) => item.code);
  const defaultLang = data.meta.defaultLang || supportedCodes[0];

  let lang = defaultLang;
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (supportedCodes.includes(saved)) lang = saved;
  } catch {}

  const carouselIndex = {};
  let activeModalTrigger = null;
  let zhFontLoaded = false;

  // Read translated text from i18n/<lang>.js with fallback to defaultLang.
  function t(key) {
    if (!key) return "";
    const dict = i18n[lang];
    if (dict && dict[key] !== undefined) return dict[key];
    const fallback = i18n[defaultLang];
    if (fallback && fallback[key] !== undefined) return fallback[key];
    return key;
  }

  function loadChineseFont() {
    if (zhFontLoaded) return;
    zhFontLoaded = true;
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = ZH_FONT_URL;
    document.head.appendChild(link);
  }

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

  function svgEl(tag, attrs = {}) {
    const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (const [key, value] of Object.entries(attrs)) {
      node.setAttribute(key, String(value));
    }
    return node;
  }

  function makeArrowIcon(direction) {
    const svg = svgEl("svg", {
      width: 13,
      height: 13,
      viewBox: "0 0 16 16",
      fill: "none",
      stroke: "currentColor",
      "stroke-width": 1.5,
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      "aria-hidden": "true",
    });
    const d = direction === "prev" ? "M10 3.5L5.5 8 10 12.5" : "M6 3.5L10.5 8 6 12.5";
    svg.appendChild(svgEl("path", { d }));
    return svg;
  }

  function makeExternalIcon() {
    const svg = svgEl("svg", {
      width: 12,
      height: 12,
      viewBox: "0 0 16 16",
      fill: "none",
      stroke: "currentColor",
      "stroke-width": 1.6,
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      "aria-hidden": "true",
    });
    svg.append(
      svgEl("path", { d: "M6 3.5h6.5V10" }),
      svgEl("path", { d: "M12.5 3.5L4 12" })
    );
    return svg;
  }

  function makeChevronDown() {
    const svg = svgEl("svg", {
      class: "lang-chevron",
      width: 12,
      height: 12,
      viewBox: "0 0 16 16",
      fill: "none",
      stroke: "currentColor",
      "stroke-width": 1.6,
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      "aria-hidden": "true",
    });
    svg.appendChild(svgEl("path", { d: "M4 6l4 4 4-4" }));
    return svg;
  }

  // Minimal geometric SVG flags so country icons render crisply on Windows too.
  function makeFlagIcon(code) {
    const svg = svgEl("svg", {
      class: "lang-flag",
      viewBox: "0 0 18 12",
      "aria-hidden": "true",
    });

    if (code === "th") {
      svg.append(
        svgEl("rect", { width: 18, height: 12, fill: "#A51931" }),
        svgEl("rect", { y: 2, width: 18, height: 8, fill: "#F4F5F8" }),
        svgEl("rect", { y: 4, width: 18, height: 4, fill: "#2D2A4A" })
      );
      return svg;
    }

    if (code === "zh") {
      svg.append(
        svgEl("rect", { width: 18, height: 12, fill: "#DE2910" }),
        svgEl("polygon", {
          points: "3.2,1.6 3.65,3 5.1,3 3.92,3.85 4.37,5.25 3.2,4.4 2.03,5.25 2.48,3.85 1.3,3 2.75,3",
          fill: "#FFDE00",
        }),
        svgEl("circle", { cx: 6.4, cy: 1.8, r: 0.48, fill: "#FFDE00" }),
        svgEl("circle", { cx: 7.5, cy: 2.9, r: 0.48, fill: "#FFDE00" }),
        svgEl("circle", { cx: 7.5, cy: 4.5, r: 0.48, fill: "#FFDE00" }),
        svgEl("circle", { cx: 6.4, cy: 5.7, r: 0.48, fill: "#FFDE00" })
      );
      return svg;
    }

    // Default: UK flag for English.
    svg.append(
      svgEl("rect", { width: 18, height: 12, fill: "#012169" }),
      svgEl("path", { d: "M0 0L18 12M18 0L0 12", stroke: "#FFFFFF", "stroke-width": 2.4 }),
      svgEl("path", { d: "M0 0L18 12M18 0L0 12", stroke: "#C8102E", "stroke-width": 1.1 }),
      svgEl("path", { d: "M9 0V12M0 6H18", stroke: "#FFFFFF", "stroke-width": 3.4 }),
      svgEl("path", { d: "M9 0V12M0 6H18", stroke: "#C8102E", "stroke-width": 1.8 })
    );
    return svg;
  }

  function makeLogo(src, alt, className = "logo-bare") {
    const img = el("img", { src, alt, className, loading: "lazy" });
    img.addEventListener("error", () => { img.hidden = true; }, { once: true });
    return img;
  }

  function makePlate(item, stageVariant) {
    const captionText = t(item.captionKey);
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
          "aria-label": `${item.title} — ${t("ui.zoomHint")}`,
          onClick: (e) => openModal(item, e.currentTarget),
        },
        img
      ),
      el("figcaption", { className: "plate-caption-bar" }, [
        el("div", { className: "plate-caption-text" }, [
          el("span", { className: "plate-title", text: item.title }),
          captionText && el("span", { className: "plate-desc", text: captionText }),
        ]),
      ]),
    ]);
  }

  function makeCarousel(items, id, stageVariant) {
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
        onClick: (e) => {
          if (!items[index].video) openModal(items[index], e.currentTarget);
        },
        onKeydown: (e) => {
          if (items[index].video) return;
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openModal(items[index], e.currentTarget);
          }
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
      const captionText = t(item.captionKey);

      if (item.video) {
        vid.src = item.src;
        vid.className = "plate-img";
        stage.className = `plate-stage plate-stage--${stageVariant} plate-stage--video`;
        stage.removeAttribute("role");
        stage.removeAttribute("tabindex");
        stage.removeAttribute("aria-label");
        stage.replaceChildren(vid);
      } else {
        vid.pause();
        img.src = item.src;
        img.alt = captionText ? `${item.title} — ${captionText}` : item.title;
        img.className = item.cover ? "plate-img plate-img--cover" : "plate-img";
        img.style.objectPosition = item.cover && item.pos ? item.pos : "";
        stage.className = `plate-stage plate-stage--${stageVariant}`;
        stage.setAttribute("role", "button");
        stage.setAttribute("tabindex", "0");
        stage.setAttribute("aria-label", `${item.title} — ${t("ui.zoomHint")}`);
        stage.replaceChildren(img);
      }

      titleEl.textContent = item.title;
      descEl.textContent = captionText;
      countEl.textContent = `${index + 1}/${total}`;
    }

    const captionChildren = [el("div", { className: "plate-caption-text" }, [titleEl, descEl])];
    if (total > 1) {
      captionChildren.push(
        el("div", { className: "pager", role: "group", "aria-label": t("ui.slideControls") }, [
          el("button", { type: "button", className: "pager-btn", "aria-label": t("ui.prevSlide"), onClick: () => show(index - 1) }, makeArrowIcon("prev")),
          countEl,
          el("button", { type: "button", className: "pager-btn", "aria-label": t("ui.nextSlide"), onClick: () => show(index + 1) }, makeArrowIcon("next")),
        ])
      );
    }

    const fig = el("figure", { className: "plate", tabindex: "0" }, [
      stage,
      el("figcaption", { className: "plate-caption-bar" }, captionChildren),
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
        el("h4", { className: "pub-group-label", text: t(group.labelKey) }),
        makeCarousel(group.items, `pub-${group.id}`, "viewer"),
      ])
    );
    return el("div", { className: "pub-media-grid" }, columns);
  }

  function renderLangDropdown() {
    const trigger = byId("lang-trigger");
    const menu = byId("lang-menu");
    const current = languages.find((item) => item.code === lang) || languages[0];

    trigger.setAttribute("aria-label", `${t("ui.langLabel")}: ${current.name}`);
    trigger.replaceChildren(
      makeFlagIcon(current.code),
      el("span", { text: current.short }),
      makeChevronDown()
    );

    const options = languages.map((item) =>
      el("li", { role: "none" }, [
        el(
          "button",
          {
            type: "button",
            role: "option",
            className: "lang-option",
            "aria-selected": String(item.code === lang),
            onClick: () => {
              closeLangMenu();
              setLang(item.code);
            },
          },
          [
            makeFlagIcon(item.code),
            el("span", { text: item.name }),
            el("span", { className: "lang-option-code", text: item.short }),
          ]
        ),
      ])
    );
    menu.replaceChildren(...options);
  }

  function closeLangMenu() {
    const menu = byId("lang-menu");
    const trigger = byId("lang-trigger");
    if (menu.hidden) return;
    menu.hidden = true;
    trigger.setAttribute("aria-expanded", "false");
  }

  function toggleLangMenu() {
    const menu = byId("lang-menu");
    const trigger = byId("lang-trigger");
    const willOpen = menu.hidden;
    menu.hidden = !willOpen;
    trigger.setAttribute("aria-expanded", String(willOpen));
    if (willOpen) {
      const selected = menu.querySelector('[aria-selected="true"]');
      if (selected) selected.focus();
    }
  }

  function setNavLabel(id, text) {
    const node = byId(id);
    if (!node) return;
    const span = node.querySelector("span");
    if (span) span.textContent = text;
    else node.textContent = text;
  }

  function renderTopbar() {
    const current = languages.find((item) => item.code === lang) || languages[0];
    document.documentElement.lang = current.htmlLang;
    document.title = t("meta.title");
    byId("skip-link").textContent = t("ui.skipToContent");
    setNavLabel("nav-about", t("ui.sectionAbout"));
    setNavLabel("nav-publication", t("ui.sectionPublication"));
    setNavLabel("nav-experience", t("ui.sectionExperience"));
    setNavLabel("nav-skills", t("ui.navSkillsShort"));
    setNavLabel("nav-writing", t("ui.sectionWriting"));
    renderLangDropdown();
  }

  function extractYears(period) {
    const matches = String(period || "").match(/\d{4}/g);
    if (!matches || matches.length === 0) return "";
    if (matches.length === 1 || matches[0] === matches[matches.length - 1]) return matches[0];
    return `${matches[0]}–${matches[matches.length - 1]}`;
  }

  function getContactEntries() {
    const { meta } = data;
    return [
      { short: t("ui.emailLabel"), text: meta.email, href: `mailto:${meta.email}` },
      { short: t("ui.phoneLabel"), text: meta.phoneDisplay, href: `tel:${meta.phoneHref}`, mono: true },
      meta.github && { short: "GitHub", text: "GitHub", href: meta.github, external: true },
      meta.linkedin && { short: "LinkedIn", text: "LinkedIn", href: meta.linkedin, external: true },
    ].filter(Boolean);
  }

  function renderHero() {
    const { meta } = data;
    const parts = meta.name.split(" ");
    const first = parts[0] || meta.name;
    const last = parts.slice(1).join(" ");
    const thName = (i18n.th && i18n.th["meta.title"]) || meta.name;
    const thParts = thName.split(" ");
    const thFirst = thParts[0] || thName;
    const thLast = thParts.slice(1).join(" ");

    const showThaiInitial = lang === "th";
    const enSpan = el("span", { className: "en", "aria-hidden": showThaiInitial ? "true" : undefined }, [
      `${first} `,
      last && el("span", { className: "hero-last", text: last }),
    ]);
    const thSpan = el("span", { className: "th", lang: "th", "aria-hidden": showThaiInitial ? undefined : "true" }, [
      `${thFirst} `,
      thLast && el("span", { className: "hero-last", text: thLast }),
    ]);

    const nameBtn = el(
      "button",
      {
        type: "button",
        className: "hero-name-toggle",
        "aria-label": t("ui.toggleNameHint"),
        title: t("ui.toggleNameHint"),
        onClick: () => {
          const showingTh = enSpan.getAttribute("aria-hidden") === "true";
          if (showingTh) {
            enSpan.removeAttribute("aria-hidden");
            thSpan.setAttribute("aria-hidden", "true");
          } else {
            thSpan.removeAttribute("aria-hidden");
            enSpan.setAttribute("aria-hidden", "true");
          }
        },
      },
      [enSpan, thSpan]
    );

    const quickLinks = getContactEntries().map((entry) =>
      el("a", {
        className: "hero-quick-link",
        href: entry.href,
        target: entry.external ? "_blank" : undefined,
        rel: entry.external ? "noopener noreferrer" : undefined,
        text: entry.short,
      })
    );

    byId("hero-section").replaceChildren(
      el("img", {
        src: meta.portraitPath,
        alt: t("ui.portraitAlt"),
        className: "hero-portrait-stage",
        loading: "eager",
      }),
      el("div", { className: "hero-inner wrap" }, [
        el("h1", { id: "hero-name", className: "hero-mega" }, nameBtn),
        el("div", { className: "hero-foot" }, [
          el("p", { className: "hero-meta", text: t("hero.summary") }),
          el("nav", { className: "hero-quick-links", "aria-label": t("ui.sectionContact") }, quickLinks),
        ]),
      ])
    );
  }

  function findExp(orgPrefix) {
    return (data.experience || []).find((item) => item.org.startsWith(orgPrefix));
  }

  function makeInlineLogo(src, text, labelClass = "bio-logo-label") {
    const img = el("img", { src, alt: "", loading: "lazy" });
    img.addEventListener("error", () => { img.hidden = true; }, { once: true });
    return el("span", { className: labelClass }, [img, text]);
  }

  function makeBioToken(text, href, logoSrc, labelClass, strong = true, external = false) {
    const content = makeInlineLogo(logoSrc, text, labelClass);
    const link = el(
      "a",
      {
        className: "bio-link",
        href,
        target: external ? "_blank" : undefined,
        rel: external ? "noopener noreferrer" : undefined,
      },
      content
    );
    return strong ? el("strong", {}, link) : link;
  }

  // Replace [[token]] placeholders with DOM nodes so i18n stays pure text with no innerHTML.
  function renderRichText(text, tokens) {
    const parts = String(text || "").split(/(\[\[[a-z]+\]\])/g);
    return parts.filter(Boolean).map((part) => {
      const match = part.match(/^\[\[([a-z]+)\]\]$/);
      if (match && tokens[match[1]]) return tokens[match[1]]();
      return part;
    });
  }

  function renderAbout() {
    const pluop = findExp("Pluop");
    const ofm = findExp("OfficeMate");
    const rv = findExp("RV Connex");
    const ofmLogo = ofm && ofm.logos[0];
    const crcLogo = ofm && ofm.logos[1];
    const ieeeLogo = data.publication.logos.find((lg) => lg.src.includes("ieee"));

    const tokens = {
      arm: () => el("strong", { text: lang === "th" ? "อาร์ม" : "Arm" }),
      kmutt: () => makeBioToken("KMUTT", "#education-section", data.education.logo, "bio-logo-label"),
      ieee: () =>
        makeBioToken(
          "ICARCV 2026",
          "#publication-section",
          ieeeLogo ? ieeeLogo.src : "assets/logos/ieee.svg",
          "bio-logo-label bio-logo-label--large"
        ),
      pluop: () =>
        makeBioToken("Pluop", pluop.url, pluop.logos[0].src, "bio-logo-label", true, true),
      ofm: () =>
        makeBioToken("OfficeMate", ofm.url, ofmLogo.src, "bio-logo-label bio-logo-label--wordmark", true, true),
      crc: () =>
        makeBioToken("Central Retail", crcLogo.url, crcLogo.src, "bio-logo-label bio-logo-label--wordmark", false, true),
      rv: () =>
        makeBioToken("RV Connex", rv.url, rv.logos[0].src, "bio-logo-label", true, true),
    };

    const portrait = el("img", {
      src: data.meta.portraitPath,
      alt: "",
      className: "about-spot-img",
      loading: "lazy",
    });

    const highlights = data.aboutHighlights || [];
    const nodes = [
      el("div", { className: "about-stage" }, [
        el("div", { className: "about-say" }, [
          el("h2", { id: "heading-about", className: "about-heading", text: t("ui.sectionAbout") }),
          el("p", { className: "about-bio" }, renderRichText(t("about.bio"), tokens)),
        ]),
        el("div", { className: "about-spot", "aria-hidden": "true" }, portrait),
      ]),
    ];

    if (highlights.length > 0) {
      nodes.push(
        el("div", { className: "about-strands-wrap" }, [
          el("h3", { className: "about-strands-title", text: t("about.strandsTitle") }),
          el(
            "ul",
            { className: "about-strands" },
            highlights.map((item) =>
              el("li", {}, [
                el("h4", { text: t(item.labelKey) }),
                el("p", {}, [
                  el("strong", {}, el("a", { className: "bio-link", href: item.href, text: item.title })),
                  el("span", {}, makeInlineLogo(item.logo, item.org, item.logoClass)),
                ]),
              ])
            )
          ),
        ])
      );
    }

    byId("about-section").replaceChildren(...nodes);
  }

  function renderEducation() {
    const edu = data.education;
    byId("education-section").replaceChildren(
      el("div", { className: "band-grid" }, [
        el("div", { className: "band-rail" }, [
          el("h2", { id: "heading-education", className: "band-heading", text: t("ui.sectionEducation") }),
          el("span", { className: "rail-meta", text: edu.period }),
          el("div", { className: "rail-logos" }, makeLogo(edu.logo, edu.logoAlt || edu.school, "logo-bare logo-bare--kmutt")),
        ]),
        el("div", { className: "band-body" }, [
          el("div", { className: "surface-card edu-row" }, [
            el("div", { className: "edu-text" }, [
              el("h3", { className: "edu-school", text: edu.school }),
              el("p", { className: "edu-degree", text: t(edu.degreeKey) }),
            ]),
            el("span", { className: "edu-gpax", text: `${t("ui.gpaxLabel")} ${edu.gpax}` }),
          ]),
        ]),
      ])
    );
  }

  function renderPublication() {
    const pub = data.publication;
    const pubRepoNode =
      pub.repo &&
      el("div", { className: "pub-actions" }, [
        el(
          "a",
          {
            className: "exp-action-link",
            href: pub.repo,
            target: "_blank",
            rel: "noopener noreferrer",
          },
          [el("span", { text: t("ui.githubRepo") }), makeExternalIcon()]
        ),
      ]);

    const openSourceItems = (data.openSource || []).map((item) =>
      el("li", { className: "exp-item exp-item--media" }, [
        el("div", { className: "exp-item-text" }, [
          el("h3", { className: "card-title", text: item.label }),
          item.subtitleKey && el("p", { className: "card-sub", text: t(item.subtitleKey) }),
          el("p", { className: "card-desc", text: t(item.textKey) }),
          item.link &&
            el("div", { className: "exp-actions" }, [
              el(
                "a",
                {
                  className: "exp-action-link",
                  href: item.link.href,
                  target: "_blank",
                  rel: "noopener noreferrer",
                },
                [el("span", { text: t(item.link.labelKey) }), makeExternalIcon()]
              ),
            ]),
        ]),
        item.media && el("div", { className: "exp-item-media" }, makeMediaNode(item.media)),
      ])
    );

    const blocks = [
      el("div", { className: "pub-band-head" }, [
        el("h2", { id: "heading-publication", className: "section-display", text: t("ui.sectionPublication") }),
        el("div", { className: "pub-band-meta" }, [
          el("span", { className: "rail-meta", text: pub.date }),
          el(
            "div",
            { className: "pub-band-logos" },
            pub.logos.map((lg) =>
              makeLogo(lg.src, lg.alt, lg.dark ? "logo-bare logo-bare--dark" : "logo-bare logo-bare--pub")
            )
          ),
        ]),
      ]),
      el("div", { className: "pub-content" }, [
        el("div", { className: "pub-overview" }, [
          el("div", { className: "pub-head" }, [
            el("p", { className: "pub-venue" }, [
              el("span", { className: "pub-role", text: `${t("ui.firstAuthorLabel")} · ` }),
              `${pub.venue}, ${pub.location}`,
            ]),
            el("h3", { className: "pub-title", text: pub.title }),
            pub.authors &&
              el(
                "p",
                { className: "pub-authors" },
                pub.authors.flatMap((name, i) => {
                  const node = name === data.meta.name ? el("strong", { text: name }) : name;
                  return i > 0 ? [", ", node] : [node];
                })
              ),
          ]),
          el("div", { className: "pub-summary" }, [
            el("p", { className: "pub-dataset" }, [
              el("strong", { text: `${t("ui.datasetLabel")}: ` }),
              t(pub.datasetKey),
            ]),
            pubRepoNode,
          ]),
        ]),
        makePubGrid(pub.mediaGroups),
      ]),
    ];

    if (openSourceItems.length > 0) {
      blocks.push(
        el("div", { className: "band-sub" }, [
          el("h2", { className: "section-display", text: t("ui.sectionOpenSource") }),
          el("ul", { className: "os-list" }, openSourceItems),
        ])
      );
    }

    blocks.push(
      el("div", { className: "band-sub band-grid" }, [
        el("div", { className: "band-rail" }, [
          el("h2", { className: "rail-label", text: t("ui.sectionCertifications") }),
        ]),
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
            return el("li", { className: "cert-item surface-card" }, [
              el("span", { className: "cert-logo-slot" }, makeLogo(c.logo, c.name, `logo-bare ${c.logoClass}`)),
              label,
            ]);
          })
        ),
      ])
    );

    byId("publication-section").replaceChildren(...blocks);
  }

  function makeMediaNode(media) {
    if (media.slides) {
      return makeCarousel(media.slides, media.id, media.stage || DEFAULT_STAGE);
    }
    return makePlate(media, media.stage || DEFAULT_STAGE);
  }

  function renderExperience() {
    const expRows = data.experience.map((item) => {
      const logos = item.logos.map((lg) => {
        const img = makeLogo(lg.src, lg.alt, "logo-bare logo-bare--role");
        if (!lg.url) return img;
        return el("a", { href: lg.url, target: "_blank", rel: "noopener noreferrer", "aria-label": lg.alt }, img);
      });

      const orgNode = item.url
        ? el("a", { className: "org-link", href: item.url, target: "_blank", rel: "noopener noreferrer", text: `${item.org} ↗` })
        : item.org;

      const entries = item.items || [];
      const entryLabels = new Set(entries.map((entry) => entry.label));
      const allMedia = item.media || [];

      const bullets = entries.map((entry) => {
        const matched = allMedia.filter((m) => m.for === entry.label);
        const actionsNode =
          entry.link &&
          el("div", { className: "exp-actions" }, [
            el(
              "a",
              {
                className: "exp-action-link",
                href: entry.link.href,
                target: "_blank",
                rel: "noopener noreferrer",
              },
              [el("span", { text: t(entry.link.labelKey) }), makeExternalIcon()]
            ),
          ]);

        if (matched.length > 0) {
          const textNode = el("div", { className: "exp-item-text" }, [
            el("h4", { className: "card-title", text: entry.label }),
            el("p", { className: "card-desc", text: t(entry.textKey) }),
            actionsNode,
          ]);
          return el("li", { className: "exp-item exp-item--media" }, [
            textNode,
            el("div", { className: "exp-item-media" }, matched.map(makeMediaNode)),
          ]);
        }

        const textNode = el("div", { className: "exp-item-text" }, [
          el("strong", { className: "bullet-label", text: `${entry.label}: ` }),
          t(entry.textKey),
          actionsNode,
        ]);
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

      return el("article", { className: "exp-group band-grid" }, [
        el("div", { className: "band-rail" }, [
          el("div", { className: "band-year band-year--sm", text: extractYears(item.period) }),
          el("div", { className: "exp-period", text: item.period }),
          el("div", { className: "rail-logos" }, logos),
        ]),
        el("div", { className: "exp-body band-body" }, rightChildren),
      ]);
    });

    byId("experience-section").replaceChildren(
      el("h2", { id: "heading-experience", className: "section-display", text: t("ui.sectionExperience") }),
      el("div", { className: "exp-list" }, expRows)
    );
  }

  function renderSkills() {
    byId("skills-section").replaceChildren(
      el("div", { className: "band-grid" }, [
        el("div", { className: "band-rail" }, [
          el("h2", { id: "heading-skills", className: "band-heading", text: t("ui.sectionSkills") }),
          el(
            "a",
            { className: "exp-action-link skills-log-link", href: "skills.html" },
            [el("span", { text: t("ui.agentSkillsLink") }), makeExternalIcon()]
          ),
        ]),
        el(
          "div",
          { className: "surface-card skills-card" },
          data.skills.map((row) =>
            el("div", { className: "skill-row" }, [
              el("span", { className: "skill-key", text: row.label }),
              el("p", { className: "skill-values", text: row.textKey ? t(row.textKey) : row.text }),
            ])
          )
        ),
      ])
    );
  }

  function renderActivities() {
    byId("activities-section").replaceChildren(
      el("div", { className: "band-grid" }, [
        el("div", { className: "band-rail" }, [
          el("h2", { id: "heading-activities", className: "band-heading", text: t("ui.sectionActivities") }),
        ]),
        el(
          "div",
          { className: "activity-list band-body" },
          data.activities.map((a) => {
            if (a.media) {
              return el("div", { className: "exp-item--media" }, [
                el("div", { className: "exp-item-text" }, [
                  el("h3", { className: "card-title", text: a.name }),
                  el("p", { className: "card-desc", text: t(a.detailKey) }),
                ]),
                el("div", { className: "exp-item-media" }, makeMediaNode(a.media)),
              ]);
            }
            return el("div", { className: "surface-card activity-item" }, [
              el("span", { className: "activity-name", text: a.name }),
              el("p", { className: "activity-detail", text: t(a.detailKey) }),
            ]);
          })
        ),
      ])
    );
  }

  function renderFooter() {
    const links = getContactEntries().map((entry) =>
      el("a", {
        className: "footer-link",
        href: entry.href,
        target: entry.external ? "_blank" : undefined,
        rel: entry.external ? "noopener noreferrer" : undefined,
        text: entry.short,
      })
    );

    byId("footer-section").replaceChildren(
      el("div", { className: "wrap footer-inner" }, [
        el("span", { className: "footer-copy", text: `© 2025 ${data.meta.name}` }),
        el("nav", { className: "footer-contact", "aria-label": t("ui.sectionContact") }, links),
      ])
    );
  }

  function setupScrollSpy() {
    const map = [
      ["about-section", "nav-about"],
      ["publication-section", "nav-publication"],
      ["experience-section", "nav-experience"],
      ["skills-section", "nav-skills"],
    ];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          for (const [, navId] of map) {
            const a = byId(navId);
            if (a) a.removeAttribute("aria-current");
          }
          const pair = map.find(([secId]) => secId === entry.target.id);
          if (pair) {
            const active = byId(pair[1]);
            if (active) active.setAttribute("aria-current", "page");
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );
    for (const [secId] of map) {
      const node = byId(secId);
      if (node) observer.observe(node);
    }
  }

  function renderAll() {
    if (lang === "zh") loadChineseFont();
    renderTopbar();
    renderHero();
    renderAbout();
    renderEducation();
    renderPublication();
    renderExperience();
    renderSkills();
    renderActivities();
    renderFooter();
  }

  function openModal(item, trigger) {
    const captionText = t(item.captionKey);
    activeModalTrigger = trigger || document.activeElement;
    byId("modal-title").textContent = item.title;
    const captionEl = byId("modal-caption");
    captionEl.textContent = captionText;
    captionEl.hidden = !captionText;
    const closeBtn = byId("modal-close");
    closeBtn.setAttribute("aria-label", t("ui.modalClose"));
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
    if (next === lang || !supportedCodes.includes(next)) return;
    lang = next;
    try { localStorage.setItem(LANG_KEY, next); } catch {}
    renderAll();
  }

  const langDropdown = byId("lang-dropdown");
  const langMenu = byId("lang-menu");
  const langTrigger = byId("lang-trigger");

  langTrigger.addEventListener("click", toggleLangMenu);
  langDropdown.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeLangMenu();
      langTrigger.focus();
      return;
    }
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    if (langMenu.hidden) {
      toggleLangMenu();
      return;
    }
    const btns = Array.from(langMenu.querySelectorAll(".lang-option"));
    const cur = btns.indexOf(document.activeElement);
    const next = e.key === "ArrowDown" ? (cur + 1) % btns.length : (cur - 1 + btns.length) % btns.length;
    btns[next].focus();
  });
  document.addEventListener("click", (e) => {
    if (!langDropdown.contains(e.target)) closeLangMenu();
  });

  byId("modal-close").addEventListener("click", closeModal);
  document.querySelectorAll("[data-modal-close]").forEach((n) => n.addEventListener("click", closeModal));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeLangMenu();
      closeModal();
    }
  });

  renderAll();
  setupScrollSpy();
})();
