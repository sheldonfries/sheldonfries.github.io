document.querySelector(".theme-toggle").addEventListener("click", () => {
  const root = document.documentElement;
  const isDark = root.dataset.theme
    ? root.dataset.theme === "dark"
    : matchMedia("(prefers-color-scheme: dark)").matches;
  root.dataset.theme = isDark ? "light" : "dark";
  localStorage.setItem("theme", root.dataset.theme);
});

// Posts: build the contents list from the article's top-level headings
const toc = document.querySelector(".toc");
if (toc) {
  const prose = document.querySelector(".prose");
  let headings = prose.querySelectorAll("h1[id]");
  if (headings.length < 2) headings = prose.querySelectorAll("h2[id]");
  if (headings.length >= 2) {
    toc.querySelector("ol").append(...[...headings].map(h => {
      const li = document.createElement("li");
      li.innerHTML = `<a href="#${h.id}"></a>`;
      li.firstChild.textContent = h.textContent;
      return li;
    }));
    toc.hidden = false;
  }
}

// Highlight the index entry for whichever section is in view
const indexLinks = [...document.querySelectorAll(".index a")]
  .map(a => [a, document.getElementById(decodeURIComponent(a.hash.slice(1)))])
  .filter(([, target]) => target);
if (indexLinks.length) {
  const update = () => {
    const line = innerHeight * 0.35;
    let current = indexLinks[0][0];
    for (const [a, target] of indexLinks) if (target.getBoundingClientRect().top <= line) current = a;
    indexLinks.forEach(([a]) => a.classList.toggle("active", a === current));
  };
  addEventListener("scroll", update, { passive: true });
  update();
}
