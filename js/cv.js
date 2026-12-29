/**
 * ============================================================================
 * PRINTABLE & LIVE-EDITABLE CV RUNTIME
 * Loads default data from window.PORTFOLIO_DATA, supports direct inline editing
 * on the A4 sheet with automatic localStorage persistence, add/remove entries,
 * JSON backup export, and clean A4 PDF printing.
 * ============================================================================
 */

(function () {
  "use strict";

  const config = window.PORTFOLIO_DATA;
  if (!config) return;

  const OWNER_SALT = "tuongmedia-cv-salt:";
  // SHA-256 của "tuongmedia-cv-salt:tuong2026" (đổi mã khóa bằng cách cập nhật chuỗi hash này)
  const OWNER_PIN_HASH =
    "51ef1b7a7d62aabea3135c8f3c7478c1894f4780240b2402a43563b3043f381c";
  const OWNER_SESSION_KEY = "portfolio_cv_owner_unlocked";

  const editorUi = {
    vi: {
      editStart: "Chỉnh sửa CV",
      editDone: "Xong chỉnh sửa",
      exportBtn: "Tải bản lưu (.json)",
      resetBtn: "Khôi phục gốc",
      lockBtn: "Khóa lại",
      authTitle: "Xác nhận chủ sở hữu CV",
      authDesc: "Chỉ chủ sở hữu mới có quyền chỉnh sửa. Nhập mã khóa cá nhân để mở quyền sửa CV.",
      authPlaceholder: "Nhập mã khóa...",
      authCancel: "Hủy",
      authSubmit: "Mở khóa sửa CV",
      authWrong: "Mã khóa không đúng. Vui lòng thử lại.",
      editHint:
        "Chế độ chủ sở hữu đang mở — bấm trực tiếp vào bất kỳ dòng chữ nào để sửa (tự động lưu). Nhấn “Khóa lại” khi hoàn tất.",
      savedStatus: "Đã lưu tự động",
      customNote: "Đang dùng bản CV đã chỉnh sửa (chế độ chủ sở hữu)",
      resetConfirm: "Khôi phục toàn bộ CV về dữ liệu mặc định từ portfolio-config.js?",
      addContact: "+ Thêm liên hệ",
      addExperience: "+ Thêm kinh nghiệm",
      addProject: "+ Thêm dự án",
      addSkill: "+ Thêm nhóm",
      addEducation: "+ Thêm học vấn",
      addBullet: "+ Thêm ý",
      deleteLabel: "Xóa mục này",
      defaults: {
        contact: "Thông tin liên hệ mới",
        expRole: "Vị trí công việc mới",
        expCompany: "Tên công ty / Studio",
        expPeriod: "2026 — Hiện tại",
        expSummary: "Mô tả ngắn phạm vi công việc chính của bạn.",
        expBullet: "Thành tích hoặc kết quả nổi bật đạt được.",
        projTitle: "Tên dự án mới",
        projMeta: "2026 · Công cụ sử dụng",
        projSummary: "Tóm tắt ngắn mục tiêu và kết quả dự án.",
        projBullet: "Điểm nhấn chính của dự án.",
        skillTitle: "Nhóm kỹ năng mới",
        skillList: "Kỹ năng 1 · Kỹ năng 2 · Kỹ năng 3",
        eduDegree: "Tên ngành học / Chứng chỉ",
        eduPeriod: "2026",
        eduDetail: "Tên trường / Tổ chức cấp — Thành tích"
      }
    },
    en: {
      editStart: "Edit CV",
      editDone: "Done Editing",
      exportBtn: "Export Backup (.json)",
      resetBtn: "Reset Default",
      lockBtn: "Lock",
      authTitle: "Owner Verification",
      authDesc: "Only the CV owner can edit. Enter your private passcode to unlock editing.",
      authPlaceholder: "Enter passcode...",
      authCancel: "Cancel",
      authSubmit: "Unlock Editor",
      authWrong: "Incorrect passcode. Please try again.",
      editHint:
        "Owner edit mode active — click directly on any text to edit (auto-saved). Click “Lock” when finished.",
      savedStatus: "Auto-saved",
      customNote: "Using customized browser CV draft (owner mode)",
      resetConfirm: "Reset all CV fields back to default data from portfolio-config.js?",
      addContact: "+ Add contact",
      addExperience: "+ Add experience",
      addProject: "+ Add project",
      addSkill: "+ Add group",
      addEducation: "+ Add education",
      addBullet: "+ Add bullet",
      deleteLabel: "Remove item",
      defaults: {
        contact: "New contact detail",
        expRole: "New Role Title",
        expCompany: "Company / Studio",
        expPeriod: "2026 — Present",
        expSummary: "Brief summary of your core responsibilities.",
        expBullet: "Key achievement or measurable outcome.",
        projTitle: "New Project Title",
        projMeta: "2026 · Tools used",
        projSummary: "Concise overview of project scope and result.",
        projBullet: "Notable project highlight.",
        skillTitle: "New Skill Group",
        skillList: "Skill 1 · Skill 2 · Skill 3",
        eduDegree: "Degree or Certification",
        eduPeriod: "2026",
        eduDetail: "Institution — Distinction or focus"
      }
    }
  };

  let currentLang = "vi";
  try {
    const saved = localStorage.getItem("portfolio_lang");
    if (saved === "vi" || saved === "en") currentLang = saved;
  } catch (e) {}

  let isOwnerUnlocked = false;
  try {
    isOwnerUnlocked = sessionStorage.getItem(OWNER_SESSION_KEY) === "1";
  } catch (e) {}

  let isEditing = false;
  let cvData = null;
  let saveTimer = null;
  let statusHideTimer = null;

  const els = {
    html: document.documentElement,
    body: document.body,
    backLink: document.getElementById("cv-back-link"),
    saveStatus: document.getElementById("cv-save-status"),
    editBtn: document.getElementById("cv-edit-btn"),
    exportBtn: document.getElementById("cv-export-btn"),
    resetBtn: document.getElementById("cv-reset-btn"),
    lockBtn: document.getElementById("cv-lock-btn"),
    printBtn: document.getElementById("cv-print-btn"),
    editBanner: document.getElementById("cv-edit-banner"),
    editHint: document.getElementById("cv-edit-hint"),
    authModal: document.getElementById("cv-auth-modal"),
    authForm: document.getElementById("cv-auth-form"),
    authTitle: document.getElementById("cv-auth-title"),
    authDesc: document.getElementById("cv-auth-desc"),
    authInput: document.getElementById("cv-auth-input"),
    authError: document.getElementById("cv-auth-error"),
    authClose: document.getElementById("cv-auth-close"),
    authCancel: document.getElementById("cv-auth-cancel"),
    authSubmit: document.getElementById("cv-auth-submit"),
    langButtons: document.querySelectorAll(".lang-btn"),

    name: document.getElementById("cv-name"),
    role: document.getElementById("cv-role"),
    contactList: document.getElementById("cv-contact-list"),
    addContact: document.getElementById("cv-add-contact"),

    summaryHeading: document.getElementById("cv-summary-heading"),
    summary: document.getElementById("cv-summary"),

    experienceHeading: document.getElementById("cv-experience-heading"),
    experienceList: document.getElementById("cv-experience-list"),
    addExperience: document.getElementById("cv-add-experience"),

    projectsHeading: document.getElementById("cv-projects-heading"),
    projectsList: document.getElementById("cv-projects-list"),
    addProject: document.getElementById("cv-add-project"),

    skillsHeading: document.getElementById("cv-skills-heading"),
    skillsList: document.getElementById("cv-skills-list"),
    toolsList: document.getElementById("cv-tools-list"),
    addSkill: document.getElementById("cv-add-skill"),

    educationHeading: document.getElementById("cv-education-heading"),
    educationList: document.getElementById("cv-education-list"),
    addEducation: document.getElementById("cv-add-education"),

    updatedNote: document.getElementById("cv-updated-note"),
    portfolioUrl: document.getElementById("cv-portfolio-url")
  };

  function storageKey(lang) {
    return "portfolio_cv_draft_v2_" + lang;
  }

  function hasSavedDraft(lang) {
    try {
      return Boolean(localStorage.getItem(storageKey(lang)));
    } catch (e) {
      return false;
    }
  }

  function buildDefaultCvData(lang) {
    const p = config.profile;
    const pLoc = p[lang];
    const roleVal =
      (lang === "en" ? p.cvRoleEn : p.cvRoleVi) || pLoc.role || "";
    const summaryVal = pLoc.cvSummary || (pLoc.aboutParagraphs || []).join(" ");
    return {
      name: lang === "en" ? p.fullNameEn || p.brandName : p.fullNameVi || p.brandName,
      role: roleVal,
      contacts: [p.phone, p.email, p.website].filter(Boolean),
      summary: summaryVal,
      experience: (config.experience || []).map(function (exp) {
        const loc = exp[lang];
        return {
          role: loc.role || "",
          company: loc.company || "",
          period: lang === "en" && exp.periodEn ? exp.periodEn : exp.period || "",
          summary: loc.summary || "",
          bullets: (loc.bullets || []).slice()
        };
      }),
      projects: (config.projects || []).slice(0, 3).map(function (proj) {
        const loc = proj[lang];
        return {
          title: loc.title || "",
          meta: proj.year + " · " + (proj.tags || []).slice(0, 3).join(", "),
          summary: loc.summary || "",
          bullets: (loc.highlights || []).slice(0, 2)
        };
      }),
      skills: (config.capabilities || []).map(function (cap) {
        return {
          title: cap[lang].title || "",
          list: (cap.skills || []).join(" · ")
        };
      }),
      tools: (config.cvTools || []).map(function (t) {
        return {
          code: t.code,
          name: t.name,
          level: t.level,
          color: t.color,
          ink: t.ink
        };
      }),
      education: (config.education || []).map(function (edu) {
        const loc = edu[lang];
        return {
          degree: loc.degree || "",
          period: lang === "en" && edu.periodEn ? edu.periodEn : edu.period || "",
          detail: loc.school + " — " + loc.detail
        };
      }),
      footerUrl: p.website || p.email || ""
    };
  }

  function loadCvData(lang) {
    try {
      const raw = localStorage.getItem(storageKey(lang));
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object" && Array.isArray(parsed.experience)) {
          return parsed;
        }
      }
    } catch (e) {}
    return buildDefaultCvData(lang);
  }

  function scheduleSave(immediate) {
    clearTimeout(saveTimer);
    const delay = immediate ? 0 : 250;
    saveTimer = setTimeout(function () {
      try {
        localStorage.setItem(storageKey(currentLang), JSON.stringify(cvData));
      } catch (e) {}
      updateToolbarState();
      showSavedPulse();
    }, delay);
  }

  function showSavedPulse() {
    if (!els.saveStatus) return;
    clearTimeout(statusHideTimer);
    els.saveStatus.textContent = "✓ " + editorUi[currentLang].savedStatus;
    statusHideTimer = setTimeout(function () {
      els.saveStatus.textContent = "";
    }, 2200);
  }

  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined && text !== null) el.textContent = text;
    return el;
  }

  function makeEditable(node, onChange, singleLine) {
    node.contentEditable = isEditing ? "true" : "false";
    if (!isEditing) return;

    node.spellcheck = false;
    node.addEventListener("input", function () {
      onChange(node.textContent.replace(/\u00a0/g, " ").trim());
      scheduleSave(false);
    });
    node.addEventListener("paste", function (e) {
      e.preventDefault();
      const plain = (e.clipboardData || window.clipboardData).getData("text/plain");
      const clean = singleLine ? plain.replace(/\r?\n/g, " ") : plain;
      document.execCommand("insertText", false, clean);
    });
    if (singleLine) {
      node.addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
          e.preventDefault();
          node.blur();
        }
      });
    }
  }

  function createDeleteButton(onClick) {
    const btn = createEl("button", "cv-inline-del", "×");
    btn.type = "button";
    btn.setAttribute("aria-label", editorUi[currentLang].deleteLabel);
    btn.addEventListener("click", onClick);
    return btn;
  }

  function sha256Fallback(ascii) {
    function rightRotate(value, amount) {
      return (value >>> amount) | (value << (32 - amount));
    }
    const maxWord = Math.pow(2, 32);
    const words = [];
    const utf8 = unescape(encodeURIComponent(ascii));
    const bitLength = utf8.length * 8;
    const hash = [];
    const k = [];
    let primeCounter = 0;
    const isComposite = {};

    for (let candidate = 2; primeCounter < 64; candidate++) {
      if (!isComposite[candidate]) {
        for (let i = 0; i < 313; i += candidate) isComposite[i] = candidate;
        hash[primeCounter] = (Math.pow(candidate, 0.5) * maxWord) | 0;
        k[primeCounter++] = (Math.pow(candidate, 1 / 3) * maxWord) | 0;
      }
    }

    let msg = utf8 + "\x80";
    while ((msg.length % 64) - 56) msg += "\x00";
    for (let i = 0; i < msg.length; i++) {
      const j = msg.charCodeAt(i);
      words[i >> 2] |= j << (((3 - i) % 4) * 8);
    }
    words[words.length] = (bitLength / maxWord) | 0;
    words[words.length] = bitLength;

    for (let j = 0; j < words.length; ) {
      const w = words.slice(j, (j += 16));
      const oldHash = hash.slice(0, 8);
      for (let i = 0; i < 64; i++) {
        const w15 = w[i - 15];
        const w2 = w[i - 2];
        const a = hash[0];
        const e = hash[4];
        const temp1 =
          hash[7] +
          (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) +
          ((e & hash[5]) ^ (~e & hash[6])) +
          k[i] +
          (w[i] =
            i < 16
              ? w[i]
              : (w[i - 16] +
                  (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) +
                  w[i - 7] +
                  (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))) |
                0);
        const temp2 =
          (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) +
          ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
        hash.unshift((temp1 + temp2) | 0);
        hash[4] = (hash[4] + temp1) | 0;
        hash.length = 8;
      }
      for (let i = 0; i < 8; i++) {
        hash[i] = (hash[i] + oldHash[i]) | 0;
      }
    }

    let result = "";
    for (let i = 0; i < 8; i++) {
      for (let j = 3; j + 1; j--) {
        const b = (hash[i] >> (j * 8)) & 255;
        result += (b < 16 ? "0" : "") + b.toString(16);
      }
    }
    return result;
  }

  function hashPin(pin) {
    const payload = OWNER_SALT + pin;
    if (window.crypto && window.crypto.subtle && typeof TextEncoder !== "undefined") {
      return window.crypto.subtle
        .digest("SHA-256", new TextEncoder().encode(payload))
        .then(function (buf) {
          return Array.prototype.map
            .call(new Uint8Array(buf), function (b) {
              return (b < 16 ? "0" : "") + b.toString(16);
            })
            .join("");
        })
        .catch(function () {
          return sha256Fallback(payload);
        });
    }
    return Promise.resolve(sha256Fallback(payload));
  }

  function openAuthModal() {
    if (!els.authModal) return;
    const eUi = editorUi[currentLang];
    els.authTitle.textContent = eUi.authTitle;
    els.authDesc.textContent = eUi.authDesc;
    els.authInput.placeholder = eUi.authPlaceholder;
    els.authCancel.textContent = eUi.authCancel;
    els.authSubmit.textContent = eUi.authSubmit;
    els.authError.hidden = true;
    els.authInput.value = "";
    els.authModal.hidden = false;
    setTimeout(function () {
      els.authInput.focus();
    }, 20);
  }

  function closeAuthModal() {
    if (!els.authModal) return;
    els.authModal.hidden = true;
    els.authError.hidden = true;
    els.authInput.value = "";
  }

  function lockOwnerMode() {
    isOwnerUnlocked = false;
    isEditing = false;
    try {
      sessionStorage.removeItem(OWNER_SESSION_KEY);
    } catch (e) {}
    renderCV();
  }

  function updateToolbarState() {
    const ui = config.ui[currentLang].cv;
    const eUi = editorUi[currentLang];
    const hasCustom = hasSavedDraft(currentLang);

    if (!isOwnerUnlocked) {
      isEditing = false;
    }

    els.body.classList.toggle("is-editing", isOwnerUnlocked && isEditing);
    els.editBtn.hidden = !isOwnerUnlocked;
    els.editBtn.classList.toggle("is-active", isOwnerUnlocked && isEditing);
    els.editBtn.setAttribute("aria-pressed", String(isOwnerUnlocked && isEditing));
    els.editBtn.textContent = isEditing ? eUi.editDone : eUi.editStart;

    els.editBanner.hidden = !(isOwnerUnlocked && isEditing);
    els.editHint.textContent = eUi.editHint;

    els.exportBtn.textContent = eUi.exportBtn;
    els.exportBtn.hidden = !isOwnerUnlocked;

    els.resetBtn.textContent = eUi.resetBtn;
    els.resetBtn.hidden = !(isOwnerUnlocked && hasCustom);

    if (els.lockBtn) {
      els.lockBtn.textContent = eUi.lockBtn;
      els.lockBtn.hidden = !isOwnerUnlocked;
    }

    els.addContact.textContent = eUi.addContact;
    els.addExperience.textContent = eUi.addExperience;
    els.addProject.textContent = eUi.addProject;
    els.addSkill.textContent = eUi.addSkill;
    els.addEducation.textContent = eUi.addEducation;

    els.updatedNote.textContent = hasCustom ? eUi.customNote : ui.updatedLabel;
  }

  function renderCV() {
    const lang = currentLang;
    const ui = config.ui[lang].cv;
    const eUi = editorUi[lang];

    els.html.setAttribute("lang", lang);
    document.title = "CV — " + (cvData.name || "Tường Media");

    els.backLink.textContent = ui.backLabel;
    els.printBtn.textContent = ui.printLabel;
    els.langButtons.forEach(function (btn) {
      const active = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    // Replace top editable text nodes cleanly so listeners don't stack
    const nameClone = els.name.cloneNode(false);
    nameClone.textContent = cvData.name;
    els.name.parentNode.replaceChild(nameClone, els.name);
    els.name = nameClone;
    makeEditable(els.name, function (v) {
      cvData.name = v;
      document.title = "CV — " + (v || "Tường Media");
    }, true);

    const roleClone = els.role.cloneNode(false);
    roleClone.textContent = cvData.role;
    els.role.parentNode.replaceChild(roleClone, els.role);
    els.role = roleClone;
    makeEditable(els.role, function (v) {
      cvData.role = v;
    }, true);

    const summaryClone = els.summary.cloneNode(false);
    summaryClone.textContent = cvData.summary;
    els.summary.parentNode.replaceChild(summaryClone, els.summary);
    els.summary = summaryClone;
    makeEditable(els.summary, function (v) {
      cvData.summary = v;
    }, false);

    const urlClone = els.portfolioUrl.cloneNode(false);
    urlClone.textContent = cvData.footerUrl;
    els.portfolioUrl.parentNode.replaceChild(urlClone, els.portfolioUrl);
    els.portfolioUrl = urlClone;
    makeEditable(els.portfolioUrl, function (v) {
      cvData.footerUrl = v;
    }, true);

    // Contacts
    els.contactList.textContent = "";
    cvData.contacts.forEach(function (val, idx) {
      const li = createEl("li", "cv-contact-item");
      const span = createEl("span", null, val);
      makeEditable(span, function (v) {
        cvData.contacts[idx] = v;
      }, true);
      li.appendChild(span);
      li.appendChild(
        createDeleteButton(function () {
          cvData.contacts.splice(idx, 1);
          scheduleSave(true);
          renderCV();
        })
      );
      els.contactList.appendChild(li);
    });

    els.summaryHeading.textContent = ui.summaryHeading;

    // Experience
    els.experienceHeading.textContent = ui.experienceHeading;
    els.experienceList.textContent = "";
    cvData.experience.forEach(function (exp, idx) {
      const item = createEl("div", "cv-item");

      const head = createEl("div", "cv-item-head");
      const titleWrap = createEl("div", "cv-item-title-wrap");

      const roleEl = createEl("h3", "cv-item-title", exp.role);
      makeEditable(roleEl, function (v) {
        exp.role = v;
      }, true);

      const sep = createEl("span", "cv-item-org", "—");
      const compEl = createEl("span", "cv-item-org", exp.company);
      makeEditable(compEl, function (v) {
        exp.company = v;
      }, true);

      titleWrap.appendChild(roleEl);
      titleWrap.appendChild(sep);
      titleWrap.appendChild(compEl);

      const rightActions = createEl("div", "cv-item-actions");
      const periodEl = createEl("span", "cv-item-period", exp.period);
      makeEditable(periodEl, function (v) {
        exp.period = v;
      }, true);
      rightActions.appendChild(periodEl);
      rightActions.appendChild(
        createDeleteButton(function () {
          cvData.experience.splice(idx, 1);
          scheduleSave(true);
          renderCV();
        })
      );

      head.appendChild(titleWrap);
      head.appendChild(rightActions);
      item.appendChild(head);

      const descEl = createEl("p", "cv-item-desc", exp.summary);
      makeEditable(descEl, function (v) {
        exp.summary = v;
      }, false);
      item.appendChild(descEl);

      const ul = createEl("ul", "cv-bullets");
      (exp.bullets || []).forEach(function (b, bIdx) {
        const li = createEl("li", "cv-bullet-row");
        const span = createEl("span", "cv-bullet-text", b);
        makeEditable(span, function (v) {
          exp.bullets[bIdx] = v;
        }, false);
        li.appendChild(span);
        li.appendChild(
          createDeleteButton(function () {
            exp.bullets.splice(bIdx, 1);
            scheduleSave(true);
            renderCV();
          })
        );
        ul.appendChild(li);
      });
      item.appendChild(ul);

      const addBulletBtn = createEl("button", "cv-inline-add-bullet", eUi.addBullet);
      addBulletBtn.type = "button";
      addBulletBtn.addEventListener("click", function () {
        exp.bullets = exp.bullets || [];
        exp.bullets.push(eUi.defaults.expBullet);
        scheduleSave(true);
        renderCV();
      });
      item.appendChild(addBulletBtn);

      els.experienceList.appendChild(item);
    });

    // Projects
    els.projectsHeading.textContent = ui.projectsHeading;
    els.projectsList.textContent = "";
    cvData.projects.forEach(function (proj, idx) {
      const item = createEl("div", "cv-item");

      const head = createEl("div", "cv-item-head");
      const titleEl = createEl("h3", "cv-item-title", proj.title);
      makeEditable(titleEl, function (v) {
        proj.title = v;
      }, true);

      const rightActions = createEl("div", "cv-item-actions");
      const metaEl = createEl("span", "cv-item-period", proj.meta);
      makeEditable(metaEl, function (v) {
        proj.meta = v;
      }, true);
      rightActions.appendChild(metaEl);
      rightActions.appendChild(
        createDeleteButton(function () {
          cvData.projects.splice(idx, 1);
          scheduleSave(true);
          renderCV();
        })
      );

      head.appendChild(titleEl);
      head.appendChild(rightActions);
      item.appendChild(head);

      const descEl = createEl("p", "cv-item-desc", proj.summary);
      makeEditable(descEl, function (v) {
        proj.summary = v;
      }, false);
      item.appendChild(descEl);

      const ul = createEl("ul", "cv-bullets");
      (proj.bullets || []).forEach(function (h, hIdx) {
        const li = createEl("li", "cv-bullet-row");
        const span = createEl("span", "cv-bullet-text", h);
        makeEditable(span, function (v) {
          proj.bullets[hIdx] = v;
        }, false);
        li.appendChild(span);
        li.appendChild(
          createDeleteButton(function () {
            proj.bullets.splice(hIdx, 1);
            scheduleSave(true);
            renderCV();
          })
        );
        ul.appendChild(li);
      });
      item.appendChild(ul);

      const addBulletBtn = createEl("button", "cv-inline-add-bullet", eUi.addBullet);
      addBulletBtn.type = "button";
      addBulletBtn.addEventListener("click", function () {
        proj.bullets = proj.bullets || [];
        proj.bullets.push(eUi.defaults.projBullet);
        scheduleSave(true);
        renderCV();
      });
      item.appendChild(addBulletBtn);

      els.projectsList.appendChild(item);
    });

    // Skills
    els.skillsHeading.textContent = ui.skillsHeading;
    els.skillsList.textContent = "";
    cvData.skills.forEach(function (cap, idx) {
      const group = createEl("div", "cv-skill-group");
      const head = createEl("div", "cv-item-head");
      const titleEl = createEl("strong", null, cap.title);
      makeEditable(titleEl, function (v) {
        cap.title = v;
      }, true);
      head.appendChild(titleEl);
      head.appendChild(
        createDeleteButton(function () {
          cvData.skills.splice(idx, 1);
          scheduleSave(true);
          renderCV();
        })
      );
      group.appendChild(head);

      const listEl = createEl("span", null, cap.list);
      makeEditable(listEl, function (v) {
        cap.list = v;
      }, false);
      group.appendChild(listEl);

      els.skillsList.appendChild(group);
    });

    // Tools proficiency bars (Ai, Ae, CapCut, Lr, Ps)
    if (els.toolsList) {
      els.toolsList.textContent = "";
      const tools = cvData.tools && cvData.tools.length ? cvData.tools : config.cvTools || [];
      if (tools.length) {
        els.toolsList.appendChild(
          createEl("strong", "cv-tools-heading", lang === "en" ? "Software & Tools" : "Phần mềm & Công cụ")
        );
        const grid = createEl("div", "cv-tools-grid");
        tools.forEach(function (tool) {
          const row = createEl("div", "cv-tool-row");
          const badge = createEl("span", "cv-tool-badge", tool.code);
          badge.style.background = tool.color || "#09090b";
          badge.style.color = tool.ink || "#ffffff";
          badge.title = tool.name;

          const barWrap = createEl("div", "cv-tool-bar-wrap");
          barWrap.appendChild(createEl("span", "cv-tool-name", tool.name));
          const track = createEl("div", "cv-tool-track");
          const fill = createEl("span", "cv-tool-fill");
          fill.style.width = Math.max(10, Math.min(100, Number(tool.level) || 60)) + "%";
          track.appendChild(fill);
          barWrap.appendChild(track);

          row.appendChild(badge);
          row.appendChild(barWrap);
          grid.appendChild(row);
        });
        els.toolsList.appendChild(grid);
      }
    }

    // Education
    els.educationHeading.textContent = ui.educationHeading;
    els.educationList.textContent = "";
    cvData.education.forEach(function (edu, idx) {
      const item = createEl("div", "cv-item");
      const head = createEl("div", "cv-item-head");

      const degEl = createEl("h3", "cv-item-title", edu.degree);
      makeEditable(degEl, function (v) {
        edu.degree = v;
      }, true);

      const rightActions = createEl("div", "cv-item-actions");
      const periodEl = createEl("span", "cv-item-period", edu.period);
      makeEditable(periodEl, function (v) {
        edu.period = v;
      }, true);
      rightActions.appendChild(periodEl);
      rightActions.appendChild(
        createDeleteButton(function () {
          cvData.education.splice(idx, 1);
          scheduleSave(true);
          renderCV();
        })
      );

      head.appendChild(degEl);
      head.appendChild(rightActions);
      item.appendChild(head);

      const detailEl = createEl("p", "cv-item-desc", edu.detail);
      makeEditable(detailEl, function (v) {
        edu.detail = v;
      }, false);
      item.appendChild(detailEl);

      els.educationList.appendChild(item);
    });

    updateToolbarState();
  }

  // Toolbar Actions (Owner-only gated)
  els.editBtn.addEventListener("click", function () {
    if (!isOwnerUnlocked) {
      openAuthModal();
      return;
    }
    isEditing = !isEditing;
    renderCV();
  });

  if (els.lockBtn) {
    els.lockBtn.addEventListener("click", lockOwnerMode);
  }

  els.resetBtn.addEventListener("click", function () {
    if (!isOwnerUnlocked) return;
    if (!window.confirm(editorUi[currentLang].resetConfirm)) return;
    try {
      localStorage.removeItem(storageKey(currentLang));
    } catch (e) {}
    cvData = buildDefaultCvData(currentLang);
    renderCV();
  });

  els.exportBtn.addEventListener("click", function () {
    if (!isOwnerUnlocked) return;
    const blob = new Blob([JSON.stringify(cvData, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "cv-tuongmedia-" + currentLang + ".json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  });

  // Owner Auth Modal events
  if (els.authForm) {
    els.authForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const entered = els.authInput.value.trim();
      if (!entered) return;
      hashPin(entered).then(function (digest) {
        if (digest === OWNER_PIN_HASH) {
          isOwnerUnlocked = true;
          isEditing = true;
          try {
            sessionStorage.setItem(OWNER_SESSION_KEY, "1");
          } catch (err) {}
          closeAuthModal();
          renderCV();
          try {
            if (window.location.search.indexOf("admin=") !== -1 && window.history.replaceState) {
              window.history.replaceState({}, document.title, window.location.pathname);
            }
          } catch (err) {}
        } else {
          els.authError.textContent = editorUi[currentLang].authWrong;
          els.authError.hidden = false;
          els.authInput.select();
        }
      });
    });
  }

  if (els.authClose) els.authClose.addEventListener("click", closeAuthModal);
  if (els.authCancel) els.authCancel.addEventListener("click", closeAuthModal);
  if (els.authModal) {
    els.authModal.addEventListener("click", function (e) {
      if (e.target === els.authModal) closeAuthModal();
    });
  }

  // Secret owner keyboard shortcut: Ctrl + Shift + E
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && els.authModal && !els.authModal.hidden) {
      closeAuthModal();
      return;
    }
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === "e") {
      e.preventDefault();
      if (isOwnerUnlocked) {
        isEditing = !isEditing;
        renderCV();
      } else {
        openAuthModal();
      }
    }
  });

  // Add item buttons (owner-only gated)
  els.addContact.addEventListener("click", function () {
    if (!isOwnerUnlocked) return;
    cvData.contacts.push(editorUi[currentLang].defaults.contact);
    scheduleSave(true);
    renderCV();
  });

  els.addExperience.addEventListener("click", function () {
    if (!isOwnerUnlocked) return;
    const d = editorUi[currentLang].defaults;
    cvData.experience.unshift({
      role: d.expRole,
      company: d.expCompany,
      period: d.expPeriod,
      summary: d.expSummary,
      bullets: [d.expBullet]
    });
    scheduleSave(true);
    renderCV();
  });

  els.addProject.addEventListener("click", function () {
    if (!isOwnerUnlocked) return;
    const d = editorUi[currentLang].defaults;
    cvData.projects.push({
      title: d.projTitle,
      meta: d.projMeta,
      summary: d.projSummary,
      bullets: [d.projBullet]
    });
    scheduleSave(true);
    renderCV();
  });

  els.addSkill.addEventListener("click", function () {
    if (!isOwnerUnlocked) return;
    const d = editorUi[currentLang].defaults;
    cvData.skills.push({
      title: d.skillTitle,
      list: d.skillList
    });
    scheduleSave(true);
    renderCV();
  });

  els.addEducation.addEventListener("click", function () {
    if (!isOwnerUnlocked) return;
    const d = editorUi[currentLang].defaults;
    cvData.education.push({
      degree: d.eduDegree,
      period: d.eduPeriod,
      detail: d.eduDetail
    });
    scheduleSave(true);
    renderCV();
  });

  els.langButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const next = btn.getAttribute("data-lang");
      if (next === currentLang) return;
      currentLang = next;
      try {
        localStorage.setItem("portfolio_lang", next);
      } catch (e) {}
      cvData = loadCvData(currentLang);
      renderCV();
    });
  });

  els.printBtn.addEventListener("click", function () {
    window.print();
  });

  // Init
  cvData = loadCvData(currentLang);
  renderCV();

  // Open owner prompt automatically when visiting cv.html?admin=1
  if (!isOwnerUnlocked && /(?:^|[?&])admin=1(?:&|$)/.test(window.location.search)) {
    openAuthModal();
  }
})();
