/* Accessible portfolio interactions. No external libraries or analytics. */
(() => {
  "use strict";

  const root = document.documentElement;
  const themeButton = document.getElementById("theme-button");
  const themeSymbol = document.getElementById("theme-symbol");
  const menuButton = document.getElementById("menu-button");
  const navigation = document.getElementById("navigation");
  const topbar = document.querySelector(".topbar");
  const year = document.getElementById("year");

  if (year) year.textContent = String(new Date().getFullYear());

  // The requested reference design uses a consistent dark-teal palette.
  // Do not restore earlier light-mode preferences over this redesigned homepage.
  root.dataset.theme = "dark";
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  if (themeMeta) themeMeta.content = "#041116";

  function closeMenu() {
    if (!navigation || !menuButton) return;
    navigation.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation menu");
  }

  if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
      const opening = !navigation.classList.contains("is-open");
      navigation.classList.toggle("is-open", opening);
      menuButton.setAttribute("aria-expanded", String(opening));
      menuButton.setAttribute("aria-label", opening ? "Close navigation menu" : "Open navigation menu");
    });
    navigation.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
    document.addEventListener("keydown", event => {
      if (event.key === "Escape") closeMenu();
    });
    document.addEventListener("click", event => {
      if (navigation.classList.contains("is-open") && !navigation.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
    });
  }

  function updateHeader() {
    if (topbar) topbar.classList.toggle("is-scrolled", window.scrollY > 12);
  }
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  const filterButtons = [...document.querySelectorAll(".filter[data-filter]")];
  const projectCards = [...document.querySelectorAll(".project-card[data-category]")];
  const announcement = document.createElement("span");
  announcement.className = "sr-only-status";
  announcement.setAttribute("role", "status");
  announcement.setAttribute("aria-live", "polite");
  announcement.style.cssText = "position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap";
  const grid = document.getElementById("project-grid");
  if (grid) grid.insertAdjacentElement("afterend", announcement);

  filterButtons.forEach(button => button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filterButtons.forEach(b => {
      const current = b === button;
      b.classList.toggle("active", current);
      b.setAttribute("aria-pressed", String(current));
    });
    let visibleCount = 0;
    projectCards.forEach(card => {
      const visible = filter === "all" || card.dataset.category === filter;
      card.hidden = !visible;
      if (visible) visibleCount += 1;
    });
    announcement.textContent = visibleCount + (visibleCount === 1 ? " project shown." : " projects shown.");
  }));
  // Highlight the current section without continuous effects or auto-zooming.
  const navLinks = [...document.querySelectorAll(".navigation .nav-link")];
  const trackedSections = [...document.querySelectorAll("main section[id]")].filter(section =>
    navLinks.some(link => link.getAttribute("href") === "#" + section.id)
  );
  function markActive(id) {
    navLinks.forEach(link => {
      const active = link.getAttribute("href") === "#" + id;
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  }
  navLinks.forEach(link => link.addEventListener("click", () => {
    const id = link.getAttribute("href").slice(1);
    markActive(id);
  }));
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting)
        .sort((a,b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) markActive(visible.target.id);
    }, {rootMargin:"-17% 0px -62% 0px",threshold:[0,.1,.3,.6]});
    trackedSections.forEach(section => observer.observe(section));
  }
})();
