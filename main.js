(function () {
  const cfg = SITE_CONFIG;

  function get(path) {
    return path.split(".").reduce((obj, key) => (obj ? obj[key] : undefined), cfg);
  }

  function applyTextBindings() {
    document.querySelectorAll("[data-bind]").forEach((el) => {
      const value = get(el.getAttribute("data-bind"));
      if (value !== undefined) el.textContent = value;
    });
  }

  function applyAttrBindings() {
    document.querySelectorAll("[data-bind-attr]").forEach((el) => {
      el.getAttribute("data-bind-attr").split(";").forEach((pair) => {
        const [attr, path] = pair.split(":").map((s) => s.trim());
        if (!attr || !path) return;
        const value = get(path);
        if (value) el.setAttribute(attr, value);
      });
    });
  }

  function applyColors() {
    const root = document.documentElement;
    root.style.setProperty("--primary", cfg.colors.primary);
    root.style.setProperty("--primary-dark", cfg.colors.primaryDark);
    root.style.setProperty("--accent", cfg.colors.accent);
    root.style.setProperty("--dark", cfg.colors.dark);
    root.style.setProperty("--light", cfg.colors.light);
  }

  function renderStats() {
    const el = document.getElementById("statsList");
    el.innerHTML = cfg.about.stats
      .map(
        (s) => `
      <div class="stat-item">
        <div class="stat-number">${s.number}</div>
        <div class="stat-label">${s.label}</div>
      </div>`
      )
      .join("");
  }

  function renderServices() {
    const el = document.getElementById("servicesList");
    el.innerHTML = cfg.services.items
      .map(
        (s) => `
      <div class="service-card">
        <div class="service-icon">${s.icon}</div>
        <h3>${s.title}</h3>
        <p>${s.text}</p>
      </div>`
      )
      .join("");
  }

  function renderGallery() {
    const el = document.getElementById("galleryList");
    el.innerHTML = cfg.gallery.images
      .map((img) => `<img src="${img.src}" alt="${img.alt}" loading="lazy">`)
      .join("");
  }

  function renderTestimonials() {
    const el = document.getElementById("testimonialsList");
    el.innerHTML = cfg.testimonials.items
      .map(
        (t) => `
      <div class="testimonial-card">
        <p class="testimonial-text">"${t.text}"</p>
        <div class="testimonial-author">${t.author}</div>
        <div class="testimonial-role">${t.role}</div>
      </div>`
      )
      .join("");
  }

  function renderPricing() {
    const el = document.getElementById("pricingList");
    el.innerHTML = cfg.pricing.plans
      .map(
        (p) => `
      <div class="pricing-card ${p.highlighted ? "highlighted" : ""}">
        <h3>${p.name}</h3>
        <div class="price">${p.price}</div>
        <div class="price-period">${p.period}</div>
        <ul>${p.features.map((f) => `<li>${f}</li>`).join("")}</ul>
        <a href="#kontakt" class="btn ${p.highlighted ? "btn-primary" : "btn-outline"}">${p.ctaText}</a>
      </div>`
      )
      .join("");
  }

  function renderFaq() {
    const el = document.getElementById("faqList");
    el.innerHTML = cfg.faq.items
      .map(
        (f, i) => `
      <div class="faq-item" data-index="${i}">
        <button class="faq-question">
          <span>${f.question}</span>
          <span class="faq-icon">+</span>
        </button>
        <div class="faq-answer"><p>${f.answer}</p></div>
      </div>`
      )
      .join("");

    el.querySelectorAll(".faq-question").forEach((btn) => {
      btn.addEventListener("click", () => {
        btn.closest(".faq-item").classList.toggle("open");
      });
    });
  }

  function renderSocial() {
    const el = document.getElementById("socialLinks");
    const links = { facebook: "Facebook", instagram: "Instagram", linkedin: "LinkedIn" };
    el.innerHTML = Object.entries(links)
      .filter(([key]) => cfg.social && cfg.social[key])
      .map(([key, label]) => `<a href="${cfg.social[key]}" target="_blank" rel="noopener">${label}</a>`)
      .join("");
  }

  function setupContactLinks() {
    cfg.contact.phoneHref = "tel:" + cfg.contact.phone.replace(/\s+/g, "");
    cfg.contact.emailHref = "mailto:" + cfg.contact.email;
  }

  function setupNav() {
    const nav = document.getElementById("mainNav");
    document.getElementById("navToggle").addEventListener("click", () => {
      nav.classList.toggle("open");
    });
    nav.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => nav.classList.remove("open"))
    );
  }

  function setupTheme() {
    const toggle = document.getElementById("themeToggle");
    const stored = localStorage.getItem("theme");
    if (stored === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
      toggle.textContent = "☀️";
    }
    toggle.addEventListener("click", () => {
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      if (isDark) {
        document.documentElement.removeAttribute("data-theme");
        localStorage.setItem("theme", "light");
        toggle.textContent = "🌙";
      } else {
        document.documentElement.setAttribute("data-theme", "dark");
        localStorage.setItem("theme", "dark");
        toggle.textContent = "☀️";
      }
    });
  }

  function setupContactForm() {
    const form = document.getElementById("contactForm");
    const success = document.getElementById("formSuccess");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      success.hidden = false;
      form.reset();
      setTimeout(() => (success.hidden = true), 5000);
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    setupContactLinks();
    applyColors();
    applyTextBindings();
    applyAttrBindings();
    renderStats();
    renderServices();
    renderGallery();
    renderTestimonials();
    renderPricing();
    renderFaq();
    renderSocial();
    setupNav();
    setupTheme();
    setupContactForm();
    document.getElementById("year").textContent = new Date().getFullYear();
  });
})();
