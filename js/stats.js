(function () {
  const stats = window.PORTFOLIO_STATS;
  if (!stats) return;

  const tz = "Asia/Shanghai";

  function repo(key) {
    return stats.repos && stats.repos[key];
  }
  function contrib(key) {
    return stats.contributions && stats.contributions[key];
  }
  function fmtStars(n) {
    return Number(n).toLocaleString("en-US");
  }
  function fmtDate(iso) {
    if (!iso) return "";
    const d = new Date(iso);
    if (isNaN(d.getTime())) return "";
    return new Intl.DateTimeFormat("en-US", {
      timeZone: tz,
      year: "numeric",
      month: "short",
      day: "numeric"
    }).format(d);
  }
  function fmtDateYMD(iso) {
    if (!iso) return "";
    const d = new Date(iso);
    if (isNaN(d.getTime())) return "";
    const parts = new Intl.DateTimeFormat("en-CA", {
      timeZone: tz,
      year: "numeric",
      month: "2-digit",
      day: "2-digit"
    }).format(d);
    return parts;
  }

  document.querySelectorAll("[data-stats-stars]").forEach(function (el) {
    const rec = repo(el.getAttribute("data-stats-stars"));
    if (!rec || rec.private) {
      el.hidden = true;
      return;
    }
    el.hidden = false;
    el.textContent = "★ " + fmtStars(rec.stars);
  });

  document.querySelectorAll("[data-stats-pushed]").forEach(function (el) {
    const rec = repo(el.getAttribute("data-stats-pushed"));
    if (!rec || rec.private || !rec.pushed_at) {
      el.hidden = true;
      return;
    }
    el.hidden = false;
    const ymd = el.getAttribute("data-stats-date-format") === "ymd";
    const date = ymd ? fmtDateYMD(rec.pushed_at) : fmtDate(rec.pushed_at);
    if (el.tagName === "DD") {
      el.textContent = date;
    } else {
      el.textContent = "Updated " + date;
    }
  });

  document.querySelectorAll("[data-stats-stars-forks]").forEach(function (el) {
    const rec = repo(el.getAttribute("data-stats-stars-forks"));
    if (!rec || rec.private) return;
    const stars = fmtStars(rec.stars);
    const forks = rec.forks == null ? "—" : fmtStars(rec.forks);
    el.textContent = stars + " / " + forks;
  });

  document.querySelectorAll("[data-stats-prs]").forEach(function (el) {
    const rec = contrib(el.getAttribute("data-stats-prs"));
    if (!rec || rec.merged_prs == null) return;
    const n = fmtStars(rec.merged_prs);
    const fmt = el.getAttribute("data-stats-prs-format") || "phrase";
    if (fmt === "count") {
      el.textContent = n;
    } else if (fmt === "role") {
      const role = rec.role ? rec.role + " — " : "";
      el.textContent = "Contributor" + (rec.role ? " (" + rec.role + ")" : "") + " — " + n + " merged PRs";
    } else {
      el.textContent = n + " merged PRs";
    }
  });
})();
