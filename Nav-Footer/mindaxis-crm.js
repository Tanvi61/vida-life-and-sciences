/**
 * MindAxis CRM Central Integration for Vida Life Sciences
 * Handles:
 *  - Central API configuration & validation
 *  - Reusable enquiry message builder (key-value formatting for extra fields)
 *  - Contact form submission exclusively to POST /api/website-enquiries
 *  - Responsive WhatsApp enquiry modal integrated with POST /api/whatsapp-enquiries
 *  - Non-blocking click interaction tracking to POST /api/website-interactions
 */
(function (window, document) {
  "use strict";

  if (window.__vlsMindAxisCrmInitialized) {
    return;
  }
  window.__vlsMindAxisCrmInitialized = true;

  // =========================================================================
  // 1. CENTRAL CONFIGURATION (Edit companyCode here only if reassigned)
  // =========================================================================
  const MINDAXIS_CONFIG = Object.freeze({
    baseUrl: "https://api.mindaxissoftware.com/api",
    companyCode: "CMP#141",
    requestTimeoutMs: 15000,
    maxMessageLength: 2000,
    whatsappNumber: "919689491632",
    businessPhone: "+91 9689491632",
    businessEmail: "info@vidalife.com",
    companyName: "Vida Life Sciences",
    endpoints: Object.freeze({
      websiteEnquiries: "/website-enquiries",
      whatsappEnquiries: "/whatsapp-enquiries",
      websiteInteractions: "/website-interactions",
    }),
  });

  const INTERACTION_TYPES = Object.freeze({
    WHATSAPP: "WhatsAppClick",
    CALL: "CallClick",
    EMAIL: "EmailClick",
  });

  const SENSITIVE_FIELD_PATTERN =
    /password|passcode|captcha|token|secret|csrf|sitekey|sk_/i;

  function buildApiUrl(endpoint) {
    const base = String(MINDAXIS_CONFIG.baseUrl || "").replace(/\/+$/, "");
    const path = String(endpoint || "").replace(/^\/+/, "");
    return `${base}/${path}`;
  }

  function assertValidCompanyCode() {
    const code = String(MINDAXIS_CONFIG.companyCode || "").trim();
    if (!code || code === "COMPANY_CODE_PLACEHOLDER") {
      throw new Error(
        "MindAxis CRM companyCode is not configured with an assigned company code."
      );
    }
    return code;
  }

  // =========================================================================
  // 2. REUSABLE MESSAGE BUILDER UTILITY
  // =========================================================================
  function formatFieldValue(rawValue) {
    if (rawValue === undefined || rawValue === null) return "";
    if (typeof rawValue === "boolean") return rawValue ? "Yes" : "No";
    if (typeof rawValue === "number") {
      return Number.isNaN(rawValue) ? "" : String(rawValue);
    }
    if (Array.isArray(rawValue)) {
      const cleaned = rawValue
        .map((item) => formatFieldValue(item))
        .filter(Boolean);
      return cleaned.join(", ");
    }
    return String(rawValue).trim();
  }

  /**
   * Builds a readable message string from a primary message and extra fields.
   * Returns { ok: true, message } or { ok: false, error }.
   */
  function buildEnquiryMessage(options) {
    const opts = options || {};
    const primaryLabel = String(opts.primaryLabel || "Message").trim();
    const primaryValue = formatFieldValue(opts.primaryValue);
    const extraFields = Array.isArray(opts.extraFields) ? opts.extraFields : [];
    const maxLength = Number(opts.maxLength || MINDAXIS_CONFIG.maxMessageLength);
    const fallbackDescription = String(
      opts.fallbackDescription || "Website Enquiry"
    ).trim();

    const lines = [];
    if (primaryValue) {
      lines.push(`${primaryLabel}: ${primaryValue}`);
    }

    extraFields.forEach((field) => {
      if (!field) return;
      const label = String(field.label || "").trim();
      if (!label || SENSITIVE_FIELD_PATTERN.test(label)) return;
      if (field.name && SENSITIVE_FIELD_PATTERN.test(String(field.name))) return;

      const formatted = formatFieldValue(field.value);
      if (formatted === "") return;

      lines.push(`${label}: ${formatted}`);
    });

    const finalMessage =
      lines.length > 0 ? lines.join("\n") : fallbackDescription;

    if (finalMessage.length > maxLength) {
      return {
        ok: false,
        error: `Your enquiry details exceed the maximum allowed length of ${maxLength} characters (currently ${finalMessage.length}). Please shorten your message slightly and try again.`,
      };
    }

    return { ok: true, message: finalMessage };
  }

  // =========================================================================
  // 3. API CLIENT (Fetch with timeout, JSON headers, strict error handling)
  // =========================================================================
  async function postMindAxisJson(endpoint, payload, options) {
    const opts = options || {};
    const url = buildApiUrl(endpoint);
    const timeoutMs = Number(opts.timeoutMs || MINDAXIS_CONFIG.requestTimeoutMs);

    const controller =
      typeof AbortController === "function" ? new AbortController() : null;
    const timeoutId = controller
      ? window.setTimeout(() => controller.abort(), timeoutMs)
      : null;

    try {
      const fetchOptions = {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      };

      if (opts.keepalive) {
        fetchOptions.keepalive = true;
      }
      if (controller) {
        fetchOptions.signal = controller.signal;
      }

      const response = await window.fetch(url, fetchOptions);
      const rawText = await response.text();
      let data = null;

      if (rawText) {
        try {
          data = JSON.parse(rawText);
        } catch (_) {
          data = { rawText };
        }
      }

      if (!response.ok) {
        const serverMsg =
          (data && (data.message || data.title || data.error)) ||
          `Request failed with status ${response.status}`;
        const err = new Error(serverMsg);
        err.status = response.status;
        err.data = data;
        throw err;
      }

      if (
        data &&
        typeof data === "object" &&
        (data.success === false ||
          data.isSuccess === false ||
          data.status === "error")
      ) {
        const err = new Error(
          data.message || "The CRM server declined the submission."
        );
        err.status = response.status;
        err.data = data;
        throw err;
      }

      return data || { ok: true };
    } catch (error) {
      if (error && error.name === "AbortError") {
        throw new Error(
          "The request timed out while connecting to our server. Please try again."
        );
      }
      throw error;
    } finally {
      if (timeoutId !== null) {
        window.clearTimeout(timeoutId);
      }
    }
  }

  // =========================================================================
  // 4. CONTACT FORM INTEGRATION (#contactForm -> /website-enquiries)
  // =========================================================================
  function getOrCreateFormStatusEl(form) {
    let statusEl = form.querySelector("#contactFormStatus");
    if (!statusEl) {
      statusEl = document.createElement("div");
      statusEl.id = "contactFormStatus";
      statusEl.className = "vls-crm-status";
      statusEl.setAttribute("role", "status");
      statusEl.setAttribute("aria-live", "polite");
      statusEl.hidden = true;
      form.appendChild(statusEl);
    }
    return statusEl;
  }

  function showFormStatus(el, type, text) {
    if (!el) return;
    el.textContent = text;
    el.className = `vls-crm-status vls-crm-status--${type}`;
    el.hidden = false;
  }

  function clearFormStatus(el) {
    if (!el) return;
    el.textContent = "";
    el.className = "vls-crm-status";
    el.hidden = true;
  }

  function normalizePhoneDigits(value) {
    return String(value || "").replace(/\D/g, "");
  }

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value || "").trim());
  }

  function initContactForm() {
    const contactForm = document.getElementById("contactForm");
    if (!contactForm || contactForm.dataset.mindaxisBound === "true") {
      return;
    }
    contactForm.dataset.mindaxisBound = "true";

    const statusEl = getOrCreateFormStatusEl(contactForm);
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalBtnText = submitBtn ? submitBtn.textContent : "Send Message";
    let isSubmitting = false;

    contactForm.addEventListener("submit", async function (event) {
      event.preventDefault();

      if (isSubmitting) {
        return;
      }

      clearFormStatus(statusEl);

      // Check for unsupported file inputs with attached files
      const fileInputs = Array.from(
        contactForm.querySelectorAll('input[type="file"]')
      );
      const hasAttachedFile = fileInputs.some(
        (input) => input.files && input.files.length > 0
      );
      if (hasAttachedFile) {
        showFormStatus(
          statusEl,
          "error",
          "File attachments are not supported by this form submission service. Please describe your requirements in the message box."
        );
        return;
      }

      if (typeof contactForm.reportValidity === "function" && !contactForm.reportValidity()) {
        return;
      }

      const nameInput = document.getElementById("contactName");
      const emailInput = document.getElementById("contactEmail");
      const phoneInput = document.getElementById("phoneNumber");
      const addressInput = document.getElementById("contactAddress");
      const messageInput = document.getElementById("contactMessage");

      const name = nameInput ? nameInput.value.trim() : "";
      const email = emailInput ? emailInput.value.trim() : "";
      const phoneRaw = phoneInput ? phoneInput.value.trim() : "";
      const phoneDigits = normalizePhoneDigits(phoneRaw);
      const address = addressInput ? addressInput.value.trim() : "";
      const messageText = messageInput ? messageInput.value.trim() : "";

      if (name.length < 2) {
        showFormStatus(statusEl, "error", "Please enter your full name.");
        if (nameInput) nameInput.focus();
        return;
      }

      if (!isValidEmail(email)) {
        showFormStatus(statusEl, "error", "Please enter a valid email address.");
        if (emailInput) emailInput.focus();
        return;
      }

      if (!/^[0-9]{10}$/.test(phoneDigits)) {
        showFormStatus(
          statusEl,
          "error",
          "Please enter a valid 10-digit phone number."
        );
        if (phoneInput) phoneInput.focus();
        return;
      }

      if (!address) {
        showFormStatus(statusEl, "error", "Please enter your address.");
        if (addressInput) addressInput.focus();
        return;
      }

      if (!messageText) {
        showFormStatus(statusEl, "error", "Please enter your enquiry message.");
        if (messageInput) messageInput.focus();
        return;
      }

      const builtMsg = buildEnquiryMessage({
        primaryLabel: "Message",
        primaryValue: messageText,
        extraFields: [
          { label: "Address", name: "address", value: address },
        ],
        fallbackDescription: "Contact Page Enquiry",
      });

      if (!builtMsg.ok) {
        showFormStatus(statusEl, "error", builtMsg.error);
        if (messageInput) messageInput.focus();
        return;
      }

      let companyCode;
      try {
        companyCode = assertValidCompanyCode();
      } catch (cfgErr) {
        showFormStatus(
          statusEl,
          "error",
          "Enquiry service configuration is incomplete. Please contact support."
        );
        return;
      }

      // Strictly only WebsiteEnquiryCreateDto properties (additionalProperties: false)
      const payload = {
        companyCode: companyCode,
        name: name,
        phoneNumber: phoneDigits,
        email: email,
        message: builtMsg.message,
      };

      isSubmitting = true;
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Submitting...";
      }

      try {
        await postMindAxisJson(
          MINDAXIS_CONFIG.endpoints.websiteEnquiries,
          payload
        );
        showFormStatus(
          statusEl,
          "success",
          "Thank you! Your enquiry has been submitted successfully. Our team will contact you shortly."
        );
        contactForm.reset();
      } catch (_) {
        showFormStatus(
          statusEl,
          "error",
          "Unable to submit your enquiry at the moment. Please try again."
        );
      } finally {
        isSubmitting = false;
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalBtnText;
        }
      }
    });
  }

  // =========================================================================
  // 5. WHATSAPP ENQUIRY MODAL (/whatsapp-enquiries -> WhatsApp handoff)
  // =========================================================================
  const WHATSAPP_SERVICES = [
    "Horizontal Steam Sterilizers & Autoclaves",
    "CSSD Equipment (Washers, Dryers & Sealers)",
    "CSSD Stainless Steel Furniture",
    "Hospital Stainless Steel Furniture",
    "Bedpan Washer Disinfectors",
    "Turnkey CSSD Setup & Audit",
    "Other / Custom Requirement",
  ];

  function detectDefaultServiceForPage() {
    const path = (window.location.pathname || "").toLowerCase();
    if (/sterilizer|autoclave|eto/.test(path)) {
      return WHATSAPP_SERVICES[0];
    }
    if (/bed-pan|bedpan|dirty-utility/.test(path)) {
      return WHATSAPP_SERVICES[4];
    }
    if (
      /washer|ultrasonic|drying-cabinet|catheter|heat-sealer|cssd-equipment/.test(
        path
      )
    ) {
      return WHATSAPP_SERVICES[1];
    }
    if (/scrub-station|crash-cart|drug-trolley|endoscope|swab|apron|instrument-cabinet|hospital-equipment/.test(path)) {
      return WHATSAPP_SERVICES[3];
    }
    if (/sink|packing|receiving|storage-rack|pass-box|trolley|tray|sterilization-box|air-water-gun|cssd-furniture/.test(path)) {
      return WHATSAPP_SERVICES[2];
    }
    return WHATSAPP_SERVICES[0];
  }

  function buildWhatsAppUrl(name, phoneNumber, service) {
    const text = [
      `Hello ${MINDAXIS_CONFIG.companyName},`,
      "I would like to enquire about your products/services:",
      "",
      `Name: ${name}`,
      `Phone: ${phoneNumber}`,
      `Product / Service: ${service}`,
    ].join("\n");
    return `https://wa.me/${MINDAXIS_CONFIG.whatsappNumber}?text=${encodeURIComponent(
      text
    )}`;
  }

  function ensureWhatsAppModal() {
    let modal = document.getElementById("vlsWhatsappModal");
    if (modal) return modal;

    const optionsHtml = WHATSAPP_SERVICES.map(
      (svc) => `<option value="${svc}">${svc}</option>`
    ).join("");

    modal = document.createElement("div");
    modal.id = "vlsWhatsappModal";
    modal.className = "vls-wa-modal-overlay";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-labelledby", "vlsWaModalTitle");
    modal.hidden = true;

    modal.innerHTML = `
      <div class="vls-wa-modal-card">
        <button type="button" class="vls-wa-modal-close" aria-label="Close WhatsApp enquiry form">&times;</button>
        <div class="vls-wa-modal-header">
          <div class="vls-wa-modal-badge">
            <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
              <path d="M16.01 3.2C8.94 3.2 3.2 8.94 3.2 16c0 2.26.6 4.46 1.72 6.4L3.1 28.8l6.58-1.73a12.75 12.75 0 0 0 6.33 1.67h.01c7.06 0 12.8-5.74 12.8-12.8 0-3.42-1.33-6.64-3.75-9.05A12.7 12.7 0 0 0 16.01 3.2zm0 23.38h-.01a10.6 10.6 0 0 1-5.4-1.48l-.39-.23-3.9 1.02 1.04-3.8-.25-.4a10.58 10.58 0 0 1-1.62-5.64c0-5.85 4.76-10.61 10.62-10.61 2.83 0 5.5 1.1 7.5 3.1a10.53 10.53 0 0 1 3.11 7.51c0 5.86-4.76 10.62-10.61 10.62zm5.82-7.95c-.32-.16-1.88-.93-2.18-1.03-.29-.11-.5-.16-.72.16-.21.32-.82 1.03-1.01 1.24-.18.22-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.89-1.78-2.21-.18-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.18.21-.32.32-.53.11-.22.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66s1.15 3.09 1.31 3.3c.16.22 2.26 3.45 5.47 4.84.76.33 1.36.53 1.82.68.77.24 1.47.21 2.02.13.62-.09 1.88-.77 2.15-1.51.27-.74.27-1.38.19-1.51-.08-.13-.29-.21-.61-.37z" />
            </svg>
          </div>
          <div>
            <h3 id="vlsWaModalTitle">Enquire on WhatsApp</h3>
            <p>Share your details so our CSSD team can assist you on WhatsApp.</p>
          </div>
        </div>
        <form id="vlsWhatsappForm" class="vls-wa-modal-form" novalidate>
          <div class="vls-wa-field">
            <label for="waModalName">Full Name <span aria-hidden="true">*</span></label>
            <input type="text" id="waModalName" name="name" placeholder="Enter your full name" required autocomplete="name" />
          </div>
          <div class="vls-wa-field">
            <label for="waModalPhone">Phone / WhatsApp Number <span aria-hidden="true">*</span></label>
            <input type="tel" id="waModalPhone" name="phoneNumber" placeholder="10-digit mobile number" inputmode="numeric" maxlength="15" required autocomplete="tel" />
          </div>
          <div class="vls-wa-field">
            <label for="waModalService">Product / Service <span aria-hidden="true">*</span></label>
            <select id="waModalService" name="service" required>
              ${optionsHtml}
            </select>
          </div>
          <div class="vls-wa-field" id="waModalCustomServiceWrap" hidden>
            <label for="waModalCustomService">Specify Requirement <span aria-hidden="true">*</span></label>
            <input type="text" id="waModalCustomService" name="customService" placeholder="Enter equipment or service name" />
          </div>
          <button type="submit" id="waModalSubmitBtn" class="vls-wa-submit-btn">
            Save &amp; Continue to WhatsApp
          </button>
          <div id="waModalStatus" class="vls-crm-status" role="status" aria-live="polite" hidden></div>
          <div id="waModalFallbackWrap" class="vls-wa-fallback" hidden>
            <a id="waModalFallbackLink" href="#" target="_blank" rel="noopener noreferrer" data-skip-interaction-track="true" class="vls-wa-fallback-link">
              Open WhatsApp Directly
            </a>
          </div>
        </form>
      </div>
    `;

    document.body.appendChild(modal);

    const form = modal.querySelector("#vlsWhatsappForm");
    const closeBtn = modal.querySelector(".vls-wa-modal-close");
    const nameInput = modal.querySelector("#waModalName");
    const phoneInput = modal.querySelector("#waModalPhone");
    const serviceSelect = modal.querySelector("#waModalService");
    const customWrap = modal.querySelector("#waModalCustomServiceWrap");
    const customInput = modal.querySelector("#waModalCustomService");
    const submitBtn = modal.querySelector("#waModalSubmitBtn");
    const statusEl = modal.querySelector("#waModalStatus");
    const fallbackWrap = modal.querySelector("#waModalFallbackWrap");
    const fallbackLink = modal.querySelector("#waModalFallbackLink");
    const originalSubmitHtml = submitBtn.innerHTML;
    let isSubmitting = false;

    function toggleCustomService() {
      const isOther = serviceSelect.value === "Other / Custom Requirement";
      customWrap.hidden = !isOther;
      customInput.required = isOther;
      if (!isOther) {
        customInput.value = "";
      }
    }

    function closeModal() {
      modal.hidden = true;
      document.body.classList.remove("vls-modal-open");
    }

    serviceSelect.addEventListener("change", toggleCustomService);

    closeBtn.addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        closeModal();
      }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modal.hidden) {
        closeModal();
      }
    });

    form.addEventListener("submit", async function (event) {
      event.preventDefault();
      if (isSubmitting) return;

      clearFormStatus(statusEl);
      fallbackWrap.hidden = true;

      const name = nameInput.value.trim();
      const phoneDigits = normalizePhoneDigits(phoneInput.value);
      const selectedService = serviceSelect.value;
      const customService = customInput.value.trim();
      const service =
        selectedService === "Other / Custom Requirement"
          ? customService
          : selectedService;

      if (name.length < 2) {
        showFormStatus(statusEl, "error", "Please enter your full name.");
        nameInput.focus();
        return;
      }

      if (!/^[0-9]{10,15}$/.test(phoneDigits)) {
        showFormStatus(
          statusEl,
          "error",
          "Please enter a valid 10 to 15 digit phone number."
        );
        phoneInput.focus();
        return;
      }

      if (!service) {
        showFormStatus(
          statusEl,
          "error",
          "Please specify the product or service you are enquiring about."
        );
        if (selectedService === "Other / Custom Requirement") {
          customInput.focus();
        } else {
          serviceSelect.focus();
        }
        return;
      }

      let companyCode;
      try {
        companyCode = assertValidCompanyCode();
      } catch (_) {
        showFormStatus(
          statusEl,
          "error",
          "Enquiry service configuration is incomplete. Please contact support."
        );
        return;
      }

      const waUrl = buildWhatsAppUrl(name, phoneDigits, service);

      // Open blank window synchronously during user submit gesture to avoid popup blockers
      let waWindow = null;
      try {
        waWindow = window.open("", "_blank");
        if (waWindow) {
          waWindow.opener = null;
          waWindow.document.title = "Opening WhatsApp...";
          waWindow.document.body.innerHTML =
            '<p style="font-family:Inter,Arial,sans-serif;padding:24px;color:#334155;">Saving your enquiry and redirecting to WhatsApp...</p>';
        }
      } catch (_) {
        waWindow = null;
      }

      // Strictly only WhatsAppEnquiryCreateDto properties (additionalProperties: false)
      const payload = {
        companyCode: companyCode,
        name: name,
        phoneNumber: phoneDigits,
        service: service,
      };

      isSubmitting = true;
      submitBtn.disabled = true;
      submitBtn.textContent = "Saving & Opening WhatsApp...";

      try {
        await postMindAxisJson(
          MINDAXIS_CONFIG.endpoints.whatsappEnquiries,
          payload
        );

        showFormStatus(
          statusEl,
          "success",
          "Your enquiry has been saved. Opening WhatsApp so you can review and send your message."
        );
        fallbackLink.href = waUrl;
        fallbackLink.textContent = "Open WhatsApp";
        fallbackWrap.hidden = false;

        if (waWindow && !waWindow.closed) {
          waWindow.location.href = waUrl;
        } else {
          window.open(waUrl, "_blank", "noopener,noreferrer");
        }

        form.reset();
        serviceSelect.value = detectDefaultServiceForPage();
        toggleCustomService();
      } catch (_) {
        if (waWindow && !waWindow.closed) {
          try {
            waWindow.close();
          } catch (_) {}
        }
        showFormStatus(
          statusEl,
          "error",
          "Unable to save your enquiry to our CRM at the moment. Please retry, or continue to WhatsApp without saving."
        );
        fallbackLink.href = waUrl;
        fallbackLink.textContent = "Continue to WhatsApp without saving";
        fallbackWrap.hidden = false;
      } finally {
        isSubmitting = false;
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalSubmitHtml;
      }
    });

    return modal;
  }

  function openWhatsAppModal() {
    const modal = ensureWhatsAppModal();
    const serviceSelect = modal.querySelector("#waModalService");
    const customWrap = modal.querySelector("#waModalCustomServiceWrap");
    const customInput = modal.querySelector("#waModalCustomService");
    const statusEl = modal.querySelector("#waModalStatus");
    const fallbackWrap = modal.querySelector("#waModalFallbackWrap");
    const nameInput = modal.querySelector("#waModalName");

    if (serviceSelect) {
      serviceSelect.value = detectDefaultServiceForPage();
      if (customWrap && customInput) {
        customWrap.hidden = true;
        customInput.required = false;
      }
    }
    clearFormStatus(statusEl);
    if (fallbackWrap) fallbackWrap.hidden = true;

    modal.hidden = false;
    document.body.classList.add("vls-modal-open");
    if (nameInput) {
      window.setTimeout(() => nameInput.focus(), 40);
    }
  }

  // =========================================================================
  // 6. WEBSITE INTERACTION TRACKING (/website-interactions)
  // =========================================================================
  const lastTrackedByElement = new WeakMap();
  const TRACK_DEBOUNCE_MS = 1500;

  function trackWebsiteInteraction(interactionType, sourceEl) {
    if (!interactionType) return;

    const now = Date.now();
    if (sourceEl) {
      const prevTime = lastTrackedByElement.get(sourceEl) || 0;
      if (now - prevTime < TRACK_DEBOUNCE_MS) {
        return;
      }
      lastTrackedByElement.set(sourceEl, now);
    }

    let companyCode;
    try {
      companyCode = assertValidCompanyCode();
    } catch (_) {
      return;
    }

    // Strictly only WebsiteInteractionCreateDto properties (additionalProperties: false)
    const payload = {
      companyCode: companyCode,
      interactionType: interactionType,
    };

    postMindAxisJson(
      MINDAXIS_CONFIG.endpoints.websiteInteractions,
      payload,
      { keepalive: true }
    ).catch(() => {
      // Never block or disrupt visitor actions on tracking failures
    });
  }

  function initInteractionAndWhatsAppListeners() {
    document.addEventListener("click", function (event) {
      const target =
        event.target && event.target.closest
          ? event.target.closest("a, button")
          : null;
      if (!target) return;

      if (target.dataset && target.dataset.skipInteractionTrack === "true") {
        return;
      }

      const href = target.getAttribute("href") || "";

      // WhatsApp triggers -> track WhatsAppClick & open WhatsApp enquiry modal
      if (
        target.classList.contains("dock-btn--whatsapp") ||
        target.classList.contains("whatsapp-enquire-btn") ||
        /^https?:\/\/(?:wa\.me|api\.whatsapp\.com)\//i.test(href)
      ) {
        event.preventDefault();
        trackWebsiteInteraction(INTERACTION_TYPES.WHATSAPP, target);
        openWhatsAppModal();
        return;
      }

      // Phone / Call links -> non-blocking CallClick tracking
      if (/^tel:/i.test(href)) {
        trackWebsiteInteraction(INTERACTION_TYPES.CALL, target);
        return;
      }

      // Email links -> non-blocking EmailClick tracking
      if (
        target.classList.contains("dock-btn--email") ||
        /^mailto:/i.test(href) ||
        /^https:\/\/mail\.google\.com\/mail\//i.test(href)
      ) {
        trackWebsiteInteraction(INTERACTION_TYPES.EMAIL, target);
      }
    });
  }

  // Expose minimal read-only helper on window for modular reuse/testing
  window.MindAxisCRM = Object.freeze({
    config: MINDAXIS_CONFIG,
    interactionTypes: INTERACTION_TYPES,
    buildApiUrl: buildApiUrl,
    buildEnquiryMessage: buildEnquiryMessage,
    openWhatsAppModal: openWhatsAppModal,
    trackInteraction: trackWebsiteInteraction,
  });

  function initLocationTabToggle() {
    var tabBtn = document.getElementById("homeLocationTab");
    var panel = document.getElementById("homeLocationPanel");
    if (!tabBtn || !panel || tabBtn.dataset.locBound) return;
    tabBtn.dataset.locBound = "true";
    tabBtn.addEventListener("click", function () {
      var isExpanded = tabBtn.getAttribute("aria-expanded") === "true";
      tabBtn.setAttribute("aria-expanded", String(!isExpanded));
      panel.hidden = isExpanded;
    });
  }

  function boot() {
    initContactForm();
    initInteractionAndWhatsAppListeners();
    initLocationTabToggle();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})(window, document);
