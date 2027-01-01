(() => {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (data && data.meta) {
    document.title = `Writing — ${data.meta.name}`;
    const nameEl = document.querySelector("#brand-link .mark-name");
    if (nameEl) nameEl.textContent = data.meta.name;
  }

  const list = document.getElementById("post-list");
  const posts = (data && data.posts) || [];

  for (const post of posts) {
    const dateSpan = document.createElement("span");
    dateSpan.className = "post-date mono";
    dateSpan.textContent = post.date;

    const link = document.createElement("a");
    link.className = "post-link";
    link.href = `post.html?slug=${encodeURIComponent(post.slug)}`;
    link.textContent = post.title;

    const readSpan = document.createElement("span");
    readSpan.className = "post-read mono";
    readSpan.textContent = post.readingTime;

    const li = document.createElement("li");
    li.className = "post-item";
    li.append(dateSpan, link, readSpan);
    list.appendChild(li);
  }
})();
