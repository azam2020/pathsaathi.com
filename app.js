(() => {
  "use strict";

  const TARGET_EMAIL = "mobin8933033@gmail.com";
  const FORMSUBMIT_STANDARD_ENDPOINT = `https://formsubmit.co/${TARGET_EMAIL}`;
  const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${TARGET_EMAIL}`;
  const STORAGE_KEY = "pathsaathi_requests_v1";
  let lastSubmittedData = null;

  const CAUSE_CONFIG = {
    counselling: {
      label: "Guidance & Counselling",
      tag: "Confidential Care",
      title: "Guidance & Counselling Support",
      description:
        "Need someone to talk to or help navigating a personal, academic, or career challenge? Share what you are going through in your own words. We respond privately by email or phone—never sharing your story without consent.",
      checklistHeading: "What to include in your message",
      checklist: [
        "Area you need guidance on (emotional support, career, education, family)",
        "Preferred way to reach you (email, phone call, or WhatsApp/SMS)",
        "Any time window that works best for a private conversation"
      ],
      subTopicLabel: "Guidance Topic",
      subTopics: [
        "Emotional & Mental Well-being",
        "Career & Education Mentoring",
        "Family & Relationship Guidance",
        "Stress & Life Transition",
        "Other Personal Guidance"
      ],
      messageLabel: "Your Message / What You Need Guidance With",
      messagePlaceholder:
        "Share a brief summary of what you are facing, what kind of guidance would help most, and when we can reach you...",
      submitLabel: "Submit Guidance Request"
    },
    financial: {
      label: "Financial Help",
      tag: "Dignity-First Relief",
      title: "Financial Help & Emergency Assistance",
      description:
        "Facing an urgent medical expense, school/exam fee gap, or temporary household hardship? Describe the need clearly and provide your contact details so our team can follow up privately.",
      checklistHeading: "Helpful details for faster review",
      checklist: [
        "Type of support needed (medical, tuition/books, rent, groceries, utilities)",
        "Approximate amount needed and whether it is time-sensitive",
        "Brief background so we can review and verify fairly"
      ],
      subTopicLabel: "Financial Support Category",
      subTopics: [
        "Urgent Medical / Medicine Support",
        "Education / Tuition / Exam Fees",
        "Emergency Household & Food Relief",
        "Temporary Rent / Utility Assistance",
        "Other Urgent Financial Need"
      ],
      messageLabel: "Describe Your Financial Need & Urgency",
      messagePlaceholder:
        "Please explain the situation, approximate support needed, any deadline, and how we can verify and assist...",
      submitLabel: "Submit Financial Help Request"
    },
    volunteer: {
      label: "Volunteer / Support",
      tag: "Community Action",
      title: "Volunteer Your Time, Skills, or Resources",
      description:
        "Want to support others voluntarily? Whether you can mentor students, offer empathetic listening, assist with local food/book drives, or contribute funds and essential items, tell us how you would like to help.",
      checklistHeading: "Ways you can contribute",
      checklist: [
        "Skills or cause you want to support (counselling, mentoring, logistics, fundraising)",
        "Your approximate weekly or monthly availability",
        "If donating items or funds, mention what you wish to contribute"
      ],
      subTopicLabel: "How You Want to Support",
      subTopics: [
        "Volunteer Mentor / Listener",
        "Field / Community Drive Volunteer",
        "Pro-Bono Professional (Medical / Legal / Career)",
        "Financial Contribution / Sponsor a Cause",
        "Donate Books, Laptops, or Essentials"
      ],
      messageLabel: "How Would You Like to Support?",
      messagePlaceholder:
        "Tell us about your skills, availability, city (if local), or the resources you would like to contribute...",
      submitLabel: "Submit Volunteer / Support Offer"
    },
    partnership: {
      label: "Referrals & Drives",
      tag: "Outreach & Collaboration",
      title: "Refer Someone in Need or Collaborate",
      description:
        "Do you know someone without reliable internet access who needs guidance or financial relief, or represent a school, clinic, or community group wishing to organize a drive? Share details here.",
      checklistHeading: "Include for referrals or drives",
      checklist: [
        "Whether you are referring an individual or proposing a community drive",
        "Contact details for follow-up (with the referred person’s permission)",
        "Location and type of support or workshop needed"
      ],
      subTopicLabel: "Referral / Collaboration Type",
      subTopics: [
        "Refer an Individual in Need",
        "Host a Wellness / Career Workshop",
        "Institutional / Community Sponsorship",
        "Local Aid Drive Collaboration"
      ],
      messageLabel: "Referral or Collaboration Details",
      messagePlaceholder:
        "Describe the person you are referring (with their consent) or the community initiative you would like to build together...",
      submitLabel: "Submit Referral / Drive Request"
    }
  };

  // DOM Elements
  const tabButtons = document.querySelectorAll(".tab-btn[data-cause]");
  const quickTriggers = document.querySelectorAll("[data-select-cause]");
  const causeInput = document.getElementById("causeInput");

  const detailTag = document.getElementById("detailTag");
  const detailTitle = document.getElementById("detailTitle");
  const detailDescription = document.getElementById("detailDescription");
  const detailExpectHeading = document.getElementById("detailExpectHeading");
  const detailChecklist = document.getElementById("detailChecklist");
  const directEmailLink = document.getElementById("directEmailLink");

  const subTopicLabel = document.getElementById("subTopicLabel");
  const subTopicSelect = document.getElementById("subTopic");
  const messageLabel = document.getElementById("messageLabel");
  const messageText = document.getElementById("messageText");
  const submitBtn = document.getElementById("submitBtn");

  const form = document.getElementById("ngoSupportForm");
  const resetFormBtn = document.getElementById("resetFormBtn");
  const confirmationCard = document.getElementById("confirmationCard");
  const confirmBadge = document.getElementById("confirmBadge");
  const confirmRef = document.getElementById("confirmRef");
  const confirmName = document.getElementById("confirmName");
  const confirmDeliveryMessage = document.getElementById("confirmDeliveryMessage");
  const confirmRecipient = document.getElementById("confirmRecipient");
  const mailPreview = document.getElementById("mailPreview");
  const directPostBtn = document.getElementById("directPostBtn");
  const gmailActionBtn = document.getElementById("gmailActionBtn");
  const mailtoActionBtn = document.getElementById("mailtoActionBtn");
  const copyPayloadBtn = document.getElementById("copyPayloadBtn");
  const newRequestBtn = document.getElementById("newRequestBtn");
  const copyStatus = document.getElementById("copyStatus");

  const navToggle = document.getElementById("navToggle");
  const mainNav = document.getElementById("mainNav");

  const savedCountEl = document.getElementById("savedCount");
  const openHistoryBtn = document.getElementById("openHistoryBtn");
  const historyModal = document.getElementById("historyModal");
  const historyList = document.getElementById("historyList");
  const closeHistoryBtn = document.getElementById("closeHistoryBtn");
  const closeHistoryBtn2 = document.getElementById("closeHistoryBtn2");
  const clearHistoryBtn = document.getElementById("clearHistoryBtn");

  const yearSpan = document.getElementById("yearSpan");
  if (yearSpan) {
    yearSpan.textContent = String(new Date().getFullYear());
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function selectCause(causeKey, focusForm = false) {
    const cfg = CAUSE_CONFIG[causeKey];
    if (!cfg) return;

    causeInput.value = causeKey;

    tabButtons.forEach((btn) => {
      const isMatch = btn.dataset.cause === causeKey;
      btn.classList.toggle("active", isMatch);
      btn.setAttribute("aria-selected", String(isMatch));
    });

    detailTag.textContent = cfg.tag;
    detailTitle.textContent = cfg.title;
    detailDescription.textContent = cfg.description;
    detailExpectHeading.textContent = cfg.checklistHeading;

    detailChecklist.innerHTML = "";
    cfg.checklist.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      detailChecklist.appendChild(li);
    });

    directEmailLink.textContent = TARGET_EMAIL;
    directEmailLink.href = `mailto:${TARGET_EMAIL}`;

    subTopicLabel.innerHTML = `${escapeHtml(cfg.subTopicLabel)} <span class="req">*</span>`;
    subTopicSelect.innerHTML = "";
    cfg.subTopics.forEach((topic) => {
      const opt = document.createElement("option");
      opt.value = topic;
      opt.textContent = topic;
      subTopicSelect.appendChild(opt);
    });

    messageLabel.innerHTML = `${escapeHtml(cfg.messageLabel)} <span class="req">*</span>`;
    messageText.placeholder = cfg.messagePlaceholder;
    submitBtn.textContent = cfg.submitLabel;

    if (!confirmationCard.hidden) {
      confirmationCard.hidden = true;
      form.hidden = false;
    }

    if (focusForm) {
      const desk = document.getElementById("support-desk");
      desk.scrollIntoView({ behavior: "smooth", block: "start" });
      setTimeout(() => {
        document.getElementById("fullName").focus({ preventScroll: true });
      }, 350);
    }
  }

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => selectCause(btn.dataset.cause, false));
  });

  quickTriggers.forEach((el) => {
    el.addEventListener("click", (e) => {
      if (el.tagName === "A") {
        e.preventDefault();
      }
      selectCause(el.dataset.selectCause, true);
    });
  });

  // Mobile nav
  navToggle.addEventListener("click", () => {
    const expanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!expanded));
    mainNav.classList.toggle("open");
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Form validation
  function setFieldError(fieldId, errorMsg) {
    const field = document.getElementById(fieldId);
    const errorEl = document.getElementById(`${fieldId}Error`);
    if (field && field.type !== "checkbox") {
      field.classList.toggle("invalid", Boolean(errorMsg));
    }
    if (errorEl) {
      errorEl.textContent = errorMsg || "";
    }
  }

  function clearAllErrors() {
    ["fullName", "contactNumber", "emailAddress", "messageText", "consentBox"].forEach((id) =>
      setFieldError(id, "")
    );
  }

  function validateForm() {
    clearAllErrors();
    let valid = true;

    const fullName = document.getElementById("fullName").value.trim();
    const contactNumber = document.getElementById("contactNumber").value.trim();
    const emailAddress = document.getElementById("emailAddress").value.trim();
    const message = messageText.value.trim();
    const consent = document.getElementById("consentBox").checked;

    if (fullName.length < 2) {
      setFieldError("fullName", "Please enter your full name (at least 2 characters).");
      valid = false;
    }

    const digitsOnly = contactNumber.replace(/\D/g, "");
    if (digitsOnly.length < 7 || digitsOnly.length > 15) {
      setFieldError("contactNumber", "Please enter a valid contact number (7 to 15 digits).");
      valid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailAddress)) {
      setFieldError("emailAddress", "Please enter a valid email address.");
      valid = false;
    }

    if (message.length < 15) {
      setFieldError("messageText", "Please provide a brief description (at least 15 characters).");
      valid = false;
    }

    if (!consent) {
      setFieldError("consentBox", "Please confirm consent so our team can review and respond.");
      valid = false;
    }

    return valid;
  }

  function buildMailPayload(entry) {
    const subject = `[PathSaathi - ${entry.causeLabel}] ${entry.subTopic} — ${entry.fullName} (${entry.ref})`;
    const bodyLines = [
      `Reference ID: ${entry.ref}`,
      `Cause: ${entry.causeLabel}`,
      `Topic / Category: ${entry.subTopic}`,
      `Submitted At: ${entry.createdAt}`,
      "",
      "--- Contact Details ---",
      `Name: ${entry.fullName}`,
      `Contact Number: ${entry.contactNumber}`,
      `Email: ${entry.emailAddress}`,
      `Preferred Reply Method: ${entry.preferredContact}`,
      `City / Region: ${entry.cityLocation || "Not specified"}`,
      "",
      "--- Message ---",
      entry.message
    ];
    const body = bodyLines.join("\n");
    const encodedTo = encodeURIComponent(TARGET_EMAIL);
    const encodedSub = encodeURIComponent(subject);
    const encodedBody = encodeURIComponent(body);

    return {
      subject,
      body,
      mailtoUrl: `mailto:${encodedTo}?subject=${encodedSub}&body=${encodedBody}`,
      gmailUrl: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodedTo}&su=${encodedSub}&body=${encodedBody}`
    };
  }

  function loadHistory() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveHistory(items) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors cleanly
    }
    updateSavedCount();
  }

  function updateSavedCount() {
    const items = loadHistory();
    savedCountEl.textContent = String(items.length);
  }

  function renderHistoryModal() {
    const items = loadHistory();
    if (!items.length) {
      historyList.innerHTML = `<p class="modal-sub">No saved requests in this browser yet.</p>`;
      return;
    }

    historyList.innerHTML = items
      .map((item) => {
        const mail = buildMailPayload(item);
        return `
          <div class="history-item">
            <div class="history-item-top">
              <strong>${escapeHtml(item.causeLabel)} &bull; ${escapeHtml(item.ref)}</strong>
              <span>${escapeHtml(item.createdAt)}</span>
            </div>
            <div><strong>${escapeHtml(item.fullName)}</strong> (${escapeHtml(item.contactNumber)} | ${escapeHtml(item.emailAddress)})</div>
            <p>${escapeHtml(item.message)}</p>
            <div class="confirm-actions">
              <a class="btn btn-primary btn-sm" target="_blank" rel="noopener noreferrer" href="${mail.gmailUrl}">Open in Gmail</a>
              <a class="btn btn-outline btn-sm" href="${mail.mailtoUrl}">Open in Email App</a>
            </div>
          </div>
        `;
      })
      .join("");
  }

  function submitStandardPostForm(entry, subject) {
    const tempForm = document.createElement("form");
    tempForm.method = "POST";
    tempForm.action = FORMSUBMIT_STANDARD_ENDPOINT;
    tempForm.style.display = "none";

    const fields = {
      _subject: subject,
      _replyto: entry.emailAddress,
      _template: "table",
      _next: window.location.href,
      reference_id: entry.ref,
      cause: entry.causeLabel,
      topic: entry.subTopic,
      name: entry.fullName,
      contact_number: entry.contactNumber,
      email: entry.emailAddress,
      preferred_reply: entry.preferredContact,
      city_region: entry.cityLocation || "Not specified",
      message: entry.message
    };

    Object.entries(fields).forEach(([key, value]) => {
      const input = document.createElement("input");
      input.type = "hidden";
      input.name = key;
      input.value = value;
      tempForm.appendChild(input);
    });

    document.body.appendChild(tempForm);
    tempForm.submit();
  }

  async function sendViaWebRelay(entry, subject) {
    // FormSubmit AJAX requires http:// or https:// origin (such as GitHub Pages)
    if (window.location.protocol !== "http:" && window.location.protocol !== "https:") {
      return { ok: false, reason: "local-file" };
    }

    try {
      const response = await fetch(FORMSUBMIT_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          _subject: subject,
          _replyto: entry.emailAddress,
          _template: "table",
          _captcha: "false",
          reference_id: entry.ref,
          cause: entry.causeLabel,
          topic: entry.subTopic,
          name: entry.fullName,
          contact_number: entry.contactNumber,
          email: entry.emailAddress,
          preferred_reply: entry.preferredContact,
          city_region: entry.cityLocation || "Not specified",
          message: entry.message
        })
      });

      const data = await response.json().catch(() => ({}));
      if (response.ok && (data.success === "true" || data.success === true)) {
        return { ok: true };
      }
      return { ok: false, reason: data.message || "relay-rejected" };
    } catch {
      return { ok: false, reason: "network-error" };
    }
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const causeKey = causeInput.value;
    const cfg = CAUSE_CONFIG[causeKey] || CAUSE_CONFIG.counselling;
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const ref = `PS-${new Date().getFullYear()}-${randomCode}`;

    const entry = {
      ref,
      causeKey,
      causeLabel: cfg.label,
      recipient: TARGET_EMAIL,
      fullName: document.getElementById("fullName").value.trim(),
      contactNumber: document.getElementById("contactNumber").value.trim(),
      emailAddress: document.getElementById("emailAddress").value.trim(),
      subTopic: subTopicSelect.value,
      preferredContact: document.getElementById("preferredContact").value,
      cityLocation: document.getElementById("cityLocation").value.trim(),
      message: messageText.value.trim(),
      createdAt: new Date().toLocaleString()
    };

    const existing = loadHistory();
    existing.unshift(entry);
    saveHistory(existing.slice(0, 25));

    const mail = buildMailPayload(entry);
    lastSubmittedData = { entry, subject: mail.subject };

    // Show immediate progress state
    submitBtn.disabled = true;
    directPostBtn.hidden = true;
    confirmBadge.className = "confirm-badge pending";
    confirmBadge.textContent = "Sending Request...";
    confirmRef.textContent = entry.ref;
    confirmName.textContent = entry.fullName;
    if (confirmRecipient) {
      confirmRecipient.textContent = TARGET_EMAIL;
    }
    confirmDeliveryMessage.innerHTML = `Submitting your details to <strong>${escapeHtml(TARGET_EMAIL)}</strong>...`;
    mailPreview.textContent = `To: ${TARGET_EMAIL}\nSubject: ${mail.subject}\n\n${mail.body}`;
    gmailActionBtn.href = mail.gmailUrl;
    mailtoActionBtn.href = mail.mailtoUrl;
    copyStatus.textContent = "";

    form.hidden = true;
    confirmationCard.hidden = false;
    confirmationCard.scrollIntoView({ behavior: "smooth", block: "nearest" });

    const result = await sendViaWebRelay(entry, mail.subject);
    submitBtn.disabled = false;

    if (result.ok) {
      confirmBadge.className = "confirm-badge";
      confirmBadge.textContent = "Submitted to Inbox";
      confirmDeliveryMessage.innerHTML =
        `Your request has been sent directly to <strong>${escapeHtml(TARGET_EMAIL)}</strong> and saved in this browser.`;
    } else if (result.reason === "local-file") {
      confirmBadge.className = "confirm-badge fallback";
      confirmBadge.textContent = "Saved Locally — Choose Send Option";
      confirmDeliveryMessage.innerHTML =
        `You are viewing this file locally from your computer (<code>file://</code>), so automatic web email relay is paused until hosted on GitHub Pages (<code>https://</code>). ` +
        `Click <strong>Send via Gmail (Web)</strong> or <strong>Send via Email App</strong> below to send directly to <strong>${escapeHtml(TARGET_EMAIL)}</strong>.`;
    } else {
      directPostBtn.hidden = false;
      confirmBadge.className = "confirm-badge fallback";
      confirmBadge.textContent = "One-Time Activation Needed";
      confirmDeliveryMessage.innerHTML =
        `Direct background delivery to <strong>${escapeHtml(TARGET_EMAIL)}</strong> needs a <strong>one-time FormSubmit activation</strong> (or was blocked by browser/network). ` +
        `Click <strong>Send Directly &amp; Activate Auto-Email</strong> below once—then check <strong>${escapeHtml(TARGET_EMAIL)}</strong> to click "Activate Form". After that, all future submissions send automatically on Submit.`;
    }
  });

  directPostBtn.addEventListener("click", () => {
    if (lastSubmittedData) {
      submitStandardPostForm(lastSubmittedData.entry, lastSubmittedData.subject);
    }
  });

  resetFormBtn.addEventListener("click", () => {
    form.reset();
    clearAllErrors();
  });

  newRequestBtn.addEventListener("click", () => {
    form.reset();
    clearAllErrors();
    confirmationCard.hidden = true;
    form.hidden = false;
  });

  copyPayloadBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(mailPreview.textContent);
      copyStatus.textContent = "Formatted message copied to clipboard.";
    } catch {
      copyStatus.textContent = "Could not access clipboard automatically—please select and copy the text above.";
    }
  });

  // Modal controls
  function openModal() {
    renderHistoryModal();
    historyModal.hidden = false;
  }

  function closeModal() {
    historyModal.hidden = true;
  }

  openHistoryBtn.addEventListener("click", openModal);
  closeHistoryBtn.addEventListener("click", closeModal);
  closeHistoryBtn2.addEventListener("click", closeModal);
  historyModal.addEventListener("click", (e) => {
    if (e.target === historyModal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !historyModal.hidden) closeModal();
  });

  clearHistoryBtn.addEventListener("click", () => {
    saveHistory([]);
    renderHistoryModal();
  });

  // Initialize
  selectCause("counselling", false);
  updateSavedCount();
})();
