/* =========================================================
   Portfolio Interactive Scripts
   Vanilla ES6+ — Zero external dependencies
   ========================================================= */

(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasFinePointer = window.matchMedia("(pointer: fine)").matches;

  /* ---------------- Project Case Study Data ---------------- */
  const PROJECT_DATA = {
    lexivarank: {
      category: "AI · HR Tech",
      title: "LexivaRank",
      summary:
        "An automated AI resume parser built to streamline hiring. Instead of manually screening large piles of resumes, HR teams can automatically parse, evaluate, and shortlist candidates best suited for a particular domain.",
      highlights: [
        "Automated resume parsing to eliminate repetitive manual screening",
        "Domain-focused candidate matching to help HR teams select relevant profiles",
        "Designed to handle multiple resumes cleanly and speed up shortlisting",
      ],
      tech: ["AI Parsing", "Resume Screening", "Domain Matching", "HR Tech"],
      liveUrl: "",
      codeUrl: "https://github.com/aggarwalharsh0107",
    },
    intervexa: {
      category: "AI Agent",
      title: "INTERVEXA",
      summary:
        "An automated AI interview agent that personalizes the interview process. Candidates upload their resume, the system extracts their skills automatically, and an AI agent generates and asks tailored interview questions based on those skills.",
      highlights: [
        "Resume upload workflow with automatic skill extraction",
        "Generates context-aware interview questions tailored to each candidate's resume",
        "Interactive AI agent delivers questions directly for a realistic mock interview experience",
      ],
      tech: ["AI Agent", "Resume Upload", "Skill Extraction", "Question Generation"],
      liveUrl: "",
      codeUrl: "https://github.com/aggarwalharsh0107",
    },
    resqgrid: {
      category: "Web App",
      title: "ResQGrid",
      summary:
        "A people-finder web application designed around two dedicated dashboards to support organized tracking, clearer workflows, and faster coordination.",
      highlights: [
        "Built with a dual-dashboard architecture for distinct user and management workflows",
        "Structured interface focused on clarity and quick access to key information",
        "Responsive layout designed for reliable use across devices",
      ],
      tech: ["Dual Dashboard", "People Finder", "Full-Stack Web", "Responsive UI"],
      liveUrl: "",
      codeUrl: "https://github.com/aggarwalharsh0107",
    },
    sanket: {
      category: "AI / ML",
      title: "SANKET",
      summary:
        "An AI-powered flood prediction model using a custom machine learning model trained on a 5 million-record dataset. It combines real-time meteorological and geospatial data from Open-Meteo and Geoapify to forecast flood risk.",
      highlights: [
        "Custom flood prediction model trained on a 5 million-record dataset",
        "Real-time weather data integration via the Open-Meteo API",
        "Location and geospatial data powered by the Geoapify API",
      ],
      tech: ["AI / ML Model", "5M Dataset", "Open-Meteo API", "Geoapify API"],
      liveUrl: "",
      codeUrl: "https://github.com/aggarwalharsh0107",
    },
  };

  /* ---------------- Toast Helper ---------------- */
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 2800);
  }

  /* ---------------- Footer Year ---------------- */
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ---------------- Header & Scroll Progress ---------------- */
  const header = document.getElementById("siteHeader");
  const scrollProgress = document.getElementById("scrollProgress");

  function handleScroll() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    if (header) {
      header.classList.toggle("scrolled", scrollTop > 24);
    }
    if (scrollProgress) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      scrollProgress.style.width = `${pct}%`;
    }
  }

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  /* ---------------- Mobile Menu Toggle ---------------- */
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  function setMenuOpen(isOpen) {
    if (!menuToggle || !navLinks) return;
    menuToggle.classList.toggle("open", isOpen);
    navLinks.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  }

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.contains("open");
      setMenuOpen(!isOpen);
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    document.addEventListener("click", (e) => {
      if (
        navLinks.classList.contains("open") &&
        !navLinks.contains(e.target) &&
        !menuToggle.contains(e.target)
      ) {
        setMenuOpen(false);
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && navLinks.classList.contains("open")) {
        setMenuOpen(false);
        menuToggle.focus();
      }
    });
  }

  /* ---------------- Active Navigation Spy ---------------- */
  const sections = document.querySelectorAll("main section[id]");
  const navItems = document.querySelectorAll(".nav-link");

  if ("IntersectionObserver" in window && sections.length && navItems.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navItems.forEach((item) => {
              const matches = item.getAttribute("href") === `#${id}`;
              item.classList.toggle("active", matches);
            });
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((sec) => spy.observe(sec));
  }

  /* ---------------- Role Typing Effect ---------------- */
  const typedRole = document.getElementById("typedRole");
  const roles = [
    "Computer Science Student",
    "Full-Stack Developer",
    "UI / UX Designer",
  ];

  if (typedRole && !prefersReducedMotion) {
    let roleIdx = 0;
    let charIdx = roles[0].length;
    let isDeleting = false;

    const tick = () => {
      const current = roles[roleIdx];
      let delay = isDeleting ? 42 : 78;

      if (!isDeleting && charIdx === current.length) {
        delay = 1800;
        isDeleting = true;
      } else if (isDeleting && charIdx === 0) {
        isDeleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        delay = 360;
      } else {
        charIdx += isDeleting ? -1 : 1;
        typedRole.textContent = current.slice(0, charIdx);
      }

      setTimeout(tick, delay);
    };

    setTimeout(tick, 1400);
  }

  /* ---------------- Cursor Glow & Card Tilt ---------------- */
  const cursorGlow = document.getElementById("cursorGlow");
  const heroCard = document.getElementById("heroCard");

  if (hasFinePointer && !prefersReducedMotion) {
    if (cursorGlow) {
      let glowVisible = false;
      window.addEventListener(
        "pointermove",
        (e) => {
          if (!glowVisible) {
            cursorGlow.style.opacity = "1";
            glowVisible = true;
          }
          cursorGlow.style.left = `${e.clientX}px`;
          cursorGlow.style.top = `${e.clientY}px`;
        },
        { passive: true }
      );
    }

    if (heroCard) {
      const heroVisual = heroCard.parentElement;
      heroVisual.addEventListener("pointermove", (e) => {
        const rect = heroCard.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        heroCard.style.transform = `rotateY(${x * 9}deg) rotateX(${-y * 9}deg)`;
      });
      heroVisual.addEventListener("pointerleave", () => {
        heroCard.style.transform = "rotateY(0deg) rotateX(0deg)";
      });
    }

    // Project card cursor spotlight
    document.querySelectorAll(".project-card").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        card.style.setProperty("--my", `${e.clientY - rect.top}px`);
      });
    });
  }

  /* ---------------- Hero Particle Constellation Canvas ---------------- */
  const canvas = document.getElementById("heroCanvas");
  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let particles = [];
    let rafId = null;

    function resizeCanvas() {
      const rect = canvas.parentElement.getBoundingClientRect();
      width = canvas.width = Math.max(1, Math.floor(rect.width));
      height = canvas.height = Math.max(1, Math.floor(rect.height));
      const count = Math.min(48, Math.max(20, Math.floor((width * height) / 28000)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.6 + 0.8,
      }));
    }

    function drawParticles() {
      ctx.clearRect(0, 0, width, height);
      const maxDist = 135;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(94, 234, 212, 0.42)";
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.14;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(94, 234, 212, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      rafId = requestAnimationFrame(drawParticles);
    }

    resizeCanvas();
    drawParticles();
    window.addEventListener("resize", () => {
      cancelAnimationFrame(rafId);
      resizeCanvas();
      drawParticles();
    });
  }

  /* ---------------- Scroll Reveal Animations ---------------- */
  const revealEls = document.querySelectorAll(".reveal");

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            const delay = Number(el.dataset.delay || 0);
            if (delay > 0) {
              el.style.transitionDelay = `${delay}ms`;
            }
            el.classList.add("visible");
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
  }

  /* ---------------- Animated Stat Counters ---------------- */
  const statNumbers = document.querySelectorAll(".stat-number[data-target]");

  function animateCounter(el) {
    const target = Number(el.dataset.target || 0);
    const suffix = el.dataset.suffix || "";
    if (prefersReducedMotion) {
      el.textContent = `${target}${suffix}`;
      return;
    }

    const duration = 1200;
    const start = performance.now();

    function frame(now) {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = `${Math.round(target * eased)}${suffix}`;
      if (progress < 1) {
        requestAnimationFrame(frame);
      }
    }

    requestAnimationFrame(frame);
  }

  if (statNumbers.length) {
    if ("IntersectionObserver" in window) {
      const counterObs = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              animateCounter(entry.target);
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.45 }
      );
      statNumbers.forEach((n) => counterObs.observe(n));
    } else {
      statNumbers.forEach(animateCounter);
    }
  }

  /* ---------------- Animated Skill Bars ---------------- */
  const skillFills = document.querySelectorAll(".skill-fill[data-level]");

  function fillBar(bar) {
    bar.style.width = `${bar.dataset.level || 0}%`;
  }

  if (skillFills.length) {
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      skillFills.forEach(fillBar);
    } else {
      const skillObs = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              fillBar(entry.target);
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.25 }
      );
      skillFills.forEach((bar) => skillObs.observe(bar));
    }
  }

  /* ---------------- Skills & Projects Filtering ---------------- */
  function setupFilterGroup(btnAttr, cardSelector, cardAttr, onReveal) {
    const buttons = document.querySelectorAll(`[${btnAttr}]`);
    const cards = document.querySelectorAll(cardSelector);

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.getAttribute(btnAttr);

        buttons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("active", active);
          b.setAttribute("aria-selected", String(active));
        });

        cards.forEach((card) => {
          const cat = card.getAttribute(cardAttr);
          const show = filter === "all" || cat === filter;
          card.classList.toggle("is-hidden", !show);
          if (show) {
            card.classList.add("visible");
            if (onReveal) onReveal(card);
          }
        });
      });
    });
  }

  setupFilterGroup("data-skill-filter", "#skillsGrid .skill-card", "data-skill-category", (card) => {
    const bar = card.querySelector(".skill-fill");
    if (bar) {
      bar.style.width = "0%";
      requestAnimationFrame(() => fillBar(bar));
    }
  });

  setupFilterGroup("data-project-filter", "#projectsGrid .project-card", "data-project-category");

  /* ---------------- Project Case Study Modal ---------------- */
  const modal = document.getElementById("projectModal");
  const modalClose = document.getElementById("modalClose");
  const modalCategory = document.getElementById("modalCategory");
  const modalTitle = document.getElementById("modalTitle");
  const modalSummary = document.getElementById("modalSummary");
  const modalHighlights = document.getElementById("modalHighlights");
  const modalTech = document.getElementById("modalTech");
  const modalLiveLink = document.getElementById("modalLiveLink");
  const modalCodeLink = document.getElementById("modalCodeLink");
  let lastTrigger = null;

  function openModal(projectId, triggerEl) {
    const data = PROJECT_DATA[projectId];
    if (!modal || !data) return;

    lastTrigger = triggerEl || null;
    modalCategory.textContent = data.category;
    modalTitle.textContent = data.title;
    modalSummary.textContent = data.summary;

    modalHighlights.innerHTML = "";
    data.highlights.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      modalHighlights.appendChild(li);
    });

    modalTech.innerHTML = "";
    data.tech.forEach((tag) => {
      const span = document.createElement("span");
      span.textContent = tag;
      modalTech.appendChild(span);
    });

    if (data.liveUrl) {
      modalLiveLink.href = data.liveUrl;
      modalLiveLink.hidden = false;
    } else {
      modalLiveLink.hidden = true;
    }
    modalCodeLink.href = data.codeUrl;

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => {
      modal.classList.add("open");
      modalClose.focus();
    });
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.classList.remove("open");
    document.body.style.overflow = "";
    setTimeout(() => {
      modal.hidden = true;
      if (lastTrigger) {
        lastTrigger.focus();
        lastTrigger = null;
      }
    }, 220);
  }

  document.querySelectorAll("[data-open-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openModal(btn.getAttribute("data-open-modal"), btn);
    });
  });

  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && !modal.hidden) {
      closeModal();
    }
  });

  /* ---------------- Copy Contact Button ---------------- */
  document.querySelectorAll("[data-copy-target]").forEach((copyBtn) => {
    const targetId = copyBtn.getAttribute("data-copy-target");
    const targetEl = targetId ? document.getElementById(targetId) : null;
    if (!targetEl) return;

    copyBtn.addEventListener("click", async () => {
      const value = targetEl.textContent.trim();
      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copied ${value} to clipboard`);
      } catch {
        const helper = document.createElement("textarea");
        helper.value = value;
        helper.setAttribute("readonly", "");
        helper.style.position = "fixed";
        helper.style.opacity = "0";
        document.body.appendChild(helper);
        helper.select();
        document.execCommand("copy");
        document.body.removeChild(helper);
        showToast(`Copied ${value} to clipboard`);
      }

      const label = copyBtn.querySelector("span");
      if (label) {
        label.textContent = "Copied!";
        setTimeout(() => {
          label.textContent = "Copy";
        }, 1800);
      }
    });
  });

  /* ---------------- Contact Form Validation ---------------- */
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");
  const submitBtn = document.getElementById("submitBtn");

  function setFieldError(fieldId, errorId, message) {
    const field = document.getElementById(fieldId);
    const errorEl = document.getElementById(errorId);
    if (!field || !errorEl) return;
    field.closest(".form-group").classList.toggle("invalid", Boolean(message));
    errorEl.textContent = message;
  }

  if (contactForm) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const subject = document.getElementById("subject").value.trim();
      const message = document.getElementById("message").value.trim();

      let valid = true;

      if (name.length < 2) {
        setFieldError("name", "nameError", "Please enter your name.");
        valid = false;
      } else {
        setFieldError("name", "nameError", "");
      }

      if (!emailPattern.test(email)) {
        setFieldError("email", "emailError", "Please enter a valid email address.");
        valid = false;
      } else {
        setFieldError("email", "emailError", "");
      }

      if (subject.length < 3) {
        setFieldError("subject", "subjectError", "Please add a short subject.");
        valid = false;
      } else {
        setFieldError("subject", "subjectError", "");
      }

      if (message.length < 10) {
        setFieldError("message", "messageError", "Message should be at least 10 characters.");
        valid = false;
      } else {
        setFieldError("message", "messageError", "");
      }

      if (!valid) {
        formStatus.className = "form-status error";
        formStatus.textContent = "Please review the highlighted fields above.";
        return;
      }

      // Simulated submission state (replace with Formspree / API endpoint for live delivery)
      const label = submitBtn.querySelector(".btn-label");
      submitBtn.disabled = true;
      if (label) label.textContent = "Sending...";
      formStatus.className = "form-status";
      formStatus.textContent = "";

      setTimeout(() => {
        submitBtn.disabled = false;
        if (label) label.textContent = "Send Message";
        contactForm.reset();
        formStatus.className = "form-status success";
        formStatus.textContent = "Thanks! Your message was validated and captured locally (connect a form endpoint to send emails).";
        showToast("Message sent successfully!");
      }, 650);
    });

    // Clear error state on input
    ["name", "email", "subject", "message"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener("input", () => setFieldError(id, `${id}Error`, ""));
      }
    });
  }

  /* ---------------- Back to Top ---------------- */
  const backToTop = document.getElementById("backToTop");
  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    });
  }
})();
