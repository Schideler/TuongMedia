/**
 * ============================================================================
 * PORTFOLIO RUNTIME CONTROLLER
 * Renders all sections from window.PORTFOLIO_DATA, manages bilingual switching
 * (VI/EN), Light/Dark theme persistence, project filtering, accessible modals
 * (Project Case Study & Article Reader), copy-email, live clock & contact form.
 * ============================================================================
 */

(function () {
  "use strict";

  const config = window.PORTFOLIO_DATA;
  if (!config) return;

  const state = {
    lang: getInitialLang(),
    category: "all",
    projectSlideIndex: 0,
    visibleProjectsCount: 0,
    didSwipeProject: false,
    activeModalProjectId: null,
    activeModalArticleId: null,
    lastFocusedElement: null,
    toastTimer: null,
    toastHideTimer: null,
    modalCloseTimer: null,
    hasAnimatedStats: false
  };

  const prefersReducedMotion =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const els = {
    html: document.documentElement,
    scrollProgress: document.getElementById("scroll-progress"),
    skipLink: document.getElementById("skip-link"),
    brandMark: document.getElementById("brand-mark"),
    brandName: document.getElementById("brand-name"),
    langButtons: document.querySelectorAll(".lang-btn"),
    themeToggle: document.getElementById("theme-toggle"),
    menuToggle: document.getElementById("menu-toggle"),
    mobileDrawer: document.getElementById("mobile-drawer"),
    navLinks: document.querySelectorAll("[data-nav]"),

    // Hero
    heroTimecode: document.getElementById("hero-timecode"),
    heroWordmarkTop: document.getElementById("hero-wordmark-top"),
    heroWordmarkBottom: document.getElementById("hero-wordmark-bottom"),
    heroPlayLabel: document.getElementById("hero-play-label"),
    heroStickers: document.getElementById("hero-stickers"),
    heroAvailability: document.getElementById("hero-availability"),
    heroLocation: document.getElementById("hero-location"),
    heroTitle: document.getElementById("hero-title"),
    heroSubtitle: document.getElementById("hero-subtitle"),
    heroCtaPrimary: document.getElementById("hero-cta-primary"),
    heroCtaSecondary: document.getElementById("hero-cta-secondary"),
    heroCvLink: document.getElementById("hero-cv-link"),
    mobileCvLink: document.getElementById("mobile-cv-link"),
    heroSocials: document.getElementById("hero-socials"),
    heroAvatar: document.getElementById("hero-avatar"),
    portraitFrame: document.getElementById("portrait-frame"),
    portraitRole: document.getElementById("portrait-role"),
    portraitHandle: document.getElementById("portrait-handle"),
    heroStats: document.getElementById("hero-stats"),
    marqueeTrack: document.getElementById("marquee-track"),

    // Work
    workTitle: document.getElementById("work-title"),
    projectFilters: document.getElementById("project-filters"),
    projectsCarousel: document.getElementById("projects-carousel"),
    projectsViewport: document.getElementById("projects-viewport"),
    projectsGrid: document.getElementById("projects-grid"),
    projectsPrev: document.getElementById("projects-prev"),
    projectsNext: document.getElementById("projects-next"),
    projectsPrevMobile: document.getElementById("projects-prev-mobile"),
    projectsNextMobile: document.getElementById("projects-next-mobile"),
    projectsDots: document.getElementById("projects-dots"),
    projectsCounter: document.getElementById("projects-counter"),
    projectsControls: document.getElementById("projects-controls"),

    // Services
    servicesSection: document.getElementById("services"),
    servicesTitle: document.getElementById("services-title"),
    servicesDesc: document.getElementById("services-desc"),
    servicesGrid: document.getElementById("services-grid"),

    // About
    aboutTitle: document.getElementById("about-title"),
    aboutParagraphs: document.getElementById("about-paragraphs"),
    aboutQuote: document.getElementById("about-quote"),
    capabilitiesList: document.getElementById("capabilities-list"),

    // Experience & Education
    experienceTitle: document.getElementById("experience-title"),
    experienceDesc: document.getElementById("experience-desc"),
    experienceList: document.getElementById("experience-list"),
    educationHeading: document.getElementById("education-heading"),
    educationGrid: document.getElementById("education-grid"),

    // Writing
    writingSection: document.getElementById("writing"),
    writingTitle: document.getElementById("writing-title"),
    writingDesc: document.getElementById("writing-desc"),
    writingList: document.getElementById("writing-list"),

    // Testimonials
    testimonialsSection: document.getElementById("testimonials"),
    testimonialsTitle: document.getElementById("testimonials-title"),
    testimonialsDesc: document.getElementById("testimonials-desc"),
    testimonialsGrid: document.getElementById("testimonials-grid"),

    // Contact
    contactTitle: document.getElementById("contact-title"),
    contactLead: document.getElementById("contact-lead"),
    emailLabel: document.getElementById("email-label"),
    contactEmail: document.getElementById("contact-email"),
    copyEmailBtn: document.getElementById("copy-email-btn"),
    socialsLabel: document.getElementById("socials-label"),
    contactSocials: document.getElementById("contact-socials"),
    contactForm: document.getElementById("contact-form"),
    labelName: document.getElementById("label-name"),
    inputName: document.getElementById("input-name"),
    labelEmail: document.getElementById("label-email"),
    inputEmail: document.getElementById("input-email"),
    labelSubject: document.getElementById("label-subject"),
    inputSubject: document.getElementById("input-subject"),
    labelMessage: document.getElementById("label-message"),
    inputMessage: document.getElementById("input-message"),
    formNote: document.getElementById("form-note"),
    submitBtn: document.getElementById("submit-btn"),

    // Footer
    footerCopy: document.getElementById("footer-copy"),
    footerClock: document.getElementById("footer-clock"),
    footerCvLink: document.getElementById("footer-cv-link"),
    footerTop: document.getElementById("footer-top"),

    // Project Modal
    modal: document.getElementById("project-modal"),
    modalClose: document.getElementById("modal-close"),
    modalYear: document.getElementById("modal-year"),
    modalCategory: document.getElementById("modal-category"),
    modalCover: document.getElementById("modal-cover"),
    modalImage: document.getElementById("modal-image"),
    modalVideo: document.getElementById("modal-video"),
    modalVideoBadge: document.getElementById("modal-video-badge"),
    modalVideoLabel: document.getElementById("modal-video-label"),
    modalEmbed: document.getElementById("modal-embed"),
    modalTitle: document.getElementById("modal-title"),
    modalSummary: document.getElementById("modal-summary"),
    modalRoleLabel: document.getElementById("modal-role-label"),
    modalRole: document.getElementById("modal-role"),
    modalClientLabel: document.getElementById("modal-client-label"),
    modalClient: document.getElementById("modal-client"),
    modalTimelineLabel: document.getElementById("modal-timeline-label"),
    modalTimeline: document.getElementById("modal-timeline"),
    modalChallengeLabel: document.getElementById("modal-challenge-label"),
    modalChallenge: document.getElementById("modal-challenge"),
    modalSolutionLabel: document.getElementById("modal-solution-label"),
    modalSolution: document.getElementById("modal-solution"),
    modalHighlights: document.getElementById("modal-highlights"),
    modalTags: document.getElementById("modal-tags"),
    modalActions: document.getElementById("modal-actions"),

    // Article Modal
    articleModal: document.getElementById("article-modal"),
    articleModalClose: document.getElementById("article-modal-close"),
    articleModalTag: document.getElementById("article-modal-tag"),
    articleModalDate: document.getElementById("article-modal-date"),
    articleModalReadtime: document.getElementById("article-modal-readtime"),
    articleModalTitle: document.getElementById("article-modal-title"),
    articleModalExcerpt: document.getElementById("article-modal-excerpt"),
    articleModalBody: document.getElementById("article-modal-body"),

    // Opening Motion-Graphics Intro
    siteIntro: document.getElementById("site-intro"),
    introFlashWord: document.getElementById("intro-flash-word"),
    introCounter: document.getElementById("intro-counter"),
    introProgressFill: document.getElementById("intro-progress-fill"),
    introSkip: document.getElementById("intro-skip"),
    replayIntroBtn: document.getElementById("replay-intro-btn"),

    // Ambient Background Music Dock
    bgmDock: document.getElementById("bgm-dock"),
    bgmToggle: document.getElementById("bgm-toggle"),
    bgmLabel: document.getElementById("bgm-label"),
    bgmSlider: document.getElementById("bgm-slider"),
    bgmYtHost: document.getElementById("bgm-yt-host"),

    toast: document.getElementById("toast")
  };

  function getInitialLang() {
    try {
      const saved = localStorage.getItem("portfolio_lang");
      if (saved === "vi" || saved === "en") return saved;
    } catch (e) {}
    return "vi";
  }

  function createEl(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function isSafeUrl(url) {
    if (!url || typeof url !== "string") return false;
    const trimmed = url.trim();
    if (!trimmed || trimmed === "#") return false;
    return (
      trimmed.startsWith("https://") ||
      trimmed.startsWith("http://") ||
      trimmed.startsWith("assets/") ||
      trimmed.startsWith("./") ||
      trimmed === "cv.html"
    );
  }

  function isExternalHttpUrl(url) {
    return typeof url === "string" && (url.startsWith("https://") || url.startsWith("http://"));
  }

  function isGoogleDriveUrl(url) {
    return typeof url === "string" && /^https?:\/\/drive\.google\.com\//i.test(url.trim());
  }

  function getGoogleDriveEmbedUrl(url) {
    if (!isGoogleDriveUrl(url)) return null;
    const trimmed = url.trim();
    const fileMatch = trimmed.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/i);
    if (fileMatch) {
      return "https://drive.google.com/file/d/" + fileMatch[1] + "/preview";
    }
    const idMatch = trimmed.match(/[?&]id=([a-zA-Z0-9_-]+)/i);
    if (idMatch && !/\/folders\//i.test(trimmed)) {
      return "https://drive.google.com/file/d/" + idMatch[1] + "/preview";
    }
    return null;
  }

  function showToast(message) {
    if (!els.toast) return;
    clearTimeout(state.toastTimer);
    clearTimeout(state.toastHideTimer);
    els.toast.textContent = message;
    els.toast.hidden = false;
    void els.toast.offsetWidth;
    els.toast.classList.add("is-visible");
    state.toastTimer = setTimeout(function () {
      els.toast.classList.remove("is-visible");
      state.toastHideTimer = setTimeout(function () {
        els.toast.hidden = true;
      }, prefersReducedMotion ? 0 : 240);
    }, 3000);
  }

  function getCategoryLabel(key) {
    const found = config.categories.find(function (item) {
      return item.key === key;
    });
    return found ? found[state.lang] : key;
  }

  function applySectionVisibilityAndNumbering() {
    const secFlags = config.sections || {};
    const toggles = [
      { id: "services", el: els.servicesSection, enabled: secFlags.services !== false },
      { id: "writing", el: els.writingSection, enabled: secFlags.writing !== false },
      { id: "testimonials", el: els.testimonialsSection, enabled: secFlags.testimonials !== false }
    ];

    toggles.forEach(function (item) {
      if (item.el) {
        item.el.hidden = !item.enabled;
      }
      document.querySelectorAll('[data-nav="' + item.id + '"]').forEach(function (link) {
        link.hidden = !item.enabled;
      });
    });

    const contentSections = Array.prototype.slice
      .call(document.querySelectorAll("main > section:not(#hero)"))
      .filter(function (sec) {
        return !sec.hidden;
      });

    contentSections.forEach(function (sec, idx) {
      sec.classList.toggle("section-tinted", idx % 2 === 1);
      const indexBadge = sec.querySelector(".section-index");
      if (indexBadge) {
        const num = idx + 1;
        indexBadge.textContent = (num < 10 ? "0" + num : String(num)) + " /";
      }
    });
  }

  function renderAll() {
    const lang = state.lang;
    const p = config.profile;
    const pLoc = p[lang];
    const ui = config.ui[lang];

    els.html.setAttribute("lang", lang);
    document.title = pLoc.pageTitle;
    els.skipLink.textContent = ui.skipLink;

    // Header (preserve compact "tm." mark & SVG monogram)
    if (els.brandMark && !els.brandMark.querySelector("svg")) {
      els.brandMark.textContent = p.brandMark;
    }
    if (els.brandName) {
      els.brandName.textContent = "TM";
    }
    const headerCtaLabel = document.getElementById("header-cta-label");
    if (headerCtaLabel) {
      headerCtaLabel.textContent = lang === "en" ? "Let's Talk" : "Hợp tác";
    }
    els.navLinks.forEach(function (link) {
      const key = link.getAttribute("data-nav");
      if (ui.nav[key]) link.textContent = ui.nav[key];
    });
    els.langButtons.forEach(function (btn) {
      const isCurrent = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("is-active", isCurrent);
      btn.setAttribute("aria-pressed", String(isCurrent));
    });
    els.themeToggle.setAttribute("aria-label", ui.themeToggleLabel);
    els.menuToggle.setAttribute("aria-label", ui.menuToggleLabel);
    els.modalClose.setAttribute("aria-label", ui.modalCloseLabel);
    if (els.articleModalClose) {
      els.articleModalClose.setAttribute("aria-label", ui.modalCloseLabel);
    }

    // Neo-Swiss Paper Bento Hero (split letters for kinetic drop — Hero only, no dot)
    const topWord = lang === "en" ? "TUONG" : "TƯỜNG";
    const bottomWord = "MEDIA";
    renderHeroDropWordmark(topWord, bottomWord);
    if (els.heroWordmarkBottom) {
      els.heroWordmarkBottom.textContent = lang === "en" ? "// LATEST RECAP · 2–3/11/2026" : "// RECAP MỚI NHẤT · 2–3/11/2026";
    }
    const heroReelLabel = document.getElementById("hero-reel-label");
    if (heroReelLabel) {
      heroReelLabel.textContent = lang === "en" ? "REEL 2026 · HOVER TO PREVIEW" : "REEL 2026 · RÊ CHUỘT XEM NHANH";
    }
    if (els.heroPlayLabel) {
      els.heroPlayLabel.textContent = lang === "en" ? "VIEW WORKS" : "XEM DỰ ÁN";
    }
    const heroTalkLabel = document.getElementById("hero-talk-label");
    if (heroTalkLabel) {
      heroTalkLabel.textContent = lang === "en" ? "Let's Talk" : "Trao đổi ngay";
    }
    if (els.heroAvailability) {
      els.heroAvailability.textContent = pLoc.role.toUpperCase();
    }
    if (els.heroLocation) {
      els.heroLocation.textContent = pLoc.location + " · " + pLoc.availability;
    }
    if (els.heroSubtitle) {
      els.heroSubtitle.textContent = pLoc.subtitle;
    }
    if (els.heroCvLink) {
      els.heroCvLink.textContent = lang === "en" ? "VIEW CV A4 ↓" : "XEM CV A4 ↓";
    }

    const heroPortraitImg = document.getElementById("hero-portrait-img");
    if (heroPortraitImg) {
      heroPortraitImg.src = p.avatar;
      heroPortraitImg.alt = pLoc.avatarAlt;
    }

    const metricTopLabel = document.getElementById("metric-top-label");
    const metricTopSub = document.getElementById("metric-top-sub");
    if (metricTopLabel) metricTopLabel.textContent = lang === "en" ? "// SHIPPED PROJECTS" : "// DỰ ÁN THỰC HIỆN";
    if (metricTopSub) metricTopSub.textContent = lang === "en" ? "Event · Branding · Reels · 99% on-time" : "Event · Branding · Reels · 99% đúng tiến độ";

    const aboutKicker = document.getElementById("about-kicker");
    const aboutLead = document.getElementById("about-greeting-lead");
    const aboutName = document.getElementById("about-greeting-name");
    const aboutTail = document.getElementById("about-manifesto-tail");
    const aboutCvLabel = document.getElementById("about-cv-label");
    const servicesKicker = document.getElementById("services-kicker");
    const workKicker = document.getElementById("work-kicker");
    const expKicker = document.getElementById("exp-kicker");
    if (aboutKicker) aboutKicker.textContent = lang === "en" ? "// 01 · ABOUT ME" : "// 01 · VỀ BẢN THÂN";
    if (aboutLead) aboutLead.textContent = lang === "en" ? "Hello, I'm" : "Xin chào, tôi là";
    if (aboutName) aboutName.innerHTML = (lang === "en" ? "Nhu Tuong" : "Như Tường") + '<span class="full-stop">.</span>';
    if (aboutTail) {
      aboutTail.textContent =
        lang === "en"
          ? "Telling stories through light, minimalist branding, and crisp editing."
          : "Kể chuyện bằng ánh sáng, bố cục tối giản và nhịp dựng sắc gọn.";
    }
    if (aboutCvLabel) aboutCvLabel.textContent = "CV A4";
    const passDragHint = document.getElementById("pass-drag-hint");
    if (passDragHint) {
      passDragHint.textContent = lang === "en" ? "✥ DRAG PASS" : "✥ KÉO THẺ";
    }
    if (servicesKicker) servicesKicker.textContent = lang === "en" ? "// 03 · SERVICES" : "// 03 · CHUYÊN MÔN";
    if (workKicker) workKicker.textContent = lang === "en" ? "// 02 · SELECTED WORKS" : "// 02 · DỰ ÁN TIÊU BIỂU";
    if (expKicker) expKicker.textContent = lang === "en" ? "// 04 · EXPERIENCE" : "// 04 · KINH NGHIỆM";

    if (isSafeUrl(p.cvUrl)) {
      els.heroCvLink.href = p.cvUrl;
      if (els.mobileCvLink) els.mobileCvLink.href = p.cvUrl;
      const aboutCvBtn = document.getElementById("about-cv-btn");
      if (aboutCvBtn) aboutCvBtn.href = p.cvUrl;
      if (isExternalHttpUrl(p.cvUrl)) {
        els.heroCvLink.target = "_blank";
        els.heroCvLink.rel = "noopener noreferrer";
      } else {
        els.heroCvLink.removeAttribute("target");
        els.heroCvLink.removeAttribute("rel");
      }
    } else {
      els.heroCvLink.href = "#";
    }

    els.heroAvatar.src = p.avatar;
    els.heroAvatar.alt = pLoc.avatarAlt;
    els.portraitRole.textContent = pLoc.role;
    els.portraitHandle.textContent = p.handle;

    applySectionVisibilityAndNumbering();
    renderHeroStickers();
    renderSocials();
    renderStats(!state.hasAnimatedStats);
    state.hasAnimatedStats = true;
    renderMarquee();
    renderWorkSection();
    renderServicesSection();
    renderAboutSection();
    renderExperienceSection();
    renderWritingSection();
    renderTestimonialsSection();
    renderContactSection();
    renderFooter();
    updateBgmUi();

    if (state.activeModalProjectId) {
      openProjectModal(state.activeModalProjectId, false);
    }
    if (state.activeModalArticleId) {
      openArticleModal(state.activeModalArticleId, false);
    }
  }

  let heroDropTimer = null;

  function renderHeroDropWordmark(topText, bottomText) {
    const heroMarkerWord = document.getElementById("hero-marker-word");
    let charIndex = 0;

    function fillChars(target, text) {
      if (!target) return;
      target.textContent = "";
      Array.from(text).forEach(function (ch) {
        const span = createEl("span", "drop-char", ch);
        span.style.setProperty("--char-i", String(charIndex));
        charIndex += 1;
        target.appendChild(span);
      });
    }

    fillChars(els.heroWordmarkTop, topText);
    fillChars(heroMarkerWord, bottomText);

    if (els.heroTitle && !document.body.classList.contains("intro-active")) {
      triggerHeroLetterDrop();
    }
  }

  function triggerHeroLetterDrop() {
    if (!els.heroTitle) return;
    clearTimeout(heroDropTimer);
    els.heroTitle.classList.remove("is-dropped", "is-drop-ready");
    void els.heroTitle.offsetWidth;
    els.heroTitle.classList.add("is-dropped");
    const count = els.heroTitle.querySelectorAll(".drop-char").length;
    heroDropTimer = setTimeout(function () {
      if (!els.heroTitle) return;
      els.heroTitle.classList.remove("is-dropped");
      els.heroTitle.classList.add("is-drop-ready");
    }, count * 52 + 720);
  }

  function renderHeroStickers() {
    if (!els.heroStickers) return;
    const clips = config.timelineClips || [];
    els.heroStickers.textContent = "";
    clips.forEach(function (clip) {
      const btn = createEl("button", "timeline-clip timeline-clip--" + (clip.style || "mint"));
      btn.type = "button";
      btn.appendChild(createEl("span", "timeline-clip-code", clip.code));
      btn.appendChild(createEl("span", null, clip.label));
      btn.addEventListener("click", function () {
        if (clip.categoryKey) {
          state.category = clip.categoryKey;
          state.projectSlideIndex = 0;
          renderWorkSection();
        }
        const workSec = document.getElementById("work");
        if (workSec) smoothScrollToElement(workSec, 1100);
      });
      els.heroStickers.appendChild(btn);
    });
  }

  function getSocialIconSvg(label) {
    const k = String(label || "").toLowerCase();
    if (k.indexOf("facebook") !== -1) {
      return '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>';
    }
    if (k.indexOf("instagram") !== -1) {
      return '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>';
    }
    if (k.indexOf("behance") !== -1) {
      return '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7h5.5a2.5 2.5 0 0 1 0 5H3V7z"/><path d="M3 12h6a2.5 2.5 0 0 1 0 5H3v-5z"/><path d="M14.5 14h6.5a3.2 3.2 0 1 0-1.2 2.6"/><line x1="15.5" y1="8.5" x2="20" y2="8.5"/></svg>';
    }
    return '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>';
  }

  function renderSocials() {
    els.heroSocials.textContent = "";
    els.contactSocials.textContent = "";

    config.profile.socials.forEach(function (item) {
      const href = isSafeUrl(item.url) ? item.url : "#";
      const li = createEl("li");
      const a = document.createElement("a");
      a.href = href;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.setAttribute("aria-label", item.label);
      a.title = item.label;
      a.innerHTML = getSocialIconSvg(item.label) + "<span>" + item.label + "</span>";
      li.appendChild(a);
      els.heroSocials.appendChild(li);

      const chip = createEl("a", "social-chip", item.label + " ↗");
      chip.href = href;
      chip.target = "_blank";
      chip.rel = "noopener noreferrer";
      els.contactSocials.appendChild(chip);
    });
  }

  function renderStats(shouldAnimate) {
    const stats = config.profile[state.lang].stats;
    const statIcons = [
      '<svg class="stat-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>',
      '<svg class="stat-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg>',
      '<svg class="stat-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
      '<svg class="stat-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>'
    ];
    els.heroStats.textContent = "";
    stats.forEach(function (stat, idx) {
      const card = createEl("div", "stat-card");
      card.innerHTML = statIcons[idx % statIcons.length];
      const dd = createEl("dd", "stat-value", stat.value);
      const dt = createEl("dt", "stat-label", stat.label);
      card.appendChild(dd);
      card.appendChild(dt);
      els.heroStats.appendChild(card);

      if (shouldAnimate && !prefersReducedMotion) {
        animateStatValue(dd, stat.value);
      }
    });
  }

  function animateStatValue(node, rawValue) {
    const match = String(rawValue).match(/^(\d+)(.*)$/);
    if (!match) return;
    const target = parseInt(match[1], 10);
    const suffix = match[2] || "";
    const duration = 700;
    const start = performance.now();

    function step(now) {
      const elapsed = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      node.textContent = Math.round(target * eased) + suffix;
      if (elapsed < 1) {
        requestAnimationFrame(step);
      } else {
        node.textContent = rawValue;
      }
    }
    requestAnimationFrame(step);
  }

  function renderMarquee() {
    if (!els.marqueeTrack) return;
    const items = (config.marquee && config.marquee[state.lang]) || [];
    els.marqueeTrack.textContent = "";
    if (!items.length) return;

    // Repeat 6x so short keyword lists always cover ultrawide screens smoothly
    const repeated = [];
    for (let i = 0; i < 6; i++) {
      items.forEach(function (label) {
        repeated.push(label);
      });
    }
    repeated.forEach(function (label) {
      const item = createEl("span", "marquee-item");
      item.appendChild(createEl("span", null, label));
      item.appendChild(createEl("span", "marquee-dot"));
      els.marqueeTrack.appendChild(item);
    });
  }

  function formatSlideNum(n) {
    return n < 10 ? "0" + n : String(n);
  }

  function updateProjectCarouselPosition() {
    const count = state.visibleProjectsCount;
    const isSingle = count <= 1;

    [els.projectsPrev, els.projectsNext, els.projectsPrevMobile, els.projectsNextMobile].forEach(function (btn) {
      if (btn) btn.disabled = isSingle;
    });

    if (count === 0) {
      if (els.projectsCounter) els.projectsCounter.textContent = "00 / 00";
      if (els.projectsControls) els.projectsControls.hidden = true;
      return;
    }

    if (els.projectsControls) els.projectsControls.hidden = false;
    state.projectSlideIndex = Math.max(0, Math.min(state.projectSlideIndex, count - 1));

    if (els.projectsCounter) {
      els.projectsCounter.textContent =
        formatSlideNum(state.projectSlideIndex + 1) + " / " + formatSlideNum(count);
    }

    const activeIdx = state.projectSlideIndex;
    const prevIdx =
      count >= 3 ? (activeIdx - 1 + count) % count : count === 2 && activeIdx === 1 ? 0 : -1;
    const nextIdx =
      count >= 3 ? (activeIdx + 1) % count : count === 2 && activeIdx === 0 ? 1 : -1;

    const slides = els.projectsGrid.querySelectorAll(".project-slide");
    slides.forEach(function (slide, idx) {
      const isCurrent = idx === activeIdx;
      const isPrev = idx === prevIdx;
      const isNext = idx === nextIdx;

      slide.classList.toggle("is-active", isCurrent);
      slide.classList.toggle("is-prev", isPrev);
      slide.classList.toggle("is-next", isNext);
      slide.classList.toggle("is-hidden-slide", !isCurrent && !isPrev && !isNext);
      slide.setAttribute("aria-hidden", String(!isCurrent));

      const card = slide.querySelector(".project-card");
      if (card) card.tabIndex = isCurrent ? 0 : -1;

      if (!isCurrent && typeof slide._stopVideoPreview === "function") {
        slide._stopVideoPreview(true);
      }
    });

    if (els.projectsDots) {
      els.projectsDots.querySelectorAll(".carousel-dot").forEach(function (dot, idx) {
        const isCurrent = idx === state.projectSlideIndex;
        dot.classList.toggle("is-active", isCurrent);
        dot.setAttribute("aria-selected", String(isCurrent));
      });
    }
  }

  function goToProjectSlide(nextIndex) {
    const count = state.visibleProjectsCount;
    if (count <= 1) return;
    state.projectSlideIndex = ((nextIndex % count) + count) % count;
    updateProjectCarouselPosition();
  }

  function renderWorkSection() {
    const ui = config.ui[state.lang].work;
    els.workTitle.textContent = ui.title;

    [els.projectsPrev, els.projectsPrevMobile].forEach(function (btn) {
      if (btn) btn.setAttribute("aria-label", ui.prevProject);
    });
    [els.projectsNext, els.projectsNextMobile].forEach(function (btn) {
      if (btn) btn.setAttribute("aria-label", ui.nextProject);
    });
    if (els.projectsDots) {
      els.projectsDots.setAttribute("aria-label", ui.selectProject);
    }

    els.projectFilters.textContent = "";
    const filterItems = [{ key: "all", label: ui.filterAll }].concat(
      config.categories.map(function (c) {
        return { key: c.key, label: c[state.lang] };
      })
    );

    filterItems.forEach(function (f) {
      const btn = createEl(
        "button",
        "filter-btn" + (state.category === f.key ? " is-active" : ""),
        f.label
      );
      btn.type = "button";
      btn.setAttribute("aria-pressed", String(state.category === f.key));
      btn.addEventListener("click", function () {
        state.category = f.key;
        state.projectSlideIndex = 0;
        renderWorkSection();
      });
      els.projectFilters.appendChild(btn);
    });

    const visibleProjects = config.projects.filter(function (proj) {
      return state.category === "all" || proj.categoryKey === state.category;
    });

    state.visibleProjectsCount = visibleProjects.length;
    els.projectsGrid.textContent = "";
    if (els.projectsDots) els.projectsDots.textContent = "";

    if (visibleProjects.length === 0) {
      const emptyMsg =
        state.lang === "vi"
          ? "Chưa có dự án nào trong danh mục này."
          : "No projects found in this category yet.";
      els.projectsGrid.appendChild(createEl("p", "empty-state", emptyMsg));
      updateProjectCarouselPosition();
      return;
    }

    visibleProjects.forEach(function (proj, idx) {
      const loc = proj[state.lang];
      const slide = createEl("div", "project-slide");
      slide.setAttribute("role", "group");
      slide.setAttribute("aria-roledescription", "slide");

      const card = createEl("article", "project-card project-card--slide project-card--tone-" + (idx % 4));
      card.tabIndex = idx === state.projectSlideIndex ? 0 : -1;
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", loc.title);

      const thumb = createEl("div", "project-thumb");
      const img = document.createElement("img");
      img.src = proj.image;
      img.alt = loc.title;
      img.loading = idx === 0 ? "eager" : "lazy";
      thumb.appendChild(img);

      if (isSafeUrl(proj.videoCover)) {
        thumb.classList.add("has-video-cover");
        const video = document.createElement("video");
        video.className = "project-cover-video";
        video.src = proj.videoCover;
        video.poster = proj.image;
        video.muted = true;
        video.defaultMuted = true;
        video.volume = 0;
        video.loop = true;
        video.playsInline = true;
        video.preload = "metadata";
        video.setAttribute("muted", "");
        video.setAttribute("playsinline", "");
        video.setAttribute("aria-hidden", "true");
        video.tabIndex = -1;
        thumb.appendChild(video);

        const idleLabel =
          (ui.hoverVideoIdle || "Hover to preview") +
          (proj.videoDuration ? " · " + proj.videoDuration : "");
        const playingLabel = ui.hoverVideoPlaying || "Previewing · Muted";

        const badge = createEl("span", "project-video-badge");
        badge.setAttribute("aria-hidden", "true");
        badge.appendChild(createEl("span", "project-video-dot"));
        const badgeText = createEl("span", "project-video-label", idleLabel);
        badge.appendChild(badgeText);
        thumb.appendChild(badge);

        const progressWrap = createEl("span", "project-video-progress");
        progressWrap.setAttribute("aria-hidden", "true");
        const progressBar = createEl("span", "project-video-progress-bar");
        progressWrap.appendChild(progressBar);
        thumb.appendChild(progressWrap);

        let isHovering = false;
        let resetTimer = null;

        function startPreview() {
          if (!slide.classList.contains("is-active")) return;
          isHovering = true;
          clearTimeout(resetTimer);
          video.muted = true;
          video.volume = 0;
          const playPromise = video.play();
          if (playPromise && typeof playPromise.catch === "function") {
            playPromise.catch(function () {});
          }
          if (!video.paused && video.readyState >= 2) {
            thumb.classList.add("is-video-playing");
            badgeText.textContent = playingLabel;
          }
        }

        function stopPreview(immediate) {
          isHovering = false;
          clearTimeout(resetTimer);
          thumb.classList.remove("is-video-playing");
          badgeText.textContent = idleLabel;
          video.pause();
          const resetFrame = function () {
            if (isHovering) return;
            try {
              video.currentTime = 0;
            } catch (e) {}
            progressBar.style.width = "0%";
          };
          if (immediate) {
            resetFrame();
          } else {
            resetTimer = setTimeout(resetFrame, 300);
          }
        }

        video.addEventListener("playing", function () {
          if (!isHovering || !slide.classList.contains("is-active")) {
            video.pause();
            return;
          }
          thumb.classList.add("is-video-playing");
          badgeText.textContent = playingLabel;
        });

        video.addEventListener("timeupdate", function () {
          if (video.duration > 0) {
            progressBar.style.width = ((video.currentTime / video.duration) * 100).toFixed(1) + "%";
          }
        });

        card.addEventListener("mouseenter", startPreview);
        card.addEventListener("mouseleave", function () {
          stopPreview(false);
        });
        card.addEventListener("focusin", startPreview);
        card.addEventListener("focusout", function () {
          stopPreview(false);
        });

        slide._stopVideoPreview = stopPreview;
      }

      const body = createEl("div", "project-body");
      const top = createEl("div");

      const meta = createEl("div", "project-meta");
      const projIndexLabel =
        (state.lang === "vi" ? "DỰ ÁN " : "PROJECT ") + formatSlideNum(idx + 1) + " · " + proj.year;
      meta.appendChild(createEl("span", "mono-meta", projIndexLabel));
      meta.appendChild(createEl("span", "project-badge", getCategoryLabel(proj.categoryKey)));

      const title = createEl("h3", "project-title", loc.title);
      const roleSub = createEl("p", "project-role-sub", loc.role + " — " + loc.client);
      const summary = createEl("p", "project-summary", loc.summary);

      top.appendChild(meta);
      top.appendChild(title);
      top.appendChild(roleSub);
      top.appendChild(summary);

      if (loc.highlights && loc.highlights.length) {
        const hlList = createEl("ul", "project-highlights");
        loc.highlights.slice(0, 2).forEach(function (point) {
          hlList.appendChild(createEl("li", null, point));
        });
        top.appendChild(hlList);
      }

      const footer = createEl("div", "project-footer");
      const tagList = createEl("div", "tag-list");
      proj.tags.slice(0, 4).forEach(function (tag) {
        tagList.appendChild(createEl("span", "tag", tag));
      });
      const cta = createEl("span", "project-cta", ui.viewDetail);

      footer.appendChild(tagList);
      footer.appendChild(cta);

      body.appendChild(top);
      body.appendChild(footer);

      card.appendChild(thumb);
      card.appendChild(body);

      card.addEventListener("click", function () {
        if (state.didSwipeProject) return;
        if (idx !== state.projectSlideIndex) {
          goToProjectSlide(idx);
          return;
        }
        if (typeof slide._stopVideoPreview === "function") {
          slide._stopVideoPreview(true);
        }
        openProjectModal(proj.id, true);
      });
      card.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openProjectModal(proj.id, true);
        }
      });

      slide.appendChild(card);
      els.projectsGrid.appendChild(slide);

      if (els.projectsDots) {
        const dot = createEl("button", "carousel-dot");
        dot.type = "button";
        dot.setAttribute("role", "tab");
        dot.setAttribute("aria-label", formatSlideNum(idx + 1) + ": " + loc.title);
        dot.addEventListener("click", function () {
          goToProjectSlide(idx);
        });
        els.projectsDots.appendChild(dot);
      }
    });

    updateProjectCarouselPosition();
  }

  function renderServicesSection() {
    if (!els.servicesSection || els.servicesSection.hidden) return;
    const lang = state.lang;
    const ui = config.ui[lang].services;
    els.servicesTitle.textContent = ui.title;
    els.servicesDesc.textContent = ui.desc;

    const serviceIcons = [
      '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>',
      '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg>'
    ];

    els.servicesGrid.textContent = "";
    (config.services || []).forEach(function (svc, idx) {
      const loc = svc[lang];
      const card = createEl("article", "service-card is-entering");
      card.style.setProperty("--stagger", String(idx));

      const iconBox = createEl("div", "service-icon-box");
      iconBox.innerHTML = serviceIcons[idx % serviceIcons.length];

      const body = createEl("div");
      const header = createEl("div", "service-top");
      header.appendChild(createEl("span", "project-badge", loc.badge));
      header.appendChild(createEl("span", "mono-meta", svc.number));

      body.appendChild(header);
      body.appendChild(createEl("h3", "service-title", loc.title));
      body.appendChild(createEl("p", "service-summary", loc.summary));

      const ul = createEl("ul", "service-list");
      loc.deliverables.forEach(function (d) {
        ul.appendChild(createEl("li", null, d));
      });
      body.appendChild(ul);

      const cta = createEl("button", "service-cta", ui.ctaLabel);
      cta.type = "button";
      cta.addEventListener("click", function () {
        els.inputSubject.value = loc.title;
        const contactSec = document.getElementById("contact");
        if (contactSec) smoothScrollToElement(contactSec, 1100);
        setTimeout(function () {
          els.inputName.focus();
        }, 650);
      });
      body.appendChild(cta);

      card.appendChild(iconBox);
      card.appendChild(body);
      els.servicesGrid.appendChild(card);
    });
  }

  function renderAboutSection() {
    const lang = state.lang;
    const pLoc = config.profile[lang];

    els.aboutParagraphs.textContent = "";
    pLoc.aboutParagraphs.forEach(function (text) {
      els.aboutParagraphs.appendChild(createEl("p", null, text));
    });
    if (els.aboutQuote) {
      els.aboutQuote.textContent = pLoc.quote;
    }

    if (!els.capabilitiesList) return;
    els.capabilitiesList.textContent = "";
    config.capabilities.forEach(function (cap, idx) {
      const loc = cap[lang];
      const card = createEl("article", "capability-card is-entering");
      card.style.setProperty("--stagger", String(idx));

      const head = createEl("div", "capability-head");
      head.appendChild(createEl("span", "capability-num", cap.number));
      head.appendChild(createEl("h3", "capability-title", loc.title));

      const desc = createEl("p", "capability-desc", loc.desc);
      const tags = createEl("div", "tag-list");
      cap.skills.forEach(function (skill) {
        tags.appendChild(createEl("span", "tag", skill));
      });

      card.appendChild(head);
      card.appendChild(desc);
      card.appendChild(tags);
      els.capabilitiesList.appendChild(card);
    });
  }

  function renderExperienceSection() {
    const lang = state.lang;
    const ui = config.ui[lang].experience;
    els.experienceTitle.textContent = ui.title;
    els.experienceDesc.textContent = ui.desc;
    els.educationHeading.textContent = ui.educationHeading;

    els.experienceList.textContent = "";
    config.experience.forEach(function (item) {
      const loc = item[lang];
      const row = createEl("article", "timeline-item");

      const left = createEl("div", "timeline-period");
      left.appendChild(document.createTextNode(lang === "en" && item.periodEn ? item.periodEn : item.period));
      left.appendChild(createEl("span", "timeline-company-type", loc.type));

      const right = createEl("div");
      const role = createEl("h3", "timeline-role");
      role.appendChild(document.createTextNode(loc.role + " · "));
      role.appendChild(createEl("span", "timeline-org", loc.company));

      const summary = createEl("p", "timeline-summary", loc.summary);
      const ul = createEl("ul", "timeline-bullets");
      loc.bullets.forEach(function (b) {
        ul.appendChild(createEl("li", null, b));
      });

      const tags = createEl("div", "tag-list");
      item.tags.forEach(function (t) {
        tags.appendChild(createEl("span", "tag", t));
      });

      right.appendChild(role);
      right.appendChild(summary);
      right.appendChild(ul);
      right.appendChild(tags);

      row.appendChild(left);
      row.appendChild(right);
      els.experienceList.appendChild(row);
    });

    els.educationGrid.textContent = "";
    config.education.forEach(function (edu) {
      const loc = edu[lang];
      const card = createEl("article", "education-card");
      card.appendChild(createEl("span", "mono-meta", edu.period));
      card.appendChild(createEl("h4", null, loc.degree));
      card.appendChild(createEl("p", null, loc.school + " — " + loc.detail));
      els.educationGrid.appendChild(card);
    });
  }

  function renderWritingSection() {
    if (!els.writingSection || els.writingSection.hidden) return;
    const lang = state.lang;
    const ui = config.ui[lang].writing;
    els.writingTitle.textContent = ui.title;
    els.writingDesc.textContent = ui.desc;

    els.writingList.textContent = "";
    (config.articles || []).forEach(function (article, idx) {
      const loc = article[lang];
      const readTime = lang === "en" ? article.readTimeEn : article.readTimeVi;

      const row = createEl("button", "writing-row is-entering");
      row.style.setProperty("--stagger", String(idx));
      row.type = "button";
      row.addEventListener("click", function () {
        openArticleModal(article.id, true);
      });

      const meta = createEl("div", "writing-meta");
      meta.appendChild(createEl("span", "project-badge", article.tag));
      meta.appendChild(createEl("span", "mono-meta", article.date + " · " + readTime));

      const content = createEl("div");
      content.appendChild(createEl("h3", "writing-title", loc.title));
      content.appendChild(createEl("p", "writing-excerpt", loc.excerpt));

      const action = createEl("span", "writing-cta", ui.readMore);

      row.appendChild(meta);
      row.appendChild(content);
      row.appendChild(action);
      els.writingList.appendChild(row);
    });
  }

  function renderTestimonialsSection() {
    if (!els.testimonialsSection || els.testimonialsSection.hidden) return;
    const lang = state.lang;
    const ui = config.ui[lang].testimonials;
    els.testimonialsTitle.textContent = ui.title;
    els.testimonialsDesc.textContent = ui.desc;

    els.testimonialsGrid.textContent = "";
    (config.testimonials || []).forEach(function (item, idx) {
      const loc = item[lang];
      const card = createEl("figure", "testimonial-card is-entering");
      card.style.setProperty("--stagger", String(idx));
      card.style.margin = "0";
      const bodyWrap = createEl("div");
      bodyWrap.appendChild(createEl("div", "testimonial-stars", "★★★★★"));
      bodyWrap.appendChild(createEl("blockquote", "testimonial-quote", loc.quote));
      card.appendChild(bodyWrap);

      const author = createEl("figcaption", "testimonial-author");
      author.appendChild(createEl("span", "testimonial-name", loc.author));
      author.appendChild(createEl("span", "testimonial-role", loc.role));

      card.appendChild(author);
      els.testimonialsGrid.appendChild(card);
    });
  }

  function buildGmailComposeUrl(toEmail, subject, body) {
    const params = [
      "view=cm",
      "fs=1",
      "to=" + encodeURIComponent(toEmail || ""),
      "su=" + encodeURIComponent(subject || ""),
      "body=" + encodeURIComponent(body || "")
    ];
    return "https://mail.google.com/mail/?" + params.join("&");
  }

  function buildPreFilledEmailDraft(lang, fields) {
    const name = fields && fields.name ? fields.name.trim() : "";
    const senderEmail = fields && fields.email ? fields.email.trim() : "";
    const subjectInput = fields && fields.subject ? fields.subject.trim() : "";
    const messageInput = fields && fields.message ? fields.message.trim() : "";
    const isEn = lang === "en";

    const subject =
      subjectInput ||
      (isEn
        ? "[Portfolio Inquiry] Collaboration with Tuong Media"
        : "[Liên hệ Portfolio] Trao đổi hợp tác cùng Tường Media");

    let body = "";
    if (messageInput) {
      body = messageInput;
      const footerLines = [];
      if (name) footerLines.push((isEn ? "Name: " : "Họ và tên: ") + name);
      if (senderEmail) footerLines.push((isEn ? "Reply email: " : "Email liên hệ: ") + senderEmail);
      if (footerLines.length) {
        body += "\n\n---\n" + footerLines.join("\n");
      }
    } else if (isEn) {
      body =
        "Hi Tuong,\n\n" +
        "I just viewed your portfolio and would love to discuss an upcoming project or collaboration.\n\n" +
        "- Project type (Photography / Videography / UX UI / Video Editor): \n" +
        "- Expected timeline: \n" +
        "- Brief details: \n\n" +
        "Looking forward to hearing from you!\n\n" +
        "Best regards,\n" +
        (name || "[Your Name]") +
        (senderEmail ? "\nEmail: " + senderEmail : "");
    } else {
      body =
        "Chào Tường,\n\n" +
        "Mình vừa xem Portfolio của bạn và muốn trao đổi về cơ hội hợp tác / dự án sắp tới.\n\n" +
        "- Hạng mục quan tâm (Photography / Videography / UX UI / Video Editor): \n" +
        "- Thời gian dự kiến: \n" +
        "- Yêu cầu ngắn gọn: \n\n" +
        "Mong sớm nhận được phản hồi từ bạn!\n\n" +
        "Trân trọng,\n" +
        (name || "[Tên của bạn]") +
        (senderEmail ? "\nEmail: " + senderEmail : "");
    }

    return { subject: subject, body: body };
  }

  function renderContactSection() {
    const lang = state.lang;
    const ui = config.ui[lang].contact;
    const email = config.profile.email;
    const defaultDraft = buildPreFilledEmailDraft(lang, {});

    const climaxL1 = document.getElementById("climax-line-1");
    const climaxMarker = document.getElementById("climax-marker");
    if (climaxL1) climaxL1.textContent = lang === "en" ? "LET'S BUILD" : "CÙNG TẠO NÊN";
    if (climaxMarker) {
      climaxMarker.innerHTML =
        (lang === "en" ? "SOMETHING REAL" : "SẢN PHẨM ĐÁNG NHỚ") + '<span class="full-stop">.</span>';
    }
    els.contactLead.textContent = ui.lead;
    els.emailLabel.textContent = ui.emailLabel;
    els.contactEmail.textContent = email;
    els.contactEmail.href = buildGmailComposeUrl(email, defaultDraft.subject, defaultDraft.body);
    els.contactEmail.target = "_blank";
    els.contactEmail.rel = "noopener noreferrer";
    els.copyEmailBtn.textContent = ui.copyBtn;
    els.socialsLabel.textContent = ui.socialsLabel;

    els.labelName.textContent = ui.form.nameLabel;
    els.inputName.placeholder = ui.form.namePlaceholder;
    els.labelEmail.textContent = ui.form.emailLabel;
    els.inputEmail.placeholder = ui.form.emailPlaceholder;
    els.labelSubject.textContent = ui.form.subjectLabel;
    els.inputSubject.placeholder = ui.form.subjectPlaceholder;
    els.labelMessage.textContent = ui.form.messageLabel;
    els.inputMessage.placeholder = ui.form.messagePlaceholder;
    els.formNote.textContent = ui.form.note;
    els.submitBtn.textContent = ui.form.submit + " ↗";
  }

  function renderFooter() {
    const ui = config.ui[state.lang].footer;
    els.footerCopy.textContent = ui.copy;
    els.footerCvLink.textContent = ui.cvLink;
    els.footerTop.textContent = ui.backToTop;
    if (els.replayIntroBtn) {
      els.replayIntroBtn.textContent = state.lang === "en" ? "↻ Replay Intro" : "↻ Xem lại Intro";
    }
    if (els.introSkip) {
      els.introSkip.textContent = state.lang === "en" ? "Skip →" : "Bỏ qua →";
    }
    updateClock();
  }

  function updateClock() {
    const city = config.ui[state.lang].footer.city;
    const tzLabel = config.profile.timezoneLabel || "GMT+7";
    try {
      const timeStr = new Intl.DateTimeFormat("en-GB", {
        timeZone: config.profile.timezone || "Asia/Ho_Chi_Minh",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
      }).format(new Date());
      els.footerClock.textContent = city + " · " + timeStr + " " + tzLabel;
    } catch (e) {
      els.footerClock.textContent = city + " · " + tzLabel;
    }
  }

  function openProjectModal(projectId, shouldFocus) {
    const proj = config.projects.find(function (p) {
      return p.id === projectId;
    });
    if (!proj) return;

    const lang = state.lang;
    const loc = proj[lang];
    const ui = config.ui[lang].work;

    if (shouldFocus) {
      state.lastFocusedElement = document.activeElement;
    }
    state.activeModalProjectId = projectId;

    els.modalYear.textContent = proj.year;
    els.modalCategory.textContent = getCategoryLabel(proj.categoryKey);
    if (els.modalEmbed) {
      els.modalEmbed.hidden = true;
      els.modalEmbed.src = "about:blank";
    }
    els.modalImage.hidden = false;
    els.modalImage.src = proj.image;
    els.modalImage.alt = loc.title;

    if (els.modalCover && els.modalVideo) {
      els.modalCover.classList.remove("is-video-playing");
      els.modalVideo.pause();
      if (isSafeUrl(proj.videoCover)) {
        els.modalVideo.src = proj.videoCover;
        els.modalVideo.poster = proj.image;
        els.modalVideo.muted = true;
        els.modalVideo.defaultMuted = true;
        els.modalVideo.volume = 0;
        els.modalVideo.hidden = false;
        try {
          els.modalVideo.currentTime = 0;
        } catch (e) {}
        if (els.modalVideoBadge && els.modalVideoLabel) {
          const mIdle =
            (ui.hoverVideoIdle || "Hover to preview") +
            (proj.videoDuration ? " · " + proj.videoDuration : "");
          els.modalVideoBadge.dataset.idleLabel = mIdle;
          els.modalVideoBadge.dataset.playingLabel = ui.hoverVideoPlaying || "Previewing · Muted";
          els.modalVideoLabel.textContent = mIdle;
          els.modalVideoBadge.hidden = false;
        }
      } else {
        els.modalVideo.removeAttribute("src");
        els.modalVideo.load();
        els.modalVideo.hidden = true;
        if (els.modalVideoBadge) els.modalVideoBadge.hidden = true;
      }
    }
    els.modalTitle.textContent = loc.title;
    els.modalSummary.textContent = loc.summary;

    els.modalRoleLabel.textContent = ui.roleLabel;
    els.modalRole.textContent = loc.role;
    els.modalClientLabel.textContent = ui.clientLabel;
    els.modalClient.textContent = loc.client;
    els.modalTimelineLabel.textContent = ui.timelineLabel;
    els.modalTimeline.textContent = loc.timeline;

    els.modalChallengeLabel.textContent = ui.challengeLabel;
    els.modalChallenge.textContent = loc.challenge;
    if (els.modalSolutionLabel) els.modalSolutionLabel.textContent = ui.solutionLabel;
    if (els.modalSolution) els.modalSolution.textContent = loc.solution;

    if (els.modalHighlights) {
      els.modalHighlights.textContent = "";
      (loc.highlights || []).forEach(function (point) {
        els.modalHighlights.appendChild(createEl("li", null, point));
      });
    }

    els.modalTags.textContent = "";
    proj.tags.forEach(function (t) {
      els.modalTags.appendChild(createEl("span", "tag", t));
    });

    els.modalActions.textContent = "";
    const hasLive = isSafeUrl(proj.liveUrl);
    const hasRepo = isSafeUrl(proj.repoUrl);
    const isDrive = isGoogleDriveUrl(proj.liveUrl);
    const driveEmbedUrl = getGoogleDriveEmbedUrl(proj.liveUrl);

    const customLiveLabel = lang === "en" ? proj.liveLabelEn : proj.liveLabelVi;
    const primaryLabel = customLiveLabel || (isDrive ? ui.driveOpen : ui.liveDemo);
    els.modalActions.appendChild(
      createLinkOrPlaceholderBtn(proj.liveUrl, primaryLabel, "btn btn-primary")
    );

    if (driveEmbedUrl && els.modalEmbed) {
      const previewBtn = createEl("button", "btn btn-secondary", ui.driveEmbedPlay);
      previewBtn.type = "button";
      previewBtn.addEventListener("click", function () {
        const isShowingEmbed = !els.modalEmbed.hidden;
        if (isShowingEmbed) {
          els.modalEmbed.hidden = true;
          els.modalEmbed.src = "about:blank";
          els.modalImage.hidden = false;
          previewBtn.textContent = ui.driveEmbedPlay;
        } else {
          els.modalEmbed.src = driveEmbedUrl;
          els.modalEmbed.hidden = false;
          els.modalImage.hidden = true;
          previewBtn.textContent = ui.driveEmbedClose;
        }
      });
      els.modalActions.appendChild(previewBtn);
    }

    if (hasRepo || !hasLive) {
      const customRepoLabel = lang === "en" ? proj.repoLabelEn : proj.repoLabelVi;
      els.modalActions.appendChild(
        createLinkOrPlaceholderBtn(proj.repoUrl, customRepoLabel || ui.sourceCode, "btn btn-secondary")
      );
    }

    clearTimeout(state.modalCloseTimer);
    openModalAnimated(els.modal);
    if (shouldFocus) {
      els.modalClose.focus();
    }
  }

  function openModalAnimated(modalEl) {
    if (!modalEl) return;
    modalEl.hidden = false;
    void modalEl.offsetWidth;
    modalEl.classList.add("is-open");
    document.body.classList.add("modal-open");
  }

  function openArticleModal(articleId, shouldFocus) {
    const article = (config.articles || []).find(function (a) {
      return a.id === articleId;
    });
    if (!article) return;

    const lang = state.lang;
    const loc = article[lang];
    const readTime = lang === "en" ? article.readTimeEn : article.readTimeVi;

    if (shouldFocus) {
      state.lastFocusedElement = document.activeElement;
    }
    state.activeModalArticleId = articleId;

    els.articleModalTag.textContent = article.tag;
    els.articleModalDate.textContent = article.date;
    els.articleModalReadtime.textContent = readTime;
    els.articleModalTitle.textContent = loc.title;
    els.articleModalExcerpt.textContent = loc.excerpt;

    els.articleModalBody.textContent = "";
    (loc.paragraphs || []).forEach(function (para) {
      els.articleModalBody.appendChild(createEl("p", null, para));
    });

    clearTimeout(state.modalCloseTimer);
    openModalAnimated(els.articleModal);
    if (shouldFocus) {
      els.articleModalClose.focus();
    }
  }

  function createLinkOrPlaceholderBtn(url, label, className) {
    const a = createEl("a", className, label);
    if (isSafeUrl(url)) {
      a.href = url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    } else {
      a.href = "#";
      a.addEventListener("click", function (e) {
        e.preventDefault();
        showToast(config.ui[state.lang].work.linkPlaceholderToast);
      });
    }
    return a;
  }

  function closeAllModals() {
    const openModals = [];
    if (!els.modal.hidden) {
      els.modal.classList.remove("is-open");
      state.activeModalProjectId = null;
      if (els.modalEmbed) {
        els.modalEmbed.hidden = true;
        els.modalEmbed.src = "about:blank";
      }
      if (els.modalCover) {
        els.modalCover.classList.remove("is-video-playing");
      }
      if (els.modalVideo) {
        els.modalVideo.pause();
        try {
          els.modalVideo.currentTime = 0;
        } catch (e) {}
        els.modalVideo.hidden = true;
      }
      if (els.modalVideoBadge) {
        els.modalVideoBadge.hidden = true;
      }
      if (els.modalImage) {
        els.modalImage.hidden = false;
      }
      openModals.push(els.modal);
    }
    if (els.articleModal && !els.articleModal.hidden) {
      els.articleModal.classList.remove("is-open");
      state.activeModalArticleId = null;
      openModals.push(els.articleModal);
    }
    if (!openModals.length) return;

    document.body.classList.remove("modal-open");
    clearTimeout(state.modalCloseTimer);
    state.modalCloseTimer = setTimeout(function () {
      openModals.forEach(function (m) {
        m.hidden = true;
      });
    }, prefersReducedMotion ? 0 : 240);

    if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === "function") {
      state.lastFocusedElement.focus();
    }
  }

  function trapModalTab(modalEl, e) {
    const focusables = modalEl.querySelectorAll(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  let activeScrollAnim = null;

  function cancelSmoothScroll() {
    if (!activeScrollAnim) return;
    cancelAnimationFrame(activeScrollAnim.rafId);
    activeScrollAnim.cleanup();
    activeScrollAnim = null;
  }

  function setActiveNavLink(sectionId) {
    if (!sectionId) return;
    document.querySelectorAll(".site-nav .nav-link").forEach(function (link) {
      link.classList.toggle("is-active", link.getAttribute("href") === "#" + sectionId);
    });
  }

  function smoothScrollToElement(targetEl, customDuration) {
    if (!targetEl) return;
    cancelSmoothScroll();

    if (targetEl.id) {
      setActiveNavLink(targetEl.id);
    }

    const headerEl = document.querySelector(".site-header");
    const headerOffset = targetEl.id === "top" || targetEl.id === "hero"
      ? 0
      : (headerEl ? headerEl.offsetHeight : 72) + 16;

    const startY = window.scrollY || window.pageYOffset || 0;
    const rawTargetY = targetEl.id === "top"
      ? 0
      : targetEl.getBoundingClientRect().top + startY - headerOffset;
    const maxScrollY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const targetY = Math.min(maxScrollY, Math.max(0, rawTargetY));
    const distance = targetY - startY;

    if (Math.abs(distance) < 2) return;

    const duration =
      typeof customDuration === "number"
        ? customDuration
        : Math.min(1550, Math.max(1050, 820 + Math.abs(distance) * 0.22));

    const prevScrollBehavior = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = "auto";

    function onUserInterrupt() {
      cancelSmoothScroll();
    }

    function onKeyInterrupt(e) {
      if (
        e.key === "ArrowUp" ||
        e.key === "ArrowDown" ||
        e.key === "PageUp" ||
        e.key === "PageDown" ||
        e.key === "Home" ||
        e.key === "End" ||
        e.key === " "
      ) {
        cancelSmoothScroll();
      }
    }

    window.addEventListener("wheel", onUserInterrupt, { passive: true });
    window.addEventListener("touchstart", onUserInterrupt, { passive: true });
    window.addEventListener("keydown", onKeyInterrupt);

    function cleanup() {
      document.documentElement.style.scrollBehavior = prevScrollBehavior;
      window.removeEventListener("wheel", onUserInterrupt);
      window.removeEventListener("touchstart", onUserInterrupt);
      window.removeEventListener("keydown", onKeyInterrupt);
    }

    const startTime = performance.now();

    function tick(now) {
      const progress = Math.min(1, (now - startTime) / duration);
      // Silky quartic ease-in-out: gentle takeoff, smooth glide, feather-soft landing
      const eased =
        progress < 0.5
          ? 8 * progress * progress * progress * progress
          : 1 - Math.pow(-2 * progress + 2, 4) / 2;

      window.scrollTo(0, startY + distance * eased);

      if (progress < 1) {
        activeScrollAnim.rafId = requestAnimationFrame(tick);
      } else {
        cleanup();
        activeScrollAnim = null;
        if (targetEl.id) {
          setActiveNavLink(targetEl.id);
          if (history.replaceState) {
            try {
              history.replaceState(null, "", "#" + targetEl.id);
            } catch (e) {}
          }
        }
        const headingGroup = targetEl.querySelector(".section-heading-group");
        if (headingGroup) {
          headingGroup.classList.remove("is-section-arrived");
          void headingGroup.offsetWidth;
          headingGroup.classList.add("is-section-arrived");
          setTimeout(function () {
            headingGroup.classList.remove("is-section-arrived");
          }, 900);
        }
        if (targetEl.id === "work") {
          const activeCard = targetEl.querySelector(".project-slide.is-active .project-card");
          if (activeCard) {
            activeCard.classList.remove("is-scroll-focus");
            void activeCard.offsetWidth;
            activeCard.classList.add("is-scroll-focus");
            setTimeout(function () {
              activeCard.classList.remove("is-scroll-focus");
            }, 900);
          }
        }
      }
    }

    activeScrollAnim = {
      rafId: requestAnimationFrame(tick),
      cleanup: cleanup
    };
  }

  function setupEvents() {
    // Smooth eased scrolling for all in-page anchor links (navbar, ▶ XEM DỰ ÁN, footer, etc.)
    document.addEventListener("click", function (e) {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute("href");
      if (!href || href === "#") return;
      const targetId = href.slice(1);
      const targetEl = document.getElementById(targetId);
      if (!targetEl) return;

      e.preventDefault();
      if (!els.mobileDrawer.hidden && link.closest("#mobile-drawer")) {
        els.mobileDrawer.hidden = true;
        els.menuToggle.setAttribute("aria-expanded", "false");
      }
      const isHeroWorkTrigger =
        link.id === "hero-play-pill" || link.id === "hero-cta-primary";
      smoothScrollToElement(targetEl, isHeroWorkTrigger ? 1200 : undefined);
    });

    // Language Switcher
    els.langButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const nextLang = btn.getAttribute("data-lang");
        if (nextLang === state.lang) return;
        state.lang = nextLang;
        try {
          localStorage.setItem("portfolio_lang", nextLang);
        } catch (e) {}
        renderAll();
      });
    });

    // Theme Toggle
    els.themeToggle.addEventListener("click", function () {
      const current = els.html.getAttribute("data-theme") === "dark" ? "dark" : "light";
      const next = current === "dark" ? "light" : "dark";
      els.html.setAttribute("data-theme", next);
      try {
        localStorage.setItem("portfolio_theme", next);
      } catch (e) {}
    });

    // Mobile Menu Drawer
    els.menuToggle.addEventListener("click", function () {
      const isOpen = !els.mobileDrawer.hidden;
      els.mobileDrawer.hidden = isOpen;
      els.menuToggle.setAttribute("aria-expanded", String(!isOpen));
    });

    els.mobileDrawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        els.mobileDrawer.hidden = true;
        els.menuToggle.setAttribute("aria-expanded", "false");
      });
    });

    // CV link fallback toast
    els.heroCvLink.addEventListener("click", function (e) {
      if (!isSafeUrl(config.profile.cvUrl)) {
        e.preventDefault();
        showToast(config.ui[state.lang].hero.cvMissingToast);
      }
    });

    // Copy Email
    els.copyEmailBtn.addEventListener("click", function () {
      const email = config.profile.email;
      const msg = config.ui[state.lang].contact.copiedToast;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(
          function () {
            showToast(msg);
          },
          function () {
            fallbackCopyText(email, msg);
          }
        );
      } else {
        fallbackCopyText(email, msg);
      }
    });

    // Contact Form — Immediately open Gmail compose with a ready-to-send draft
    els.contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const formUi = config.ui[state.lang].contact.form;
      const name = els.inputName.value.trim();
      const email = els.inputEmail.value.trim();
      const subject = els.inputSubject.value.trim();
      const message = els.inputMessage.value.trim();

      const draft = buildPreFilledEmailDraft(state.lang, {
        name: name,
        email: email,
        subject: subject,
        message: message
      });
      const gmailUrl = buildGmailComposeUrl(config.profile.email, draft.subject, draft.body);

      showToast(formUi.demoSentToast);
      const popup = window.open(gmailUrl, "_blank", "noopener,noreferrer");
      if (!popup) {
        window.location.href = gmailUrl;
      }
    });

    // Project Carousel Arrows, Swipe & Keyboard Support
    [els.projectsPrev, els.projectsPrevMobile].forEach(function (btn) {
      if (btn) {
        btn.addEventListener("click", function () {
          goToProjectSlide(state.projectSlideIndex - 1);
        });
      }
    });
    [els.projectsNext, els.projectsNextMobile].forEach(function (btn) {
      if (btn) {
        btn.addEventListener("click", function () {
          goToProjectSlide(state.projectSlideIndex + 1);
        });
      }
    });

    if (els.projectsCarousel) {
      els.projectsCarousel.addEventListener("keydown", function (e) {
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          goToProjectSlide(state.projectSlideIndex - 1);
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          goToProjectSlide(state.projectSlideIndex + 1);
        }
      });
    }

    if (els.projectsViewport) {
      let touchStartX = 0;
      let touchStartY = 0;
      els.projectsViewport.addEventListener(
        "touchstart",
        function (e) {
          if (!e.touches || !e.touches.length) return;
          touchStartX = e.touches[0].clientX;
          touchStartY = e.touches[0].clientY;
        },
        { passive: true }
      );
      els.projectsViewport.addEventListener(
        "touchend",
        function (e) {
          if (!e.changedTouches || !e.changedTouches.length) return;
          const dx = e.changedTouches[0].clientX - touchStartX;
          const dy = e.changedTouches[0].clientY - touchStartY;
          if (Math.abs(dx) >= 48 && Math.abs(dx) > Math.abs(dy)) {
            state.didSwipeProject = true;
            if (dx < 0) goToProjectSlide(state.projectSlideIndex + 1);
            else goToProjectSlide(state.projectSlideIndex - 1);
            setTimeout(function () {
              state.didSwipeProject = false;
            }, 120);
          }
        },
        { passive: true }
      );
    }

    // Modal closing & keyboard support
    els.modalClose.addEventListener("click", closeAllModals);
    els.modal.addEventListener("click", function (e) {
      if (e.target === els.modal) closeAllModals();
    });

    if (els.modalCover && els.modalVideo) {
      let modalHovering = false;
      let modalResetTimer = null;

      function startModalVideo() {
        if (els.modalVideo.hidden || (els.modalEmbed && !els.modalEmbed.hidden)) return;
        modalHovering = true;
        clearTimeout(modalResetTimer);
        els.modalVideo.muted = true;
        els.modalVideo.volume = 0;
        const p = els.modalVideo.play();
        if (p && typeof p.catch === "function") {
          p.catch(function () {});
        }
        if (!els.modalVideo.paused && els.modalVideo.readyState >= 2) {
          els.modalCover.classList.add("is-video-playing");
          if (els.modalVideoLabel && els.modalVideoBadge && els.modalVideoBadge.dataset.playingLabel) {
            els.modalVideoLabel.textContent = els.modalVideoBadge.dataset.playingLabel;
          }
        }
      }

      function stopModalVideo(immediate) {
        modalHovering = false;
        clearTimeout(modalResetTimer);
        els.modalCover.classList.remove("is-video-playing");
        if (els.modalVideoLabel && els.modalVideoBadge && els.modalVideoBadge.dataset.idleLabel) {
          els.modalVideoLabel.textContent = els.modalVideoBadge.dataset.idleLabel;
        }
        els.modalVideo.pause();
        const resetFrame = function () {
          if (modalHovering) return;
          try {
            els.modalVideo.currentTime = 0;
          } catch (e) {}
        };
        if (immediate) resetFrame();
        else modalResetTimer = setTimeout(resetFrame, 280);
      }

      els.modalVideo.addEventListener("playing", function () {
        if (!modalHovering || els.modalVideo.hidden) {
          els.modalVideo.pause();
          return;
        }
        els.modalCover.classList.add("is-video-playing");
        if (els.modalVideoLabel && els.modalVideoBadge && els.modalVideoBadge.dataset.playingLabel) {
          els.modalVideoLabel.textContent = els.modalVideoBadge.dataset.playingLabel;
        }
      });

      els.modalCover.addEventListener("mouseenter", startModalVideo);
      els.modalCover.addEventListener("mouseleave", function () {
        stopModalVideo(false);
      });
    }

    // Pause any active hover cover video if browser tab becomes hidden
    document.addEventListener("visibilitychange", function () {
      if (!document.hidden) return;
      if (els.projectsGrid) {
        els.projectsGrid.querySelectorAll(".project-slide").forEach(function (slide) {
          if (typeof slide._stopVideoPreview === "function") {
            slide._stopVideoPreview(true);
          }
        });
      }
      if (els.modalVideo && !els.modalVideo.paused) {
        els.modalVideo.pause();
        if (els.modalCover) els.modalCover.classList.remove("is-video-playing");
      }
    });

    if (els.articleModalClose) {
      els.articleModalClose.addEventListener("click", closeAllModals);
    }
    if (els.articleModal) {
      els.articleModal.addEventListener("click", function (e) {
        if (e.target === els.articleModal) closeAllModals();
      });
    }

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        closeAllModals();
        if (!els.mobileDrawer.hidden) {
          els.mobileDrawer.hidden = true;
          els.menuToggle.setAttribute("aria-expanded", "false");
        }
        return;
      }

      if (e.key === "Tab") {
        if (!els.modal.hidden) trapModalTab(els.modal, e);
        else if (els.articleModal && !els.articleModal.hidden) trapModalTab(els.articleModal, e);
      }
    });
  }

  function fallbackCopyText(text, successMessage) {
    const temp = document.createElement("textarea");
    temp.value = text;
    temp.setAttribute("readonly", "");
    temp.style.position = "absolute";
    temp.style.left = "-9999px";
    document.body.appendChild(temp);
    temp.select();
    try {
      document.execCommand("copy");
      showToast(successMessage);
    } catch (e) {}
    document.body.removeChild(temp);
  }

  function setupObservers() {
    const revealEls = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      const revealObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
      );
      revealEls.forEach(function (el) {
        revealObserver.observe(el);
      });

      const sections = document.querySelectorAll("main section[id]");
      const navObserver = new IntersectionObserver(
        function (entries) {
          if (activeScrollAnim) return;
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              setActiveNavLink(entry.target.id);
            }
          });
        },
        { rootMargin: "-40% 0px -50% 0px" }
      );
      sections.forEach(function (sec) {
        navObserver.observe(sec);
      });
    } else {
      revealEls.forEach(function (el) {
        el.classList.add("is-visible");
      });
    }
  }

  function setupVisualEffects() {
    // Reading progress bar
    if (els.scrollProgress) {
      let progressTicking = false;
      function updateScrollProgress() {
        const doc = document.documentElement;
        const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
        const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
        els.scrollProgress.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
        progressTicking = false;
      }
      window.addEventListener(
        "scroll",
        function () {
          if (!progressTicking) {
            progressTicking = true;
            requestAnimationFrame(updateScrollProgress);
          }
        },
        { passive: true }
      );
      updateScrollProgress();
    }

    // Delegated interactive ambient spotlight across cards & timeline milestones
    const canHover = window.matchMedia && window.matchMedia("(hover: hover)").matches;
    const mainEl = document.getElementById("main-content");
    if (mainEl && canHover) {
      mainEl.addEventListener("pointermove", function (e) {
        const card = e.target.closest(
          ".project-card, .service-card, .testimonial-card, .capability-card, .timeline-item, .education-card"
        );
        if (!card) return;
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", (e.clientX - rect.left).toFixed(1) + "px");
        card.style.setProperty("--my", (e.clientY - rect.top).toFixed(1) + "px");
      });
    }

    // Interactive glare & subtle tilt on Hero Portrait Card
    const heroPortraitCard = document.getElementById("hero-portrait-card");
    if (heroPortraitCard && canHover) {
      heroPortraitCard.addEventListener("pointermove", function (e) {
        const rect = heroPortraitCard.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        heroPortraitCard.style.setProperty("--gx", (px * 100).toFixed(1) + "%");
        heroPortraitCard.style.setProperty("--gy", (py * 100).toFixed(1) + "%");
      });
    }

    // Hero Bento Mini Showreel Hover-to-Play (Muted 6s clip)
    const heroReelTile = document.getElementById("hero-reel-tile");
    const heroReelVideo = document.getElementById("hero-reel-video");
    const heroReelLabelEl = document.getElementById("hero-reel-label");
    if (heroReelTile && heroReelVideo) {
      let reelHovering = false;
      let reelResetTimer = null;

      heroReelVideo.addEventListener("playing", function () {
        if (!reelHovering) {
          heroReelVideo.pause();
          return;
        }
        heroReelTile.classList.add("is-reel-playing");
        if (heroReelLabelEl) {
          heroReelLabelEl.textContent = state.lang === "en" ? "PLAYING · MUTED" : "ĐANG PHÁT · TẮT TIẾNG";
        }
      });

      heroReelTile.addEventListener("mouseenter", function () {
        reelHovering = true;
        clearTimeout(reelResetTimer);
        heroReelVideo.muted = true;
        heroReelVideo.volume = 0;
        const p = heroReelVideo.play();
        if (p && typeof p.catch === "function") p.catch(function () {});
        if (!heroReelVideo.paused && heroReelVideo.readyState >= 2) {
          heroReelTile.classList.add("is-reel-playing");
          if (heroReelLabelEl) {
            heroReelLabelEl.textContent = state.lang === "en" ? "PLAYING · MUTED" : "ĐANG PHÁT · TẮT TIẾNG";
          }
        }
      });

      heroReelTile.addEventListener("mouseleave", function () {
        reelHovering = false;
        clearTimeout(reelResetTimer);
        heroReelTile.classList.remove("is-reel-playing");
        if (heroReelLabelEl) {
          heroReelLabelEl.textContent = state.lang === "en" ? "REEL 2026 · HOVER TO PREVIEW" : "REEL 2026 · RÊ CHUỘT XEM NHANH";
        }
        heroReelVideo.pause();
        reelResetTimer = setTimeout(function () {
          if (reelHovering) return;
          try { heroReelVideo.currentTime = 0; } catch (e) {}
        }, 280);
      });
    }

    // Interactive Physics Lanyard Badge (Drag, Pull, Swing & Spring-Pendulum Bounce)
    if (els.portraitFrame) {
      const card = els.portraitFrame;
      const stage = document.getElementById("lanyard-stage");
      const anchor = document.getElementById("lanyard-anchor");
      const clasp = document.getElementById("lanyard-clasp");
      const pathIds = [
        "lanyard-text-path",
        "lanyard-strap-shadow",
        "lanyard-strap-outer",
        "lanyard-strap-inner",
        "lanyard-strap-stitch"
      ];
      const strapPaths = pathIds
        .map(function (id) {
          return document.getElementById(id);
        })
        .filter(Boolean);

      const phys = {
        x: 0,
        y: 0,
        vx: 0,
        vy: 0,
        rot: 0,
        vrot: 0,
        rx: 0,
        ry: 0,
        targetRx: 0,
        targetRy: 0,
        dragging: false,
        pointerId: null,
        grabOffsetX: 0,
        grabOffsetY: 0,
        lastClientX: 0,
        lastClientY: 0,
        lastTime: 0,
        rafId: null
      };

      if ("IntersectionObserver" in window) {
        const portraitObserver = new IntersectionObserver(
          function (entries) {
            entries.forEach(function (entry) {
              if (entry.isIntersecting) {
                card.classList.add("is-portrait-revealed");
                // Gentle welcoming swing when scrolling into view
                phys.vx += 6.5;
                phys.vrot -= 4.2;
                startLoop();
                portraitObserver.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.2 }
        );
        portraitObserver.observe(card);
      } else {
        card.classList.add("is-portrait-revealed");
      }

      function getAnchorMetrics() {
        if (!stage) return { ax: 185, ay: 18, restY: 76 };
        const w = stage.clientWidth || 360;
        const ax = w / 2;
        const ay = anchor ? anchor.offsetTop + anchor.offsetHeight / 2 : 18;
        const restY = card.offsetTop - 20;
        return { ax: ax, ay: ay, restY: restY };
      }

      function updateLanyardPaths() {
        if (!strapPaths.length) return;
        const m = getAnchorMetrics();
        const ax = m.ax;
        const ay = m.ay;
        // Because transform-origin is 50% 0%, the clasp pivot translates exactly by (x, y)
        const cx = ax + phys.x;
        const cy = m.restY + phys.y;

        const dx = cx - ax;
        const dy = cy - ay;
        const dist = Math.hypot(dx, dy);
        const restLen = Math.max(54, m.restY - ay);

        // Midpoint bends naturally: sags when pushed up (slack) + lags behind horizontal velocity
        let mx = (ax + cx) * 0.5 - phys.vx * 1.15;
        let my = (ay + cy) * 0.5 + Math.abs(phys.vx) * 0.35;

        if (dist < restLen) {
          const slack = Math.sqrt(Math.max(0, restLen * restLen - dist * dist));
          const sideSign = dx >= 0 ? 1 : -1;
          mx += sideSign * slack * 0.42;
          my += slack * 0.48;
        } else {
          // Subtle catenary curve under slight tension
          my += Math.min(18, Math.abs(dx) * 0.08);
        }

        const d =
          "M " +
          ax.toFixed(1) +
          " " +
          ay.toFixed(1) +
          " Q " +
          mx.toFixed(1) +
          " " +
          my.toFixed(1) +
          " " +
          cx.toFixed(1) +
          " " +
          cy.toFixed(1);

        strapPaths.forEach(function (p) {
          p.setAttribute("d", d);
        });

        // Articulate metal clasp to align smoothly with incoming ribbon angle
        if (clasp) {
          const strapAngle = Math.atan2(cx - mx, Math.max(12, cy - my)) * (180 / Math.PI);
          const claspRel = Math.max(-42, Math.min(42, -strapAngle - phys.rot * 0.55));
          clasp.style.transform = "rotate(" + claspRel.toFixed(1) + "deg)";
        }
      }

      function applyCardTransform() {
        card.style.transform =
          "translate3d(" +
          phys.x.toFixed(2) +
          "px, " +
          phys.y.toFixed(2) +
          "px, 0) rotate(" +
          phys.rot.toFixed(2) +
          "deg) perspective(950px) rotateX(" +
          phys.rx.toFixed(2) +
          "deg) rotateY(" +
          phys.ry.toFixed(2) +
          "deg)";
        updateLanyardPaths();
      }

      function softClamp(val, maxVal) {
        if (Math.abs(val) <= maxVal) return val;
        const sign = val > 0 ? 1 : -1;
        const extra = Math.abs(val) - maxVal;
        return sign * (maxVal + extra * 0.28);
      }

      function stepPhysics() {
        if (!phys.dragging) {
          // Elastic spring return + pendulum rotational coupling
          const kPos = 0.085;
          const dampPos = 0.84;
          phys.vx = (phys.vx - phys.x * kPos) * dampPos;
          phys.vy = (phys.vy - phys.y * kPos) * dampPos;
          phys.x += phys.vx;
          phys.y += phys.vy;

          // Pendulum torque driven by horizontal acceleration & position
          const targetRot = Math.max(-36, Math.min(36, -phys.x * 0.11 + phys.vx * 0.65));
          phys.vrot = (phys.vrot + (targetRot - phys.rot) * 0.12) * 0.82;
          phys.rot += phys.vrot;
        } else {
          // While dragging, swing smoothly with horizontal drag velocity & pull offset
          const dragRot = Math.max(-38, Math.min(38, -phys.x * 0.075 + phys.vx * 0.72));
          phys.rot += (dragRot - phys.rot) * 0.24;
          phys.vx *= 0.8;
          phys.vy *= 0.8;
        }

        // Smoothly interpolate subtle 3D hover/drag pitch & yaw
        phys.rx += (phys.targetRx - phys.rx) * 0.16;
        phys.ry += (phys.targetRy - phys.ry) * 0.16;

        applyCardTransform();

        const settled =
          !phys.dragging &&
          Math.abs(phys.x) < 0.06 &&
          Math.abs(phys.y) < 0.06 &&
          Math.abs(phys.vx) < 0.05 &&
          Math.abs(phys.vy) < 0.05 &&
          Math.abs(phys.rot) < 0.06 &&
          Math.abs(phys.vrot) < 0.05 &&
          Math.abs(phys.rx - phys.targetRx) < 0.05 &&
          Math.abs(phys.ry - phys.targetRy) < 0.05;

        if (settled) {
          phys.x = 0;
          phys.y = 0;
          phys.rot = 0;
          phys.rx = phys.targetRx;
          phys.ry = phys.targetRy;
          applyCardTransform();
          phys.rafId = null;
          return;
        }

        phys.rafId = requestAnimationFrame(stepPhysics);
      }

      function startLoop() {
        if (!phys.rafId) {
          phys.rafId = requestAnimationFrame(stepPhysics);
        }
      }

      card.addEventListener("pointerdown", function (e) {
        if (e.button !== 0 && e.pointerType === "mouse") return;
        if (e.target.closest("a, button")) return;
        e.preventDefault();

        phys.dragging = true;
        phys.pointerId = e.pointerId;
        phys.grabOffsetX = e.clientX - phys.x;
        phys.grabOffsetY = e.clientY - phys.y;
        phys.lastClientX = e.clientX;
        phys.lastClientY = e.clientY;
        phys.lastTime = performance.now();
        phys.vx = 0;
        phys.vy = 0;

        card.classList.add("is-dragging");
        if (stage) stage.classList.add("is-dragging");
        try {
          card.setPointerCapture(e.pointerId);
        } catch (err) {}
        startLoop();
      });

      card.addEventListener("pointermove", function (e) {
        const rect = card.getBoundingClientRect();
        const relX = Math.max(0, Math.min(1, (e.clientX - rect.left) / Math.max(1, rect.width)));
        const relY = Math.max(0, Math.min(1, (e.clientY - rect.top) / Math.max(1, rect.height)));
        card.style.setProperty("--gx", (relX * 100).toFixed(1) + "%");
        card.style.setProperty("--gy", (relY * 100).toFixed(1) + "%");

        if (phys.dragging && e.pointerId === phys.pointerId) {
          const now = performance.now();
          const dt = Math.max(8, now - phys.lastTime);
          const rawX = e.clientX - phys.grabOffsetX;
          const rawY = e.clientY - phys.grabOffsetY;

          const nextX = softClamp(rawX, 230);
          const nextY = softClamp(Math.max(-90, rawY), 210);

          phys.vx = ((e.clientX - phys.lastClientX) / dt) * 16;
          phys.vy = ((e.clientY - phys.lastClientY) / dt) * 16;
          phys.x = nextX;
          phys.y = nextY;
          phys.lastClientX = e.clientX;
          phys.lastClientY = e.clientY;
          phys.lastTime = now;

          phys.targetRx = Math.max(-14, Math.min(14, -phys.vy * 0.6));
          phys.targetRy = Math.max(-16, Math.min(16, phys.vx * 0.7));
          startLoop();
          return;
        }

        if (canHover) {
          phys.targetRx = -(relY - 0.5) * 9;
          phys.targetRy = (relX - 0.5) * 9;
          startLoop();
        }
      });

      function endDrag(e) {
        if (!phys.dragging) return;
        if (e && phys.pointerId !== null && e.pointerId !== phys.pointerId) return;
        phys.dragging = false;
        card.classList.remove("is-dragging");
        if (stage) stage.classList.remove("is-dragging");
        if (e && phys.pointerId !== null) {
          try {
            card.releasePointerCapture(phys.pointerId);
          } catch (err) {}
        }
        phys.pointerId = null;
        // Clamp release fling speed for natural bounce
        phys.vx = Math.max(-34, Math.min(34, phys.vx * 1.15));
        phys.vy = Math.max(-34, Math.min(34, phys.vy * 1.15));
        phys.targetRx = 0;
        phys.targetRy = 0;
        startLoop();
      }

      card.addEventListener("pointerup", endDrag);
      card.addEventListener("pointercancel", endDrag);

      card.addEventListener("pointerleave", function () {
        if (!phys.dragging) {
          phys.targetRx = 0;
          phys.targetRy = 0;
          startLoop();
        }
      });

      // Keep strap perfectly anchored on resize
      window.addEventListener("resize", updateLanyardPaths, { passive: true });
      requestAnimationFrame(updateLanyardPaths);
    }
  }

  function startCanvasSpecReadout() {
    if (!els.heroTimecode) return;
    function updateSpec() {
      const w = Math.round(window.innerWidth || 1440);
      const h = Math.round(window.innerHeight || 900);
      els.heroTimecode.textContent = "CANVAS " + w + "×" + h + " · 300DPI";
    }
    updateSpec();
    window.addEventListener("resize", updateSpec, { passive: true });
  }

  function extractYouTubeId(url) {
    if (!url || typeof url !== "string") return null;
    const trimmed = url.trim();
    if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
    const match = trimmed.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
    return match ? match[1] : null;
  }

  const bgmState = {
    enabled: false,
    videoId: null,
    player: null,
    ready: false,
    isPlaying: false,
    userPaused: false,
    volume: 10
  };

  function updateBgmUi() {
    if (!bgmState.enabled || !els.bgmDock || !els.bgmLabel || !els.bgmToggle) return;
    const isEn = state.lang === "en";
    const activeLabel = isEn
      ? (config.bgm && config.bgm.labelEn) || "BGM"
      : (config.bgm && config.bgm.labelVi) || "Nhạc nền";
    const pausedLabel = isEn ? "Play BGM" : "Bật nhạc";
    const displayText = bgmState.isPlaying
      ? activeLabel + " · " + bgmState.volume + "%"
      : pausedLabel + " · " + bgmState.volume + "%";

    els.bgmDock.classList.toggle("is-playing", bgmState.isPlaying);
    els.bgmToggle.setAttribute("aria-pressed", String(bgmState.isPlaying));
    els.bgmLabel.textContent = displayText;
    if (els.bgmSlider && Number(els.bgmSlider.value) !== bgmState.volume) {
      els.bgmSlider.value = String(bgmState.volume);
    }
  }

  function setupBackgroundMusic() {
    const bgmCfg = config.bgm;
    if (!bgmCfg || bgmCfg.enabled === false || !els.bgmDock || !els.bgmYtHost) return;

    const videoId = extractYouTubeId(bgmCfg.youtubeUrl);
    if (!videoId) return;

    const defaultVol = Math.min(100, Math.max(0, Number(bgmCfg.volume != null ? bgmCfg.volume : 10)));
    let initialVol = defaultVol;
    try {
      const savedVol = localStorage.getItem("portfolio_bgm_vol");
      if (savedVol !== null && !isNaN(Number(savedVol))) {
        initialVol = Math.min(100, Math.max(0, Math.round(Number(savedVol))));
      }
    } catch (e) {}

    bgmState.enabled = true;
    bgmState.videoId = videoId;
    bgmState.volume = initialVol;
    els.bgmDock.hidden = false;
    if (els.bgmSlider) els.bgmSlider.value = String(initialVol);
    updateBgmUi();

    function playAtConfiguredVolume() {
      if (!bgmState.player || !bgmState.ready) return;
      try {
        if (bgmState.volume === 0) {
          bgmState.volume = defaultVol || 10;
        }
        bgmState.player.unMute();
        bgmState.player.setVolume(bgmState.volume);
        bgmState.player.playVideo();
      } catch (e) {}
    }

    function detachGestureUnlock() {
      document.removeEventListener("pointerdown", onFirstGesture, true);
      document.removeEventListener("keydown", onFirstGesture, true);
    }

    function onFirstGesture(e) {
      if (bgmState.userPaused || bgmState.isPlaying) {
        detachGestureUnlock();
        return;
      }
      if (e.target && e.target.closest && e.target.closest("#bgm-dock")) {
        return;
      }
      if (bgmState.ready) {
        playAtConfiguredVolume();
      }
    }

    document.addEventListener("pointerdown", onFirstGesture, true);
    document.addEventListener("keydown", onFirstGesture, true);

    if (els.bgmToggle) {
      els.bgmToggle.addEventListener("click", function () {
        if (!bgmState.ready) {
          bgmState.userPaused = false;
          showToast(
            state.lang === "en"
              ? "Loading background music..."
              : "Đang tải nhạc nền, vui lòng chờ 1 giây..."
          );
          return;
        }
        if (bgmState.isPlaying) {
          bgmState.userPaused = true;
          detachGestureUnlock();
          try {
            bgmState.player.pauseVideo();
          } catch (e) {}
        } else {
          bgmState.userPaused = false;
          playAtConfiguredVolume();
        }
      });
    }

    if (els.bgmSlider) {
      els.bgmSlider.addEventListener("input", function () {
        const nextVol = Math.min(100, Math.max(0, Math.round(Number(els.bgmSlider.value))));
        bgmState.volume = nextVol;
        try {
          localStorage.setItem("portfolio_bgm_vol", String(nextVol));
        } catch (e) {}
        if (bgmState.player && bgmState.ready) {
          try {
            bgmState.player.setVolume(nextVol);
            if (nextVol === 0) {
              bgmState.player.mute();
            } else {
              bgmState.player.unMute();
              if (!bgmState.isPlaying && !bgmState.userPaused) {
                bgmState.player.playVideo();
              }
            }
          } catch (e) {}
        }
        updateBgmUi();
      });
    }

    function mountYouTubePlayer() {
      if (!window.YT || !window.YT.Player || bgmState.player) return;
      const playerVars = {
        autoplay: 1,
        controls: 0,
        disablekb: 1,
        fs: 0,
        iv_load_policy: 3,
        loop: 1,
        modestbranding: 1,
        playlist: videoId,
        playsinline: 1,
        rel: 0
      };
      if (window.location && /^https?:/.test(window.location.protocol)) {
        playerVars.origin = window.location.origin;
      }

      bgmState.player = new window.YT.Player("bgm-yt-host", {
        width: "200",
        height: "200",
        videoId: videoId,
        playerVars: playerVars,
        events: {
          onReady: function (event) {
            bgmState.ready = true;
            try {
              event.target.setVolume(bgmState.volume);
              if (!bgmState.userPaused) {
                event.target.unMute();
                event.target.playVideo();
              }
            } catch (e) {}
            updateBgmUi();
          },
          onStateChange: function (event) {
            if (!window.YT || !window.YT.PlayerState) return;
            if (event.data === window.YT.PlayerState.PLAYING) {
              bgmState.isPlaying = true;
              detachGestureUnlock();
              try {
                event.target.setVolume(bgmState.volume);
              } catch (e) {}
              updateBgmUi();
            } else if (
              event.data === window.YT.PlayerState.PAUSED ||
              event.data === window.YT.PlayerState.CUED
            ) {
              bgmState.isPlaying = false;
              updateBgmUi();
            } else if (event.data === window.YT.PlayerState.ENDED) {
              if (!bgmState.userPaused) {
                try {
                  event.target.seekTo(0, true);
                  event.target.playVideo();
                } catch (e) {}
              }
            }
          },
          onError: function () {
            bgmState.isPlaying = false;
            updateBgmUi();
            showToast(
              state.lang === "en"
                ? "Unable to play embedded YouTube audio right now."
                : "Trình duyệt không phát được nhạc nhúng YouTube lúc này."
            );
          }
        }
      });
    }

    if (window.YT && window.YT.Player) {
      mountYouTubePlayer();
    } else {
      const prevReady = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = function () {
        if (typeof prevReady === "function") prevReady();
        mountYouTubePlayer();
      };
      if (!document.querySelector('script[src*="youtube.com/iframe_api"]')) {
        const tag = document.createElement("script");
        tag.src = "https://www.youtube.com/iframe_api";
        tag.async = true;
        document.head.appendChild(tag);
      }
    }
  }

  function setupOpeningIntro() {
    if (!els.siteIntro) {
      document.body.classList.remove("intro-active");
      return;
    }

    const introRuntime = {
      rafId: null,
      timers: [],
      isRunning: false,
      isExiting: false
    };

    function clearIntroTimers() {
      if (introRuntime.rafId) {
        cancelAnimationFrame(introRuntime.rafId);
        introRuntime.rafId = null;
      }
      introRuntime.timers.forEach(function (id) {
        clearTimeout(id);
      });
      introRuntime.timers = [];
    }

    function dismissIntro() {
      if (introRuntime.isExiting || els.siteIntro.hidden) return;
      introRuntime.isExiting = true;
      introRuntime.isRunning = false;
      clearIntroTimers();

      if (els.introCounter) els.introCounter.textContent = "100%";
      if (els.introProgressFill) els.introProgressFill.style.transform = "scaleX(1)";

      document.body.classList.remove("intro-active");
      els.siteIntro.classList.add("is-exiting");

      // Fire Hero letter-drop right as the intro curtain lifts so the user sees every letter fall cleanly
      const dropDelayId = setTimeout(triggerHeroLetterDrop, 260);
      introRuntime.timers.push(dropDelayId);

      const finishId = setTimeout(function () {
        els.siteIntro.hidden = true;
        els.siteIntro.classList.remove("is-playing", "is-exiting");
        introRuntime.isExiting = false;
      }, 920);
      introRuntime.timers.push(finishId);
    }

    function playOpeningIntro() {
      clearIntroTimers();
      introRuntime.isRunning = true;
      introRuntime.isExiting = false;

      const flashList =
        (config.marquee && config.marquee[state.lang] && config.marquee[state.lang].length)
          ? config.marquee[state.lang].slice(0, 4)
          : ["Photography", "Videography", "UX UI Design", "Video Editor"];

      if (els.heroTitle) {
        els.heroTitle.classList.remove("is-dropped", "is-drop-ready");
      }

      if (els.introSkip) {
        els.introSkip.textContent = state.lang === "en" ? "Skip →" : "Bỏ qua →";
      }
      if (els.introCounter) els.introCounter.textContent = "00%";
      if (els.introProgressFill) els.introProgressFill.style.transform = "scaleX(0)";
      if (els.introFlashWord) {
        els.introFlashWord.textContent = flashList[0];
        els.introFlashWord.classList.remove("is-pulse");
      }

      document.body.classList.add("intro-active");
      els.siteIntro.hidden = false;
      els.siteIntro.classList.remove("is-playing", "is-exiting");
      void els.siteIntro.offsetWidth;
      els.siteIntro.classList.add("is-playing");

      // Phase 1: Rapid rhythmic kinetic discipline flash (like a motion-graphics bumper)
      flashList.forEach(function (label, idx) {
        if (idx === 0) return;
        const tid = setTimeout(function () {
          if (!els.introFlashWord || !introRuntime.isRunning) return;
          els.introFlashWord.textContent = label;
          els.introFlashWord.classList.add("is-pulse");
          const clearPulse = setTimeout(function () {
            if (els.introFlashWord) els.introFlashWord.classList.remove("is-pulse");
          }, 110);
          introRuntime.timers.push(clearPulse);
        }, idx * 175);
        introRuntime.timers.push(tid);
      });

      const finalBadgeId = setTimeout(function () {
        if (!els.introFlashWord || !introRuntime.isRunning) return;
        els.introFlashWord.textContent =
          state.lang === "en" ? "GRAPHIC DESIGN · PORTFOLIO" : "GRAPHIC DESIGN · PORTFOLIO";
      }, flashList.length * 175 + 40);
      introRuntime.timers.push(finalBadgeId);

      // Smooth 00% -> 100% progress bar & numeric counter
      const progressDuration = 2700;
      const startTime = performance.now();

      function stepProgress(now) {
        if (!introRuntime.isRunning) return;
        const raw = Math.min(1, (now - startTime) / progressDuration);
        const eased = 1 - Math.pow(1 - raw, 2.1);
        const pct = Math.min(100, Math.round(eased * 100));
        if (els.introCounter) {
          els.introCounter.textContent = (pct < 10 ? "0" : "") + pct + "%";
        }
        if (els.introProgressFill) {
          els.introProgressFill.style.transform = "scaleX(" + eased.toFixed(4) + ")";
        }
        if (raw < 1) {
          introRuntime.rafId = requestAnimationFrame(stepProgress);
        }
      }
      introRuntime.rafId = requestAnimationFrame(stepProgress);

      // Phase 3: Hold full lockup briefly, then lift dual-layer shutter into portfolio
      const autoExitId = setTimeout(dismissIntro, 3200);
      introRuntime.timers.push(autoExitId);
    }

    function launchWhenReady() {
      let launched = false;
      function startOnce() {
        if (launched) return;
        launched = true;
        // Wait 2 animation frames so styles & fonts paint cleanly before frame 0
        requestAnimationFrame(function () {
          requestAnimationFrame(playOpeningIntro);
        });
      }

      function waitFontsThenStart() {
        if (document.fonts && document.fonts.ready) {
          const capTimer = setTimeout(startOnce, 650);
          document.fonts.ready.then(function () {
            clearTimeout(capTimer);
            startOnce();
          });
        } else {
          startOnce();
        }
      }

      if (document.visibilityState === "visible") {
        waitFontsThenStart();
      } else {
        function onVisible() {
          if (document.visibilityState === "visible") {
            document.removeEventListener("visibilitychange", onVisible);
            waitFontsThenStart();
          }
        }
        document.addEventListener("visibilitychange", onVisible);
      }
    }

    if (els.heroTitle) {
      els.heroTitle.addEventListener("click", triggerHeroLetterDrop);
    }

    if (els.introSkip) {
      els.introSkip.addEventListener("click", dismissIntro);
    }

    if (els.replayIntroBtn) {
      els.replayIntroBtn.addEventListener("click", function () {
        cancelSmoothScroll();
        window.scrollTo(0, 0);
        playOpeningIntro();
      });
    }

    // Only allow Escape to skip (prevents Enter from URL bar accidentally killing intro!)
    document.addEventListener("keydown", function (e) {
      if (!introRuntime.isRunning) return;
      if (e.key === "Escape") {
        e.preventDefault();
        dismissIntro();
      }
    });

    // Replay intro cleanly if restored from browser back-forward cache
    window.addEventListener("pageshow", function (e) {
      if (e.persisted && els.siteIntro.hidden) {
        playOpeningIntro();
      }
    });

    launchWhenReady();
  }

  // Initialize
  renderAll();
  setupEvents();
  setupObservers();
  setupVisualEffects();
  startCanvasSpecReadout();
  setupBackgroundMusic();
  setupOpeningIntro();
  setInterval(updateClock, 30000);
})();
