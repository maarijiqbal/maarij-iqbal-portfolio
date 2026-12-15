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

  // Contact form: progressively enhanced FormSubmit email delivery.
  // The ordinary HTML form action remains a fallback when JavaScript is unavailable.
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    const submitButton = document.getElementById("contact-submit");
    const submitLabel = contactForm.querySelector(".contact-submit-label");
    const status = document.getElementById("contact-form-status");
    const initialLabel = submitLabel ? submitLabel.textContent : "Send Message";

    const showContactStatus = (message, kind) => {
      if (!status) return;
      status.textContent = message;
      status.classList.toggle("is-error", kind === "error");
      status.classList.toggle("is-pending", kind === "pending");
    };

    contactForm.addEventListener("input", () => {
      if (status && (status.classList.contains("is-error") || status.classList.contains("is-pending"))) {
        showContactStatus("", "");
      }
    });

    // Static-hosting fallback: a visitor may compose their message in their own email app.
    // This does not send mail automatically and must never be reported as delivered.
    const mailtoButton = document.getElementById("contact-mailto-button");
    if (mailtoButton) {
      mailtoButton.addEventListener("click", () => {
        if (!contactForm.reportValidity()) return;
        const name = String(contactForm.elements.namedItem("name")?.value ?? "").trim();
        const senderEmail = String(contactForm.elements.namedItem("email")?.value ?? "").trim();
        const message = String(contactForm.elements.namedItem("message")?.value ?? "").trim();
        if (!name || !senderEmail || !message) return;
        const subject = "Portfolio inquiry from " + name;
        const body = "From: " + name + "\nReply-to: " + senderEmail + "\n\n" + message + "\n\nSent from the Maarij Iqbal portfolio contact page.";
        const draft = "mailto:maarijiqbal40@gmail.com?subject=" +
          encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
        showContactStatus("Your email app should open a draft. Please press Send in the email app to deliver it.", "pending");
        window.location.href = draft;
      });
    }

    // Troubleshooting: use FormSubmit's documented plain POST workflow.
    // It bypasses our AJAX handler and displays FormSubmit's own activation/error page.
    const directSubmitButton = document.getElementById("contact-direct-submit");
    if (directSubmitButton) {
      directSubmitButton.addEventListener("click", () => {
        if (!contactForm.reportValidity()) return;
        showContactStatus("Opening FormSubmit's confirmation page. If your email is not activated, follow its instructions.", "pending");
        HTMLFormElement.prototype.submit.call(contactForm);
      });
    }

    contactForm.addEventListener("submit", async event => {
      if (!window.fetch || !window.FormData) return;
      event.preventDefault();
      if (!contactForm.reportValidity() || (submitButton && submitButton.disabled)) return;

      const data = Object.fromEntries(new FormData(contactForm).entries());
      // A hidden honeypot blocks basic automated spam without burdening real visitors.
      if (data._honey) {
        contactForm.reset();
        return;
      }

      if (submitButton) submitButton.disabled = true;
      if (submitLabel) submitLabel.textContent = "Sending...";
      showContactStatus("Sending your message securely to the contact service...", "pending");

      const controller = typeof AbortController === "function" ? new AbortController() : null;
      const timeout = controller ? window.setTimeout(() => controller.abort(), 18000) : null;
      try {
        const response = await fetch("https://formsubmit.co/ajax/maarijiqbal40@gmail.com", {
          method: "POST",
          headers: { "Content-Type": "application/json", "Accept": "application/json" },
          body: JSON.stringify(data),
          ...(controller ? { signal: controller.signal } : {})
        });
        const result = await response.json();
        // FormSubmit returns success as the strings "true" or "false".
        // The "false" string is truthy, so check explicitly to avoid false success.
        const accepted = response.ok && (result.success === "true" || result.success === true);
        if (accepted) {
          contactForm.reset();
          // An accepted request is NOT proof of delivery to the recipient's inbox.
          showContactStatus("Your message was accepted by FormSubmit. Email delivery cannot be confirmed here. For urgent messages, please use LinkedIn or your email app.", "success");
        } else if (/activat|confirm.*email|verify.*email/i.test(String(result?.message ?? ""))) {
          showContactStatus("Email delivery is awaiting activation. Please contact me on LinkedIn for now.", "error");
        } else {
          showContactStatus("Sorry, your message could not be sent. Please try again or reach me on LinkedIn.", "error");
        }
      } catch {
        showContactStatus("Connection issue — your message was not confirmed as sent. Please try again or reach me on LinkedIn.", "error");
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
