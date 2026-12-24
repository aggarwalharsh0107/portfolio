export function initReveals(prefersReducedMotion) {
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
            if (delay > 0) el.style.transitionDelay = `${delay}ms`;
            el.classList.add("visible");
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  }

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
      if (progress < 1) requestAnimationFrame(frame);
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

  const skillFills = document.querySelectorAll(".skill-fill[data-level]");
  const fillBar = (bar) => {
    bar.style.width = `${bar.dataset.level || 0}%`;
  };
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
}
