/* =========================================================
   Hydra VR Landing Page — Interactive Script (v3)
   Vanilla ES6 JavaScript (zero dependencies)
   Includes mobile carousels with click + touch swipe support
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  /* ---------- Service Modal Data ---------- */
  const SERVICE_DETAILS = {
    simulation: {
      badge: "Training & Engineering",
      title: "VR Simulation",
      subject: "Inquiry: VR Simulation Solution",
      description:
        "Photorealistic digital twins and physics-driven training rigs designed for aerospace, automotive, medical, and industrial teams seeking safe, repeatable practice.",
      features: [
        "Real-time telemetry logging and instructor replay dashboards",
        "Custom cockpit, console, and haptic controller integration",
        "Multi-user instructor/trainee networking over LAN or cloud"
      ],
      hardware: "PCVR, HTC Vive, Quest 3",
      timeline: "8–12 Weeks"
    },
    education: {
      badge: "Learning Environments",
      title: "VR Education",
      subject: "Inquiry: VR Education Experience",
      description:
        "Interactive spatial classrooms and guided science labs that boost learner retention by putting students directly inside molecular, historical, or planetary systems.",
      features: [
        "Built-in voice chat, spatial whiteboards, and quiz overlays",
        "LMS progress tracking and educator session controls",
        "Optimized low-latency scenes for classroom headset fleets"
      ],
      hardware: "Meta Quest Fleet & OpenXR",
      timeline: "6–10 Weeks"
    },
    "self-care": {
      badge: "Wellness & Mindfulness",
      title: "VR Self Care",
      subject: "Inquiry: VR Self Care Platform",
      description:
        "Soothing virtual retreats featuring spatial audio soundscapes, guided breathing rhythms, and adaptive ambient lighting to help users decompress anywhere.",
      features: [
        "Dynamic sky, water, and particle environments synced to breathing",
        "Binaural spatial audio recorded for headphones or built-in speakers",
        "Offline-first lightweight builds for standalone comfort"
      ],
      hardware: "Meta Quest 2 / 3 / Pro",
      timeline: "5–8 Weeks"
    },
    outdoor: {
      badge: "Location-Based XR",
      title: "VR Outdoor",
      subject: "Inquiry: VR Outdoor Adventure",
      description:
        "Large-scale virtual expeditions, architectural flythroughs, and outdoor mixed-reality experiences built for tourism, exhibitions, and brand activations.",
      features: [
        "Photogrammetry terrain pipelines with crisp horizon LODs",
        "Spatial anchors for outdoor AR/MR pop-up installations",
        "Kiosk mode for trade shows and high-throughput venues"
      ],
      hardware: "Standalone XR & Room-Scale",
      timeline: "6–12 Weeks"
    }
  };

  /* ---------- 1. Header Scroll State ---------- */
  const header = document.getElementById("site-header");
  const handleScroll = () => {
    if (header) {
      header.classList.toggle("is-scrolled", window.scrollY > 40);
    }
  };
  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  /* ---------- 2. Mobile Navigation Drawer ---------- */
  const menuToggle = document.getElementById("menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const drawerClose = document.getElementById("drawer-close");
  const drawerBackdrop = document.getElementById("drawer-backdrop");
  const mobileLinks = document.querySelectorAll(".mobile-drawer a");

  const setDrawerOpen = (isOpen) => {
    if (!mobileDrawer || !menuToggle || !drawerBackdrop) return;
    mobileDrawer.classList.toggle("is-open", isOpen);
    mobileDrawer.setAttribute("aria-hidden", String(!isOpen));
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    drawerBackdrop.hidden = !isOpen;
    document.body.style.overflow = isOpen ? "hidden" : "";
  };

  menuToggle?.addEventListener("click", () => setDrawerOpen(true));
  drawerClose?.addEventListener("click", () => setDrawerOpen(false));
  drawerBackdrop?.addEventListener("click", () => setDrawerOpen(false));
  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => setDrawerOpen(false));
  });

  /* ---------- 3. Active Navigation Highlighting ---------- */
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".desktop-nav .nav-link, .mobile-nav .mobile-nav-link");

  if ("IntersectionObserver" in window && sections.length > 0) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((section) => navObserver.observe(section));
  }

  /* ---------- 4. Scroll Reveal Animations ---------- */
  const revealEls = document.querySelectorAll(".reveal");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  }

  /* ---------- 5. Technologies & Hardware Accordion ---------- */
  const techToggleBtn = document.getElementById("tech-toggle-btn");
  const techDetailsPanel = document.getElementById("tech-details-panel");

  techToggleBtn?.addEventListener("click", () => {
    const isExpanded = techToggleBtn.getAttribute("aria-expanded") === "true";
    const nextState = !isExpanded;
    techToggleBtn.setAttribute("aria-expanded", String(nextState));
    techToggleBtn.classList.toggle("is-open", nextState);
    techDetailsPanel?.classList.toggle("is-open", nextState);
    techDetailsPanel?.setAttribute("aria-hidden", String(!nextState));
  });

  /* ---------- 6. Mobile Carousels (Contact, Services, Partners, Process) ---------- */
  const initMobileCarousel = (name, containerId, statusId, initialIndex = 0) => {
    const container = document.getElementById(containerId);
    const items = Array.from(document.querySelectorAll(`[data-carousel-item="${name}"]`));
    const prevBtn = document.querySelector(`[data-carousel-prev="${name}"]`);
    const nextBtn = document.querySelector(`[data-carousel-next="${name}"]`);
    const statusEl = document.getElementById(statusId);
    if (!container || items.length === 0) return;

    let currentIndex = Math.max(0, Math.min(initialIndex, items.length - 1));

    const updateView = (announce = false) => {
      items.forEach((item, idx) => {
        const isActive = idx === currentIndex;
        item.classList.toggle("is-slide-active", isActive);
        if (isActive && item.classList.contains("reveal")) {
          item.classList.add("is-visible");
        }
      });
      if (announce && statusEl) {
        statusEl.textContent = `Slide ${currentIndex + 1} of ${items.length}`;
      }
    };

    const step = (delta) => {
      currentIndex = (currentIndex + delta + items.length) % items.length;
      updateView(true);
    };

    prevBtn?.addEventListener("click", () => step(-1));
    nextBtn?.addEventListener("click", () => step(1));

    // Touch swipe support (mobile only, preserves vertical scroll)
    const mobileMQ = window.matchMedia("(max-width: 767px)");
    let touchStartX = 0;
    let touchStartY = 0;

    container.addEventListener(
      "touchstart",
      (e) => {
        if (!mobileMQ.matches || e.touches.length !== 1) return;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      },
      { passive: true }
    );

    container.addEventListener(
      "touchend",
      (e) => {
        if (!mobileMQ.matches || e.changedTouches.length !== 1) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) >= 44 && Math.abs(dx) > Math.abs(dy) * 1.4) {
          step(dx < 0 ? 1 : -1);
        }
      },
      { passive: true }
    );

    updateView(false);
  };

  initMobileCarousel("contact", "contact-carousel", "contact-status", 0);
  initMobileCarousel("services", "services-carousel", "services-status", 0);
  // Start partners carousel on VIVE (index 3) to match the Hydra mobile Figma screen
  initMobileCarousel("partners", "partners-carousel", "partners-status", 3);
  initMobileCarousel("process", "process-carousel", "process-status", 0);

  /* ---------- 7. Interactive Service Modal ---------- */
  const modalOverlay = document.getElementById("service-modal");
  const modalBadge = document.getElementById("modal-badge");
  const modalTitle = document.getElementById("modal-title");
  const modalDesc = document.getElementById("modal-desc");
  const modalFeatures = document.getElementById("modal-features");
  const modalHardware = document.getElementById("modal-hardware");
  const modalTimeline = document.getElementById("modal-timeline");
  const modalCloseBtn = document.getElementById("modal-close");
  const modalDismissBtn = document.getElementById("modal-dismiss-btn");
  const modalCtaBtn = document.getElementById("modal-cta-btn");
  const subjectInput = document.getElementById("subject");
  const joinSection = document.getElementById("join");

  let activeServiceSubject = "";
  let lastTriggerButton = null;

  const openModal = (serviceKey, triggerEl) => {
    const data = SERVICE_DETAILS[serviceKey];
    if (!data || !modalOverlay) return;

    activeServiceSubject = data.subject;
    lastTriggerButton = triggerEl || null;

    if (modalBadge) modalBadge.textContent = data.badge;
    if (modalTitle) modalTitle.textContent = data.title;
    if (modalDesc) modalDesc.textContent = data.description;
    if (modalHardware) modalHardware.textContent = data.hardware;
    if (modalTimeline) modalTimeline.textContent = data.timeline;

    if (modalFeatures) {
      modalFeatures.innerHTML = "";
      data.features.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        modalFeatures.appendChild(li);
      });
    }

    modalOverlay.hidden = false;
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => {
      modalOverlay.classList.add("is-open");
      modalCloseBtn?.focus();
    });
  };

  const closeModal = () => {
    if (!modalOverlay || modalOverlay.hidden) return;
    modalOverlay.classList.remove("is-open");
    document.body.style.overflow = "";
    window.setTimeout(() => {
      modalOverlay.hidden = true;
      lastTriggerButton?.focus();
    }, 240);
  };

  document.querySelectorAll(".js-open-service-modal").forEach((btn) => {
    btn.addEventListener("click", () => {
      openModal(btn.dataset.service, btn);
    });
  });

  modalCloseBtn?.addEventListener("click", closeModal);
  modalDismissBtn?.addEventListener("click", closeModal);
  modalOverlay?.addEventListener("click", (event) => {
    if (event.target === modalOverlay) closeModal();
  });

  modalCtaBtn?.addEventListener("click", () => {
    closeModal();
    if (subjectInput && activeServiceSubject) {
      subjectInput.value = activeServiceSubject;
      clearFieldError("subject");
    }
    window.setTimeout(() => {
      joinSection?.scrollIntoView({ behavior: "smooth", block: "start" });
      document.getElementById("firstName")?.focus({ preventScroll: true });
    }, 260);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (modalOverlay && !modalOverlay.hidden) closeModal();
      if (mobileDrawer?.classList.contains("is-open")) setDrawerOpen(false);
    }
  });

  /* ---------- 8. Contact Form Validation ---------- */
  const form = document.getElementById("hydra-form");
  const formSuccess = document.getElementById("form-success");
  const formSuccessText = document.getElementById("form-success-text");
  const formSubmitBtn = document.getElementById("form-submit-btn");
  const formResetBtn = document.getElementById("form-reset-btn");

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const phonePattern = /^[\d\s()+\-]{7,20}$/;

  const setFieldError = (fieldId, message) => {
    const input = document.getElementById(fieldId);
    const errorEl = document.getElementById(`error-${fieldId}`);
    if (input) {
      input.closest(".form-field")?.classList.add("has-error");
      input.setAttribute("aria-invalid", "true");
    }
    if (errorEl) errorEl.textContent = message;
  };

  const clearFieldError = (fieldId) => {
    const input = document.getElementById(fieldId);
    const errorEl = document.getElementById(`error-${fieldId}`);
    if (input) {
      input.closest(".form-field")?.classList.remove("has-error");
      input.removeAttribute("aria-invalid");
    }
    if (errorEl) errorEl.textContent = "";
  };

  const fieldIds = ["firstName", "lastName", "email", "phone", "subject", "message"];
  fieldIds.forEach((id) => {
    document.getElementById(id)?.addEventListener("input", () => clearFieldError(id));
  });

  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    let isValid = true;

    const firstName = document.getElementById("firstName")?.value.trim() || "";
    const lastName = document.getElementById("lastName")?.value.trim() || "";
    const email = document.getElementById("email")?.value.trim() || "";
    const phone = document.getElementById("phone")?.value.trim() || "";
    const subject = document.getElementById("subject")?.value.trim() || "";
    const message = document.getElementById("message")?.value.trim() || "";

    fieldIds.forEach(clearFieldError);

    if (firstName.length < 2) {
      setFieldError("firstName", "Please enter your first name (at least 2 characters).");
      isValid = false;
    }
    if (lastName.length < 2) {
      setFieldError("lastName", "Please enter your last name (at least 2 characters).");
      isValid = false;
    }
    if (!emailPattern.test(email)) {
      setFieldError("email", "Please enter a valid email address.");
      isValid = false;
    }
    if (!phonePattern.test(phone)) {
      setFieldError("phone", "Please enter a valid phone number.");
      isValid = false;
    }
    if (subject.length < 3) {
      setFieldError("subject", "Please include a short subject.");
      isValid = false;
    }
    if (message.length < 10) {
      setFieldError("message", "Please share at least 10 characters about your project.");
      isValid = false;
    }

    if (!isValid) {
      const firstInvalid = form.querySelector(".has-error input, .has-error textarea");
      firstInvalid?.focus();
      return;
    }

    /* To connect a live form backend (e.g. Formspree), replace this demo timeout with fetch() */
    if (formSubmitBtn) {
      formSubmitBtn.disabled = true;
      formSubmitBtn.textContent = "Sending...";
    }

    window.setTimeout(() => {
      if (formSuccessText) {
        formSuccessText.textContent = `Thank you, ${firstName}! Your inquiry regarding "${subject}" has been validated and logged. Our team will respond to ${email} within 1–2 business days.`;
      }
      form.hidden = true;
      if (formSuccess) formSuccess.hidden = false;
      if (formSubmitBtn) {
        formSubmitBtn.disabled = false;
        formSubmitBtn.textContent = "Send To Hydra";
      }
    }, 450);
  });

  formResetBtn?.addEventListener("click", () => {
    form?.reset();
    fieldIds.forEach(clearFieldError);
    if (formSuccess) formSuccess.hidden = true;
    if (form) form.hidden = false;
    document.getElementById("firstName")?.focus();
  });

  /* ---------- 9. Toast Notification for Placeholder Links ---------- */
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  const showToast = (text) => {
    if (!toastEl) return;
    toastEl.textContent = text;
    toastEl.hidden = false;
    requestAnimationFrame(() => toastEl.classList.add("is-visible"));
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.classList.remove("is-visible");
      window.setTimeout(() => {
        toastEl.hidden = true;
      }, 240);
    }, 2600);
  };

  document.querySelectorAll(".js-placeholder-link").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const label = link.dataset.label || "Link";
      showToast(`${label} — replace href in index.html with your live URL.`);
    });
  });

  /* ---------- 10. Dynamic Copyright Year ---------- */
  const yearEl = document.getElementById("copyright-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
});
