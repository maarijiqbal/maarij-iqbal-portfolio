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

  // The form accepts any syntactically valid email (personal or work).
  // Send as FormData to the verified Formspree endpoint and show the
  // confirmation dialog ONLY after Formspree acknowledges acceptance.
  // The HTML POST action remains a fallback when JavaScript is disabled.
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    const mailtoButton = document.getElementById("contact-mailto-button");
    const submitButton = document.getElementById("contact-submit");
    const submitLabel = contactForm.querySelector(".contact-submit-label");
    const status = document.getElementById("contact-form-status");
    const successDialog = document.getElementById("contact-success-dialog");
    const successClose = document.getElementById("contact-success-close");
    const initialSubmitLabel = submitLabel?.textContent || "Send Message";

    function showContactStatus(message, isError = false) {
      if (!status) return;
      status.textContent = message;
      status.classList.toggle("is-error", isError);
      status.classList.toggle("is-pending", !isError && Boolean(message));
    }

    if (successDialog) {
      successClose?.addEventListener("click", () => successDialog.close());
      successDialog.addEventListener("click", event => {
        if (event.target === successDialog) successDialog.close();
      });
      successDialog.addEventListener("close", () => {
        if (submitButton) submitButton.focus({ preventScroll: true });
      });
    }

    if (mailtoButton) {
      mailtoButton.addEventListener("click", () => {
        if (!contactForm.reportValidity()) return;
        const name = String(contactForm.elements.namedItem("name")?.value ?? "").trim();
        const senderEmail = String(contactForm.elements.namedItem("email")?.value ?? "").trim();
        const message = String(contactForm.elements.namedItem("message")?.value ?? "").trim();
        if (!name || !senderEmail || !message) return;

        const subject = "Portfolio inquiry from " + name;
        const body = "From: " + name + "\nReply-to: " + senderEmail + "\n\n" +
          message + "\n\nSent from the Maarij Iqbal portfolio.";
        showContactStatus("Your email app should open a draft. Press Send there to deliver it.");
        window.location.href = "mailto:maarijiqbal40@gmail.com?subject=" +
          encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      });
    }

    contactForm.addEventListener("submit", async event => {
      // Older browsers can still use the form's native POST.
      if (!window.fetch || !window.FormData) return;
      event.preventDefault();
      if (!contactForm.reportValidity() || submitButton?.disabled) return;

      const data = new FormData(contactForm);
      // Formspree's honeypot: don't bother the service with bot traffic.
      if (String(data.get("_gotcha") || "").trim()) return;

      if (submitButton) submitButton.disabled = true;
      if (submitLabel) submitLabel.textContent = "Sending...";
      contactForm.setAttribute("aria-busy", "true");
      showContactStatus("Sending your message...");

      const controller = typeof AbortController === "function" ? new AbortController() : null;
      const timeout = controller ? window.setTimeout(() => controller.abort(), 20000) : null;
      try {
        const response = await fetch(contactForm.action, {
          method: "POST",
          headers: { Accept: "application/json" },
          body: data,
          ...(controller ? { signal: controller.signal } : {})
        });
        let result = null;
        try { result = await response.json(); } catch { /* Treat unexpected response as unconfirmed. */ }

        // Require Formspree's positive API acknowledgement, not just HTTP 200.
        const accepted = response.ok && result?.ok === true &&
          !result.error && !(Array.isArray(result.errors) && result.errors.length);
        if (accepted) {
          contactForm.reset();
          showContactStatus("");
          if (successDialog && typeof successDialog.showModal === "function") {
            successDialog.showModal();
            successClose?.focus();
          } else {
            showContactStatus("Message sent successfully! Your form submission was accepted.");
          }
        } else if (response.status === 429) {
          showContactStatus("Too many messages were sent recently. Please try again later.", true);
        } else {
          const errors = Array.isArray(result?.errors)
            ? result.errors.map(item => item?.message).filter(Boolean) : [];
          const serviceError = errors[0] || (typeof result?.error === "string" ? result.error : "");
          showContactStatus(serviceError ||
            "Your message could not be sent. Please try again or use the email-app option.", true);
        }
      } catch {
        showContactStatus("Connection issue. Your message wasn't confirmed as sent. Please retry or use the email-app option.", true);
      } finally {
        if (timeout !== null) window.clearTimeout(timeout);
        contactForm.removeAttribute("aria-busy");
        if (submitButton) submitButton.disabled = false;
        if (submitLabel) submitLabel.textContent = initialSubmitLabel;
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
