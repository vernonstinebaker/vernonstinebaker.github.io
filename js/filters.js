(function () {
  const root = document.getElementById("tag-filters");
  if (!root) return;

  // Curated filters only: languages and platforms, in this order.
  const PRIMARY_TAGS = [
    "Swift", "Zig", "Rust", "Java",
    "SwiftUI", "iOS", "macOS", "Android", "MCP", "DGX Spark"
  ];

  const sections = Array.prototype.slice.call(document.querySelectorAll("main .section"));
  const cards = Array.prototype.slice.call(document.querySelectorAll("main .card"));

  function chipLabel(chip) {
    return (chip.textContent || "").replace(/\s+/g, " ").trim();
  }

  function cardTags(card) {
    return Array.prototype.slice.call(card.querySelectorAll(".chip"))
      .map(chipLabel)
      .filter(Boolean);
  }

  const present = {};
  cards.forEach(function (card) {
    cardTags(card).forEach(function (tag) { present[tag] = true; });
  });
  const tags = PRIMARY_TAGS.filter(function (tag) { return present[tag]; });

  let active = null;

  function renderBar() {
    root.replaceChildren();
    root.setAttribute("role", "toolbar");
    root.setAttribute("aria-label", "Filter projects by language or platform");

    const TAG_COLORS = {
      Swift: "#6ea8d8", Zig: "#f0a202", Rust: "#e5734a", Java: "#c45c26",
      SwiftUI: "#4cc3d9", iOS: "#ff7a9c", macOS: "#9b87f5", Android: "#a4c639", MCP: "#3dbdb0",
      "DGX Spark": "#8bc34a"
    };

    function addButton(label, pressed, onClick) {
      const btn = document.createElement("button");
      btn.type = "button";
      if (TAG_COLORS[label]) {
        btn.setAttribute("data-tag", label);
        const dot = document.createElement("span");
        dot.className = "lang-dot";
        dot.setAttribute("aria-hidden", "true");
        btn.appendChild(dot);
        btn.appendChild(document.createTextNode(label));
      } else {
        btn.textContent = label;
      }
      btn.setAttribute("aria-pressed", pressed ? "true" : "false");
      btn.addEventListener("click", onClick);
      root.appendChild(btn);
    }

    addButton("All", active === null, function () { setFilter(null); });
    tags.forEach(function (tag) {
      addButton(tag, active === tag, function () {
        setFilter(active === tag ? null : tag);
      });
    });
    root.hidden = false;
  }

  function setFilter(tag) {
    active = tag;
    cards.forEach(function (card) {
      const show = tag === null || cardTags(card).indexOf(tag) !== -1;
      card.classList.toggle("is-hidden", !show);
    });
    sections.forEach(function (section) {
      const any = Array.prototype.slice.call(section.querySelectorAll(".card"))
        .some(function (card) { return !card.classList.contains("is-hidden"); });
      section.classList.toggle("is-empty", !any);
    });
    renderBar();
  }

  document.querySelector("main").addEventListener("click", function (event) {
    const chip = event.target.closest(".card .chip");
    if (!chip) return;
    const tag = chipLabel(chip);
    if (tags.indexOf(tag) === -1) return;
    event.preventDefault();
    event.stopPropagation();
    setFilter(active === tag ? null : tag);
  });

  function sectionIdFromHref(href) {
    if (!href) return null;
    const hash = href.split("#")[1];
    if (!hash) return null;
    const section = document.getElementById(hash);
    return section && section.classList.contains("section") ? hash : null;
  }

  // Section nav should show the whole section, not a leftover tag filter.
  document.querySelectorAll("nav.nav-links a").forEach(function (link) {
    link.addEventListener("click", function () {
      if (sectionIdFromHref(link.getAttribute("href")) && active !== null) {
        setFilter(null);
      }
    });
  });

  window.addEventListener("hashchange", function () {
    if (sectionIdFromHref(location.hash) && active !== null) {
      setFilter(null);
    }
  });

  renderBar();
})();
