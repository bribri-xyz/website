// Writing Across Borders — small enhancements (site works without JS)
(function () {
  document.documentElement.classList.remove("no-js");

  // Mobile nav
  const toggle = document.querySelector(".nav__toggle");
  const links = document.querySelector(".nav__links");
  if (toggle && links) {
    toggle.addEventListener("click", () => {
      const open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.textContent = open ? "Close" : "Menu";
    });
  }

  // Reading progress
  const bar = document.querySelector(".progress");
  if (bar) {
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      bar.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
    };
    document.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // Reveal on scroll
  const items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
    );
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add("in"));
  }

  // Revision notes toggle (revised essay)
  const noteBtn = document.querySelector("[data-toggle-notes]");
  if (noteBtn) {
    noteBtn.addEventListener("click", () => {
      const hidden = document.body.classList.toggle("hide-notes");
      noteBtn.setAttribute("aria-pressed", String(!hidden));
      noteBtn.textContent = hidden ? "Show revision notes" : "Hide revision notes";
    });
  }

  // Source filters (annotated bibliography)
  const filterBtns = document.querySelectorAll("[data-filter]");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const f = btn.dataset.filter;
      filterBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      document.querySelectorAll(".src").forEach((card) => {
        card.hidden = !(f === "all" || card.dataset.type === f);
      });
    });
  });

  // Playlist track expand (tap on touch devices)
  document.querySelectorAll(".track button").forEach((b) => {
    b.addEventListener("click", () => {
      const t = b.closest(".track");
      const open = t.classList.toggle("open");
      b.setAttribute("aria-expanded", String(open));
    });
  });

  // Reflection TOC highlighting + live word count
  const tocLinks = document.querySelectorAll(".toc a");
  if (tocLinks.length && "IntersectionObserver" in window) {
    const map = new Map();
    tocLinks.forEach((a) => {
      const sec = document.querySelector(a.getAttribute("href"));
      if (sec) map.set(sec, a);
    });
    const tio = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          tocLinks.forEach((a) => a.classList.remove("active"));
          map.get(e.target).classList.add("active");
        }
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    map.forEach((_, sec) => tio.observe(sec));
  }
  const wc = document.querySelector("[data-wordcount]");
  if (wc) {
    const target = document.querySelector(wc.dataset.wordcount);
    if (target) {
      const n = target.innerText.trim().split(/\s+/).filter(Boolean).length;
      wc.textContent = n.toLocaleString();
    }
  }
})();
