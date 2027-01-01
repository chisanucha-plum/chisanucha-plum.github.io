(() => {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  const siteName = (data && data.meta && data.meta.name) || "";
  if (siteName) {
    const nameEl = document.querySelector("#brand-link .mark-name");
    if (nameEl) nameEl.textContent = siteName;
  }

  const root = document.getElementById("article");

  function showMessage(text) {
    const p = document.createElement("p");
    p.className = "article-meta";
    p.append(document.createTextNode(`${text} `));

    const back = document.createElement("a");
    back.className = "footer-link";
    back.href = "writing.html";
    back.textContent = "Back to Writing";
    p.append(back);

    root.replaceChildren(p);
  }

  function renderMarkdownWithMath(raw) {
    let md = raw.replace(/^---[\s\S]*?---\s*/, "");
    const codeBlocks = [];
    const mathBlocks = [];

    // Swap out code and LaTeX so marked does not alter underscores or backslashes.
    md = md.replace(/```[\s\S]*?```|`[^`\n]+`/g, (match) => {
      const idx = codeBlocks.length;
      codeBlocks.push(match);
      return `@@CODE_${idx}@@`;
    });
    md = md.replace(/\$\$([\s\S]+?)\$\$/g, (_, tex) => {
      const idx = mathBlocks.length;
      mathBlocks.push({ tex, display: true });
      return `@@MATH_${idx}@@`;
    });
    md = md.replace(/\$([^$\n]+?)\$/g, (_, tex) => {
      const idx = mathBlocks.length;
      mathBlocks.push({ tex, display: false });
      return `@@MATH_${idx}@@`;
    });

    md = md.replace(/@@CODE_(\d+)@@/g, (_, idx) => codeBlocks[Number(idx)]);

    const html = marked.parse(md);
    return html.replace(/@@MATH_(\d+)@@/g, (_, idx) => {
      const item = mathBlocks[Number(idx)];
      return katex.renderToString(item.tex.trim(), {
        displayMode: item.display,
        throwOnError: false,
      });
    });
  }

  const slug = new URLSearchParams(location.search).get("slug");
  const posts = (data && data.posts) || [];
  const post = posts.find((p) => p.slug === slug);
  if (!post) {
    showMessage("Post not found.");
    return;
  }

  document.title = siteName ? `${post.title} — ${siteName}` : post.title;

  fetch(`posts/${encodeURIComponent(post.slug)}.md`)
    .then((res) => {
      if (!res.ok) throw new Error(res.status);
      return res.text();
    })
    .then((raw) => {
      const metaP = document.createElement("p");
      metaP.className = "article-meta";
      metaP.textContent = `${post.date} · ${post.readingTime}`;

      const h1 = document.createElement("h1");
      h1.className = "article-title";
      h1.textContent = post.title;

      const head = document.createElement("header");
      head.className = "article-head";
      head.append(metaP, h1);

      const body = document.createElement("div");
      body.className = "prose";
      body.innerHTML = renderMarkdownWithMath(raw);

      const article = document.createElement("article");
      article.append(head, body);
      root.replaceChildren(article);
    })
    .catch(() => {
      showMessage("Failed to load post.");
    });
})();
