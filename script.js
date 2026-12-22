(function () {
  "use strict";

  const data = typeof PORTFOLIO_DATA !== "undefined" ? PORTFOLIO_DATA : null;
  if (!data) return;

  const THEME_KEY = "avinash-portfolio-theme";
  let activeFilter = "All";
  let filteredProjects = [...data.projects];
  let activeModalIndex = -1;
  let lastFocusedElement = null;
  let toastTimer = null;

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */

  const qs = (sel, root = document) => root.querySelector(sel);
  const qsa = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function escapeHtml(str) {
    return String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function showToast(message) {
    const toast = qs("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2600);
  }

  /* ------------------------------------------------------------------------
     Visual Mockup Builder (zero external images needed)
     ------------------------------------------------------------------------ */

  function buildProjectVisual(project) {
    const style = `--card-accent:${project.accent};--card-accent-soft:${project.accentSoft};`;
    const glow = `<div class="project-visual-glow" style="background:radial-gradient(circle at 80% 18%, ${project.accentSoft}, transparent 60%);"></div>`;

    const barTitle = escapeHtml(project.mockupTitle || project.title.toLowerCase());
    let body = "";
    switch (project.visual) {
      case "kanban":
        body = `
          <div class="mockup-bar">
            <span class="mockup-dot"></span><span class="mockup-dot"></span><span class="mockup-dot"></span>
            <span class="mockup-bar-title">${barTitle}</span>
          </div>
          <div class="mockup-kanban">
            <div class="kb-col">
              <div class="kb-head"></div>
              <div class="kb-card"></div>
              <div class="kb-card accent"></div>
            </div>
            <div class="kb-col">
              <div class="kb-head"></div>
              <div class="kb-card accent"></div>
              <div class="kb-card"></div>
              <div class="kb-card"></div>
            </div>
            <div class="kb-col">
              <div class="kb-head"></div>
              <div class="kb-card"></div>
            </div>
          </div>`;
        break;

      case "terminal": {
        const lines = (project.mockupLines || [
          { type: "cmd", text: "$ run project" },
          { type: "ok", text: "status: healthy" },
        ])
          .map((line) => {
            if (line.type === "cmd") {
              const rest = escapeHtml(line.text.replace(/^\$\s*/, ""));
              return `<div><span class="term-prompt">$</span> ${rest}</div>`;
            }
            if (line.type === "ok") return `<div class="term-pass">${escapeHtml(line.text)}</div>`;
            if (line.type === "dim") return `<div class="term-dim">${escapeHtml(line.text)}</div>`;
            return `<div>${escapeHtml(line.text)}</div>`;
          })
          .join("");
        body = `
          <div class="mockup-bar">
            <span class="mockup-dot"></span><span class="mockup-dot"></span><span class="mockup-dot"></span>
            <span class="mockup-bar-title">${barTitle}</span>
          </div>
          <div class="mockup-terminal">${lines}</div>`;
        break;
      }

      case "chart": {
        const kpis = (project.kpis || [
          { label: "p95", val: "42 ms" },
          { label: "uptime", val: "99.98%" },
          { label: "req/s", val: "1.4k" },
        ])
          .map((k) => `<div class="chart-kpi"><small>${escapeHtml(k.label)}</small><strong>${escapeHtml(k.val)}</strong></div>`)
          .join("");
        body = `
          <div class="mockup-bar">
            <span class="mockup-dot"></span><span class="mockup-dot"></span><span class="mockup-dot"></span>
            <span class="mockup-bar-title">${barTitle}</span>
          </div>
          <div class="mockup-chart">
            <div class="chart-kpis">${kpis}</div>
            <svg class="chart-svg" viewBox="0 0 320 90" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <linearGradient id="grad-${escapeHtml(project.id)}" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="${project.accent}" stop-opacity="0.32"></stop>
                  <stop offset="100%" stop-color="${project.accent}" stop-opacity="0"></stop>
                </linearGradient>
              </defs>
              <path d="M0,70 L32,62 L68,66 L104,44 L142,49 L178,28 L216,35 L254,18 L288,24 L320,12 L320,90 L0,90 Z" fill="url(#grad-${escapeHtml(project.id)})"></path>
              <path d="M0,70 L32,62 L68,66 L104,44 L142,49 L178,28 L216,35 L254,18 L288,24 L320,12" fill="none" stroke="${project.accent}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"></path>
            </svg>
          </div>`;
        break;
      }

      case "notes":
      default:
        body = `
          <div class="mockup-bar">
            <span class="mockup-dot"></span><span class="mockup-dot"></span><span class="mockup-dot"></span>
            <span class="mockup-bar-title">${barTitle}</span>
          </div>
          <div class="mockup-notes">
            <div class="notes-sidebar">
              <div class="note-item active"></div>
              <div class="note-item"></div>
              <div class="note-item"></div>
              <div class="note-item"></div>
            </div>
            <div class="notes-editor">
              <div class="note-heading">${escapeHtml(project.mockupHeading || "# Overview")}</div>
              <div class="note-line"></div>
              <div class="note-line short"></div>
              <div class="note-line"></div>
              <div class="note-line short"></div>
            </div>
          </div>`;
        break;
    }

    return `${glow}<div class="visual-mockup" style="${style}"><div class="mockup-window">${body}</div></div>`;
  }

  /* ------------------------------------------------------------------------
     Render Content from data.js
     ------------------------------------------------------------------------ */

  function renderProfile() {
    const { profile } = data;
    document.title = `${profile.fullName} — Developer Portfolio`;
    qs("#brand-text").textContent = profile.brand;
    qs("#hero-availability").textContent = profile.availability;
    qs("#hero-location").textContent = profile.location;
    qs("#hero-headline").textContent = profile.headline;
    qs("#hero-bio").textContent = profile.bioLead;
    qs("#footer-name").textContent = profile.fullName;
    qs("#footer-year").textContent = String(new Date().getFullYear());

    const emailLink = qs("#contact-email-link");
    emailLink.textContent = profile.email;
    emailLink.href = `mailto:${profile.email}`;

    const phoneLink = qs("#contact-phone-link");
    const phoneCard = qs("#contact-phone-card");
    if (profile.phone && phoneLink) {
      phoneLink.textContent = profile.phone;
      phoneLink.href = `tel:${profile.phone.replace(/[^\d+]/g, "")}`;
    } else if (phoneCard) {
      phoneCard.hidden = true;
    }

    const resumeBtn = qs("#hero-resume-btn");
    if (resumeBtn && profile.resumeUrl) {
      resumeBtn.href = profile.resumeUrl;
    }

    qs("#hero-stats").innerHTML = profile.stats
      .map(
        (item) => `
          <div class="stat-item">
            <dt>${escapeHtml(item.label)}</dt>
            <dd>${escapeHtml(item.value)}</dd>
          </div>`
      )
      .join("");

    qs("#social-links").innerHTML = profile.socials
      .map(
        (social) => `
          <a class="social-pill" href="${escapeHtml(social.url)}" target="_blank" rel="noopener noreferrer">
            <span>${escapeHtml(social.label)}</span>
            <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M7 17L17 7M7 7h10v10"></path>
            </svg>
          </a>`
      )
      .join("");
  }

  function renderAboutAndSkills() {
    qs("#about-heading").textContent = data.about.heading;
    qs("#about-paragraphs").innerHTML = data.about.paragraphs
      .map((p) => `<p>${escapeHtml(p)}</p>`)
      .join("");

    qs("#principles-grid").innerHTML = data.about.principles
      .map(
        (item) => `
          <article class="principle-card">
            <h3>${escapeHtml(item.title)}</h3>
            <p>${escapeHtml(item.description)}</p>
          </article>`
      )
      .join("");

    qs("#skills-groups").innerHTML = data.skills
      .map(
        (group) => `
          <div class="skill-group">
            <h4 class="skill-group-title">${escapeHtml(group.group)}</h4>
            <div class="tag-list">
              ${group.items.map((skill) => `<span class="tag">${escapeHtml(skill)}</span>`).join("")}
            </div>
          </div>`
      )
      .join("");
  }

  function renderExperience() {
    qs("#experience-timeline").innerHTML = data.experience
      .map(
        (entry) => `
          <article class="timeline-item reveal">
            <div class="timeline-period mono">${escapeHtml(entry.period)}</div>
            <div>
              <h3 class="timeline-role">${escapeHtml(entry.role)}</h3>
              <p class="timeline-org">${escapeHtml(entry.organization)}</p>
              <p class="timeline-summary">${escapeHtml(entry.summary)}</p>
              <div class="tag-list">
                ${entry.highlights.map((h) => `<span class="tag">${escapeHtml(h)}</span>`).join("")}
              </div>
            </div>
          </article>`
      )
      .join("");
  }

  const certItems = Array.isArray(data.buzzAwards)
    ? data.buzzAwards.filter((item) => Boolean(item.certificateUrl))
    : [];
  let activeCertIndex = -1;
  let lastCertFocusedElement = null;

  function renderEducationAndAwards() {
    const eduGrid = qs("#education-grid");
    if (eduGrid && Array.isArray(data.education)) {
      eduGrid.innerHTML = data.education
        .map(
          (edu) => `
            <article class="edu-card reveal">
              <span class="edu-period mono">${escapeHtml(edu.period)}</span>
              <h4 class="edu-degree">${escapeHtml(edu.degree)}</h4>
              <p class="edu-school">${escapeHtml(edu.institution)}</p>
              <span class="edu-score mono">${escapeHtml(edu.score)}</span>
            </article>`
        )
        .join("");
    }

    const awardsGrid = qs("#awards-grid");
    if (awardsGrid && Array.isArray(data.awards)) {
      awardsGrid.innerHTML = data.awards
        .map(
          (award) => `
            <article class="award-card reveal">
              <span class="award-badge mono">${escapeHtml(award.badge)}</span>
              <h3 class="award-title">${escapeHtml(award.title)}</h3>
              <p class="award-detail">${escapeHtml(award.detail)}</p>
            </article>`
        )
        .join("");
    }

    const buzzGrid = qs("#buzz-grid");
    const buzzCount = qs("#buzz-count");
    if (buzzCount && Array.isArray(data.buzzAwards)) {
      buzzCount.textContent = `${data.buzzAwards.length} Recognitions`;
    }
    if (buzzGrid && Array.isArray(data.buzzAwards)) {
      buzzGrid.innerHTML = data.buzzAwards
        .map((item) => {
          const certIndex = item.certificateUrl ? certItems.indexOf(item) : -1;
          const certBtn =
            certIndex >= 0
              ? `<button type="button" class="buzz-cert-link mono" data-cert-index="${certIndex}">View Certificate &rarr;</button>`
              : "";
          return `
            <article class="buzz-card reveal">
              <div class="buzz-card-top">
                <span class="award-badge mono">${escapeHtml(item.tag)}</span>
                <span class="buzz-date mono">${escapeHtml(item.date)}</span>
              </div>
              <h4 class="award-title">${escapeHtml(item.title)}</h4>
              <p class="buzz-citation">&ldquo;${escapeHtml(item.citation)}&rdquo;</p>
              <div class="buzz-footer">
                <span class="buzz-from mono">Awarded by ${escapeHtml(item.from)}</span>
                ${certBtn}
              </div>
            </article>`;
        })
        .join("");
    }
  }

  function renderFilters() {
    const categories = ["All", ...new Set(data.projects.map((p) => p.category))];
    const container = qs("#project-filters");

    container.innerHTML = categories
      .map((cat) => {
        const count =
          cat === "All"
            ? data.projects.length
            : data.projects.filter((p) => p.category === cat).length;
        const isActive = cat === activeFilter;
        return `
          <button
            type="button"
            class="filter-btn ${isActive ? "active" : ""}"
            role="tab"
            aria-selected="${isActive}"
            data-filter="${escapeHtml(cat)}"
          >
            <span>${escapeHtml(cat)}</span>
            <span class="filter-count">${count}</span>
          </button>`;
      })
      .join("");

    qsa(".filter-btn", container).forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFilter = btn.dataset.filter;
        renderFilters();
        renderProjects();
      });
    });
  }

  function renderProjects() {
    filteredProjects =
      activeFilter === "All"
        ? [...data.projects]
        : data.projects.filter((p) => p.category === activeFilter);

    const grid = qs("#projects-grid");
    grid.innerHTML = filteredProjects
      .map(
        (project, idx) => `
          <article
            class="project-card"
            tabindex="0"
            role="button"
            aria-label="Open details for ${escapeHtml(project.title)}"
            data-project-index="${idx}"
          >
            <div class="project-visual">
              ${buildProjectVisual(project)}
            </div>
            <div class="project-content">
              <div class="project-topline mono">
                <span>${escapeHtml(project.number)} / ${escapeHtml(project.category)}</span>
                <span>${escapeHtml(project.year)}</span>
              </div>
              <h3 class="project-title">
                <span>${escapeHtml(project.title)}</span>
                <svg class="project-arrow" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M7 17L17 7M7 7h10v10"></path>
                </svg>
              </h3>
              <p class="project-summary">${escapeHtml(project.summary)}</p>
              <div class="project-footer">
                <div class="tag-list">
                  ${project.tags.slice(0, 3).map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
                </div>
              </div>
            </div>
          </article>`
      )
      .join("");

    qsa(".project-card", grid).forEach((card) => {
      const open = () => openProjectModal(Number(card.dataset.projectIndex), card);
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     Project Modal
     ------------------------------------------------------------------------ */

  const modalBackdrop = qs("#project-modal");

  function populateModal(index) {
    const project = filteredProjects[index];
    if (!project) return;
    activeModalIndex = index;

    qs("#modal-number").textContent = project.number;
    qs("#modal-category").textContent = project.category;
    qs("#modal-year").textContent = project.year;
    qs("#modal-visual").innerHTML = buildProjectVisual(project);
    qs("#modal-title").textContent = project.title;
    qs("#modal-description").textContent = project.description;

    qs("#modal-highlights").innerHTML = project.highlights
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join("");

    qs("#modal-tags").innerHTML = project.tags
      .map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`)
      .join("");

    const links = [];
    if (project.liveUrl) {
      links.push(`
        <a class="btn btn-primary btn-sm" href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer">
          <span>Live Demo</span>
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M7 17L17 7M7 7h10v10"></path>
          </svg>
        </a>`);
    }
    if (project.repoUrl) {
      links.push(`
        <a class="btn btn-secondary btn-sm" href="${escapeHtml(project.repoUrl)}" target="_blank" rel="noopener noreferrer">
          <span>Source Code</span>
        </a>`);
    }
    qs("#modal-links").innerHTML = links.join("");

    const multiple = filteredProjects.length > 1;
    qs("#modal-prev").disabled = !multiple;
    qs("#modal-next").disabled = !multiple;
  }

  function openProjectModal(index, triggerEl) {
    lastFocusedElement = triggerEl || document.activeElement;
    populateModal(index);
    modalBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
    qs("#modal-close").focus();
  }

  function closeProjectModal() {
    if (modalBackdrop.hidden) return;
    modalBackdrop.hidden = true;
    document.body.style.overflow = "";
    activeModalIndex = -1;
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  }

  function stepModal(delta) {
    if (filteredProjects.length <= 1) return;
    const next = (activeModalIndex + delta + filteredProjects.length) % filteredProjects.length;
    populateModal(next);
  }

  function bindModalEvents() {
    qs("#modal-close").addEventListener("click", closeProjectModal);
    qs("#modal-prev").addEventListener("click", () => stepModal(-1));
    qs("#modal-next").addEventListener("click", () => stepModal(1));

    modalBackdrop.addEventListener("click", (e) => {
      if (e.target === modalBackdrop) closeProjectModal();
    });

    document.addEventListener("keydown", (e) => {
      if (modalBackdrop.hidden) return;
      if (e.key === "Escape") closeProjectModal();
      if (e.key === "ArrowLeft") stepModal(-1);
      if (e.key === "ArrowRight") stepModal(1);
    });
  }

  function populateCertModal(index) {
    const item = certItems[index];
    if (!item) return;
    activeCertIndex = index;

    qs("#cert-modal-tag").textContent = item.tag;
    qs("#cert-modal-date").textContent = item.date;
    qs("#cert-modal-title").textContent = item.title;
    qs("#cert-modal-citation").textContent = `“${item.citation}” — ${item.from}`;

    const img = qs("#cert-modal-img");
    img.src = item.certificateUrl;
    img.alt = item.certificateAlt || item.title;

    qs("#cert-modal-link").href = item.certificateUrl;

    const multiple = certItems.length > 1;
    qs("#cert-modal-prev").disabled = !multiple;
    qs("#cert-modal-next").disabled = !multiple;
  }

  function openCertModal(index, triggerEl) {
    if (index < 0 || index >= certItems.length) return;
    const certModal = qs("#cert-modal");
    if (!certModal) return;
    lastCertFocusedElement = triggerEl || document.activeElement;
    populateCertModal(index);
    certModal.hidden = false;
    document.body.style.overflow = "hidden";
    qs("#cert-modal-close").focus();
  }

  function closeCertModal() {
    const certModal = qs("#cert-modal");
    if (!certModal || certModal.hidden) return;
    certModal.hidden = true;
    document.body.style.overflow = "";
    activeCertIndex = -1;
    if (lastCertFocusedElement && typeof lastCertFocusedElement.focus === "function") {
      lastCertFocusedElement.focus();
    }
  }

  function stepCertModal(delta) {
    if (certItems.length <= 1) return;
    const next = (activeCertIndex + delta + certItems.length) % certItems.length;
    populateCertModal(next);
  }

  function bindCertModalEvents() {
    const certModal = qs("#cert-modal");
    if (!certModal) return;

    const handleTrigger = (e) => {
      const trigger = e.target.closest("[data-cert-index]");
      if (!trigger) return;
      const idx = Number(trigger.dataset.certIndex);
      if (!Number.isNaN(idx)) openCertModal(idx, trigger);
    };

    const buzzGrid = qs("#buzz-grid");
    if (buzzGrid) buzzGrid.addEventListener("click", handleTrigger);

    qs("#cert-modal-close").addEventListener("click", closeCertModal);
    qs("#cert-modal-prev").addEventListener("click", () => stepCertModal(-1));
    qs("#cert-modal-next").addEventListener("click", () => stepCertModal(1));

    certModal.addEventListener("click", (e) => {
      if (e.target === certModal) closeCertModal();
    });

    document.addEventListener("keydown", (e) => {
      if (certModal.hidden) return;
      if (e.key === "Escape") closeCertModal();
      if (e.key === "ArrowLeft") stepCertModal(-1);
      if (e.key === "ArrowRight") stepCertModal(1);
    });
  }

  /* ------------------------------------------------------------------------
     Theme Toggle, Header Scroll, Mobile Menu, Scroll Spy
     ------------------------------------------------------------------------ */

  function bindThemeToggle() {
    const btn = qs("#theme-toggle");
    const metaTheme = qs('meta[name="theme-color"]');

    const syncMeta = (theme) => {
      if (metaTheme) metaTheme.setAttribute("content", theme === "light" ? "#eef2f7" : "#040712");
    };

    syncMeta(document.documentElement.getAttribute("data-theme") || "dark");

    btn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      syncMeta(next);
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch (_) {}
      showToast(`Switched to ${next} theme`);
    });
  }

  function bindMobileMenu() {
    const toggle = qs("#mobile-menu-toggle");
    const nav = qs("#mobile-nav");

    const setOpen = (open) => {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      nav.hidden = !open;
    };

    toggle.addEventListener("click", () => {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });

    qsa(".mobile-nav-link", nav).forEach((link) => {
      link.addEventListener("click", () => setOpen(false));
    });
  }

  function bindScrollEffects() {
    const header = qs("#site-header");
    const onScroll = () => {
      header.classList.toggle("scrolled", window.scrollY > 12);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Scroll spy for desktop nav
    const navLinks = qsa(".desktop-nav .nav-link");
    const sections = navLinks
      .map((l) => qs(`#${l.dataset.section}`))
      .filter(Boolean);

    if ("IntersectionObserver" in window && sections.length) {
      const spy = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.id;
              navLinks.forEach((l) => l.classList.toggle("active", l.dataset.section === id));
            }
          });
        },
        { rootMargin: "-42% 0px -50% 0px" }
      );
      sections.forEach((sec) => spy.observe(sec));
    }

    // Reveal on scroll (keep everything in/near viewport immediately visible)
    const reveals = qsa(".reveal");
    if ("IntersectionObserver" in window) {
      const revealObs = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.01, rootMargin: "120px 0px 120px 0px" }
      );
      reveals.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight + 80) {
          el.classList.add("is-visible");
        } else {
          revealObs.observe(el);
        }
      });
    } else {
      reveals.forEach((el) => el.classList.add("is-visible"));
    }
  }

  /* ------------------------------------------------------------------------
     Spaceship Starfield & Warp Telemetry
     ------------------------------------------------------------------------ */

  function initSpaceVoyage() {
    const canvas = qs("#space-canvas");
    if (!canvas || !canvas.getContext) return;
    const ctx = canvas.getContext("2d");

    const telemetryEl = qs("#flight-telemetry");
    const sectorEl = qs("#telemetry-sector");
    const speedEl = qs("#telemetry-speed");
    const progressEl = qs("#telemetry-progress");

    const sectors = [
      { id: "top", label: "SECTOR 00 · BRIDGE" },
      { id: "work", label: "SECTOR 01 · PROJECTS" },
      { id: "about", label: "SECTOR 02 · SYSTEMS" },
      { id: "experience", label: "SECTOR 03 · LOGBOOK" },
      { id: "awards", label: "SECTOR 04 · HONORS" },
      { id: "contact", label: "SECTOR 05 · COMMS" },
    ];

    const reducedMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    const depth = 1200;
    const starCount = 360;
    const stars = [];

    const starColorsDark = ["#ffffff", "#bae6fd", "#e0e7ff", "#fde68a", "#93c5fd"];
    const starColorsLight = ["#0f172a", "#0284c7", "#4f46e5", "#64748b"];

    let pointerX = 0;
    let pointerY = 0;
    let targetPointerX = 0;
    let targetPointerY = 0;
    let lastScrollY = window.scrollY;
    let warpVelocity = 0;

    function spawnStar(randomZ) {
      const spread = Math.max(width, height) * 1.15;
      return {
        x: (Math.random() - 0.5) * spread * 2,
        y: (Math.random() - 0.5) * spread * 2,
        z: randomZ ? Math.random() * depth + 1 : depth,
        pz: depth,
        size: Math.random() * 1.7 + 0.5,
        colorIndex: Math.floor(Math.random() * starColorsDark.length),
      };
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (!stars.length) {
        for (let i = 0; i < starCount; i += 1) {
          stars.push(spawnStar(true));
        }
      }
      if (reducedMotion) drawFrame(0);
    }

    function updateTelemetry() {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      document.documentElement.style.setProperty("--scroll-p", progress.toFixed(4));

      if (progressEl) {
        progressEl.textContent = `${Math.round(progress * 100)}%`;
      }

      if (sectorEl) {
        const probeY = window.scrollY + window.innerHeight * 0.35;
        let currentSector = sectors[0].label;
        for (const sec of sectors) {
          const el = qs(`#${sec.id}`);
          if (el && el.offsetTop <= probeY) {
            currentSector = sec.label;
          }
        }
        sectorEl.textContent = currentSector;
      }
    }

    function drawFrame(speed) {
      const isLight = document.documentElement.getAttribute("data-theme") === "light";
      const palette = isLight ? starColorsLight : starColorsDark;

      ctx.clearRect(0, 0, width, height);

      pointerX += (targetPointerX - pointerX) * 0.06;
      pointerY += (targetPointerY - pointerY) * 0.06;

      const cx = width * 0.5 + pointerX * 36;
      const cy = height * 0.5 + pointerY * 26;
      const focal = Math.min(width, height) * 0.72;

      for (let i = 0; i < stars.length; i += 1) {
        const s = stars[i];
        s.pz = s.z;
        s.z -= speed;

        if (s.z <= 1) {
          const fresh = spawnStar(false);
          s.x = fresh.x;
          s.y = fresh.y;
          s.z = depth;
          s.pz = depth;
        }

        const sx = (s.x / s.z) * focal + cx;
        const sy = (s.y / s.z) * focal + cy;
        const px = (s.x / s.pz) * focal + cx;
        const py = (s.y / s.pz) * focal + cy;

        if (sx < -60 || sx > width + 60 || sy < -60 || sy > height + 60) {
          if (s.z < depth * 0.65) {
            const fresh = spawnStar(false);
            s.x = fresh.x;
            s.y = fresh.y;
            s.z = depth;
            s.pz = depth;
          }
          continue;
        }

        const depthFactor = 1 - s.z / depth;
        const alpha = Math.min(1, Math.max(0.26, depthFactor * (isLight ? 0.62 : 1)));
        const radius = Math.max(0.7, s.size * (0.65 + depthFactor * 1.65));
        const color = palette[s.colorIndex % palette.length];

        ctx.globalAlpha = alpha;
        if (speed > 2.0) {
          ctx.strokeStyle = color;
          ctx.lineWidth = radius * 1.05;
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(sx, sy);
          ctx.stroke();
        } else {
          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.arc(sx, sy, radius, 0, Math.PI * 2);
          ctx.fill();
          if (!isLight && depthFactor > 0.72 && i % 5 === 0) {
            ctx.globalAlpha = alpha * 0.28;
            ctx.beginPath();
            ctx.arc(sx, sy, radius * 2.8, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
      ctx.globalAlpha = 1;
    }

    function tick() {
      warpVelocity *= 0.91;
      if (warpVelocity < 0.05) warpVelocity = 0;

      const speed = 0.85 + warpVelocity;
      drawFrame(speed);

      if (speedEl && telemetryEl) {
        const isWarping = warpVelocity > 0.7;
        telemetryEl.classList.toggle("is-warping", isWarping);
        const cSpeed = (0.4 + Math.min(9.5, warpVelocity * 0.35)).toFixed(1);
        speedEl.textContent = isWarping ? `${cSpeed}c WARP` : `${cSpeed}c CRUISE`;
      }

      requestAnimationFrame(tick);
    }

    window.addEventListener("resize", resize);
    window.addEventListener(
      "scroll",
      () => {
        const delta = Math.abs(window.scrollY - lastScrollY);
        lastScrollY = window.scrollY;
        warpVelocity = Math.min(28, warpVelocity + delta * 0.16);
        updateTelemetry();
      },
      { passive: true }
    );
    window.addEventListener(
      "pointermove",
      (e) => {
        targetPointerX = (e.clientX / Math.max(1, width) - 0.5) * 2;
        targetPointerY = (e.clientY / Math.max(1, height) - 0.5) * 2;
      },
      { passive: true }
    );

    resize();
    updateTelemetry();
    if (!reducedMotion) {
      requestAnimationFrame(tick);
    }
  }

  /* ------------------------------------------------------------------------
     Copy Email & Contact Form
     ------------------------------------------------------------------------ */

  function bindCopyEmail() {
    const copy = async (btn, value, label) => {
      if (!btn || !value) return;
      btn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(value);
          btn.textContent = "Copied!";
          showToast(`${label} copied to clipboard`);
          setTimeout(() => {
            btn.textContent = "Copy";
          }, 1800);
        } catch (_) {
          showToast(value);
        }
      });
    };

    copy(qs("#copy-email-btn"), data.profile.email, "Email");
    copy(qs("#copy-phone-btn"), data.profile.phone, "Phone");
  }

  function bindContactForm() {
    const form = qs("#contact-form");
    const successEl = qs("#form-success");

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      successEl.hidden = true;

      const name = qs("#form-name").value.trim();
      const email = qs("#form-email").value.trim();
      const message = qs("#form-message").value.trim();

      let valid = true;
      const errName = qs("#err-name");
      const errEmail = qs("#err-email");
      const errMsg = qs("#err-message");

      errName.textContent = "";
      errEmail.textContent = "";
      errMsg.textContent = "";

      if (name.length < 2) {
        errName.textContent = "Please enter your name.";
        valid = false;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errEmail.textContent = "Please enter a valid email address.";
        valid = false;
      }
      if (message.length < 10) {
        errMsg.textContent = "Please write at least 10 characters.";
        valid = false;
      }

      if (!valid) return;

      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`);
      const mailto = `mailto:${data.profile.email}?subject=${subject}&body=${body}`;

      successEl.innerHTML = `Thanks, <strong>${escapeHtml(name)}</strong>! Your message is ready to send. <a href="${mailto}">Open in your email app &rarr;</a>`;
      successEl.hidden = false;
      form.reset();
      showToast("Message validated & ready to send");
    });
  }

  function bindCatVideo() {
    const video = qs("#hero-cat-video");
    const btn = qs("#cat-toggle-btn");
    if (!video || !btn) return;

    const syncLabel = () => {
      const paused = video.paused;
      btn.textContent = paused ? "Play" : "Pause";
      btn.setAttribute("aria-label", paused ? "Play dancing cat video" : "Pause dancing cat video");
      btn.setAttribute("aria-pressed", String(paused));
    };

    // Respect reduced motion preference on initial load
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.pause();
      syncLabel();
    }

    btn.addEventListener("click", () => {
      if (video.paused) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
      syncLabel();
    });

    video.addEventListener("play", syncLabel);
    video.addEventListener("pause", syncLabel);
  }

  /* ------------------------------------------------------------------------
     Init
     ------------------------------------------------------------------------ */

  renderProfile();
  renderAboutAndSkills();
  renderExperience();
  renderEducationAndAwards();
  renderFilters();
  renderProjects();
  bindModalEvents();
  bindCertModalEvents();
  bindThemeToggle();
  bindMobileMenu();
  bindCopyEmail();
  bindContactForm();
  bindCatVideo();
  bindScrollEffects();
  initSpaceVoyage();
})();
