export function initNav(prefersReducedMotion) {
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const header = document.getElementById("siteHeader");
  const scrollProgress = document.getElementById("scrollProgress");
  const ringCircle = document.getElementById("progressRingCircle");
  const ringCircumference = 138.23;

  function handleScroll() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    if (header) {
      header.classList.toggle("scrolled", scrollTop > 24);
    }
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
    if (scrollProgress) {
      scrollProgress.style.width = `${ratio * 100}%`;
    }
    if (ringCircle) {
      ringCircle.style.strokeDashoffset = String(ringCircumference * (1 - ratio));
    }
  }

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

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
      setMenuOpen(!navLinks.classList.contains("open"));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    document.addEventListener("click", (e) => {
      if (navLinks.classList.contains("open") && !navLinks.contains(e.target) && !menuToggle.contains(e.target)) {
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

  const sections = document.querySelectorAll("main section[id]");
  const navItems = document.querySelectorAll(".nav-link");
  if ("IntersectionObserver" in window && sections.length && navItems.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navItems.forEach((item) => {
              item.classList.toggle("active", item.getAttribute("href") === `#${id}`);
            });
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((sec) => spy.observe(sec));
  }

  const backToTop = document.getElementById("backToTop");
  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    });
  }
}
