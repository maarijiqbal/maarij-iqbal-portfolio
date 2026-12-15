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

  // Contact form for GitHub Pages: Formspree accepts AJAX submissions once
  // the account owner adds the issued /f/<id> endpoint to the form markup.
  // Until then, the form opens an email draft rather than posting to a fake URL.
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    const submitButton = document.getElementById("contact-submit");
    const submitLabel = contactForm.querySelector(".contact-submit-label");
    const status = document.getElementById("contact-form-status");
    const mailtoButton = document.getElementById("contact-mailto-button");
    const deliveryNote = document.getElementById("contact-delivery-note");
    const privacyNote = contactForm.querySelector(".contact-form-privacy");
    const initialLabel = submitLabel ? submitLabel.textContent : "Send Message";

    function getFormspreeEndpoint() {
      const value = String(contactForm.dataset.formspreeEndpoint || "").trim();
      // Only a real, dashboard-issued Formspree endpoint is accepted.
      return /^https:\/\/formspree\.io\/f\/[A-Za-z0-9]+$/.test(value) ? value : "";
    }

    function showContactStatus(message, kind = "") {
      if (!status) return;
      status.textContent = message;
      status.classList.toggle("is-error", kind === "error");
      status.classList.toggle("is-pending", kind === "pending");
    }

    function openEmailDraft() {
      if (!contactForm.reportValidity()) return;
      const name = String(contactForm.elements.namedItem("name")?.value ?? "").trim();
      const senderEmail = String(contactForm.elements.namedItem("email")?.value ?? "").trim();
      const message = String(contactForm.elements.namedItem("message")?.value ?? "").trim();
      if (!name || !senderEmail || !message) return;
      const subject = "Portfolio inquiry from " + name;
      const body = "From: " + name + "\nReply-to: " + senderEmail + "\n\n" + message +
        "\n\nSent from the Maarij Iqbal portfolio.";
      const draft = "mailto:maarijiqbal40@gmail.com?subject=" +
        encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      showContactStatus("An email draft is opening. Please press Send in your email app; it has not been sent yet.", "pending");
      window.location.href = draft;
    }

    if (mailtoButton) mailtoButton.addEventListener("click", openEmailDraft);
    if (getFormspreeEndpoint()) {
      contactForm.action = getFormspreeEndpoint();
      if (deliveryNote) deliveryNote.textContent = "Prefer sending with your email app instead?";
      const fallbackHint = contactForm.querySelector(".contact-delivery-fallback small");
      if (fallbackHint) fallbackHint.textContent =
        "Formspree handles Send Message above. If you choose the email-app option, press Send there.";
      if (privacyNote) privacyNote.textContent =
        "Contact messages are processed by Formspree. Do not include passwords or confidential information.";
    }

    contactForm.addEventListener("input", () => {
      if (status?.textContent && (status.classList.contains("is-error") ||
          status.classList.contains("is-pending"))) showContactStatus("");
    });

    contactForm.addEventListener("submit", async event => {
      event.preventDefault();
      if (!contactForm.reportValidity() || submitButton?.disabled) return;

      const endpoint = getFormspreeEndpoint();
      if (!endpoint) {
        // No external account is linked yet. Compose an email rather than
        // claim a message was delivered or submit to an unregistered ID.
        openEmailDraft();
        return;
      }

      const payload = new FormData(contactForm);
      if (String(payload.get("_gotcha") || "").trim()) {
        contactForm.reset();
        return;
      }

      if (submitButton) submitButton.disabled = true;
      if (submitLabel) submitLabel.textContent = "Sending...";
      showContactStatus("Submitting your message...", "pending");

      const controller = typeof AbortController === "function" ? new AbortController() : null;
      const timeout = controller ? window.setTimeout(() => controller.abort(), 18000) : null;
      try {
        const response = await fetch(endpoint, {
          method: "POST",
          body: payload,
          headers: { Accept: "application/json" },
          ...(controller ? { signal: controller.signal } : {})
        });
        let result = {};
        try { result = await response.json(); } catch { /* Preserve HTTP error status. */ }
        if (response.ok && result.ok !== false && !result.error &&
            !(Array.isArray(result.errors) && result.errors.length)) {
          contactForm.reset();
          showContactStatus("Your message was accepted by the contact service. Thank you! Inbox delivery cannot be independently confirmed.", "success");
        } else if (response.status === 429) {
          showContactStatus("Too many requests right now. Please try again later or use the email link.", "error");
        } else {
          showContactStatus("The contact service could not accept your message. Please try the email-app option instead.", "error");
        }
      } catch {
        showContactStatus("Network error: your message was not confirmed as sent. Please use the email-app option.", "error");
      } finally {
        if (timeout !== null) window.clearTimeout(timeout);
        if (submitButton) submitButton.disabled = false;
        if (submitLabel) submitLabel.textContent = initialLabel;
      }
    });
  }

  // Subtle one-time entrance transitions on scroll. Never animate portrait scale.
  const prefersReducedMotion = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!prefersReducedMotion && "IntersectionObserver" in window) {
    const revealElements = [...document.querySelectorAll(
      "#about .about-layout > *, #projects .section-heading-row > *, " +
      "#projects .project-card, #skills .skills-layout > *, #skills .skill-group, " +
      "#certifications .credentials-layout > *, #certifications .credentials-card, " +
      "#contact .contact-intro, #contact .contact-form"
    )];

    // Give the browser a moment to paint before playing transitions once.
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -32px 0px", threshold: 0.07 });

    revealElements.forEach((element, index) => {
      element.classList.add("reveal-item");
      element.style.setProperty("--reveal-delay", String(index % 3 * 65) + "ms");
      revealObserver.observe(element);
    });
    root.classList.add("motion-ready");
  }
})();
