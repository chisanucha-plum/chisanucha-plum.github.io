(() => {
  "use strict";

  const meta = window.PORTFOLIO_DATA && window.PORTFOLIO_DATA.meta;
  if (meta && meta.name) {
    const nameEl = document.querySelector("#brand-link .mark-name");
    if (nameEl) nameEl.textContent = meta.name;
  }

  const skills = Array.isArray(window.AGENT_SKILLS) ? window.AGENT_SKILLS : [];
  const searchInput = document.getElementById("skill-search");
  const filtersEl = document.getElementById("skill-filters");
  const countEl = document.getElementById("skill-count");
  const cardsEl = document.getElementById("skill-cards");
  if (!searchInput || !filtersEl || !countEl || !cardsEl) return;

  const categories = ["All", ...new Set(skills.map((s) => s.category))];
  let activeCategory = "All";
  let query = "";

  function el(tag, attrs = {}, children = []) {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v === undefined || v === null || v === false) continue;
      if (k === "className") node.className = v;
      else if (k === "text") node.textContent = v;
      else if (k.startsWith("on")) node.addEventListener(k.slice(2).toLowerCase(), v);
      else node.setAttribute(k, String(v));
    }
    for (const child of Array.isArray(children) ? children : [children]) {
      if (child === null || child === undefined || child === false) continue;
      node.appendChild(typeof child === "string" ? document.createTextNode(child) : child);
    }
    return node;
  }

  function renderFilters() {
    filtersEl.replaceChildren(
      ...categories.map((cat) =>
        el("button", {
          type: "button",
          className: "filter-pill",
          "aria-pressed": String(cat === activeCategory),
          text: cat,
          onClick: () => {
            activeCategory = cat;
            renderFilters();
            renderCards();
          },
        })
      )
    );
  }

  function makeCard(skill) {
    const exampleId = `example-${skill.id}`;
    const exampleBox = el("div", { id: exampleId, className: "skill-example", hidden: true }, [
      el("p", { text: skill.example }),
    ]);

    const toggleBtn = el("button", {
      type: "button",
      className: "skill-action",
      "aria-expanded": "false",
      "aria-controls": exampleId,
      text: "Example prompt",
      onClick: () => {
        const open = exampleBox.hidden;
        exampleBox.hidden = !open;
        toggleBtn.setAttribute("aria-expanded", String(open));
        toggleBtn.textContent = open ? "Hide prompt" : "Example prompt";
      },
    });

    const actions = [toggleBtn];
    if (skill.url) {
      actions.push(
        el("a", {
          className: "skill-action",
          href: skill.url,
          target: "_blank",
          rel: "noopener noreferrer",
          text: "Source",
        })
      );
    }

    return el("li", { className: "skill-card" }, [
      el("div", { className: "skill-card-top" }, [
        el("span", { className: "skill-tag", text: skill.category }),
        el("span", { className: "skill-kind mono", text: skill.kind }),
      ]),
      el("h2", { className: "skill-card-title", text: skill.name }),
      el("p", { className: "skill-card-desc", text: skill.summary }),
      el("p", { className: "skill-card-source mono", text: skill.source }),
      el("div", { className: "skill-card-actions" }, actions),
      exampleBox,
    ]);
  }

  function renderCards() {
    const needle = query.trim().toLowerCase();
    const matched = skills.filter((s) => {
      if (activeCategory !== "All" && s.category !== activeCategory) return false;
      if (!needle) return true;
      const hay = `${s.name} ${s.category} ${s.kind} ${s.source} ${s.summary} ${s.example}`.toLowerCase();
      return hay.includes(needle);
    });

    countEl.textContent =
      matched.length === skills.length
        ? `${skills.length} skills`
        : `${matched.length} of ${skills.length} skills`;

    if (matched.length === 0) {
      cardsEl.replaceChildren(el("li", { className: "skill-empty", text: "No matching skills." }));
      return;
    }

    cardsEl.replaceChildren(...matched.map(makeCard));
  }

  searchInput.addEventListener("input", () => {
    query = searchInput.value;
    renderCards();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "/" && document.activeElement !== searchInput) {
      const tag = (document.activeElement && document.activeElement.tagName) || "";
      if (!/INPUT|TEXTAREA|SELECT/.test(tag)) {
        e.preventDefault();
        searchInput.focus();
      }
    } else if (e.key === "Escape" && document.activeElement === searchInput) {
      if (searchInput.value) {
        searchInput.value = "";
        query = "";
        renderCards();
      } else {
        searchInput.blur();
      }
    }
  });

  renderFilters();
  renderCards();
})();
