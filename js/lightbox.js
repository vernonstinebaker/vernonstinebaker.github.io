(function () {
  const links = document.querySelectorAll("a.shot-link");
  if (!links.length) return;

  const box = document.createElement("div");
  box.className = "lightbox";
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-modal", "true");
  box.setAttribute("hidden", "");
  box.innerHTML = '<button type="button" class="lightbox-close" aria-label="Close">×</button><img alt="">';
  document.body.appendChild(box);

  const img = box.querySelector("img");
  const closeBtn = box.querySelector(".lightbox-close");

  function close() {
    box.classList.remove("is-open");
    box.setAttribute("hidden", "");
    img.removeAttribute("src");
    img.alt = "";
  }

  function open(href, alt) {
    img.src = href;
    img.alt = alt || "";
    box.removeAttribute("hidden");
    box.classList.add("is-open");
    closeBtn.focus();
  }

  links.forEach((a) => {
    a.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const pic = a.querySelector("img");
      open(a.href, pic ? pic.alt : "");
    });
  });

  box.addEventListener("click", (event) => {
    if (event.target === box || event.target === closeBtn) close();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && box.classList.contains("is-open")) close();
  });
})();
