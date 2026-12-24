export function initInteractions(hasFinePointer, prefersReducedMotion) {
  if (!hasFinePointer || prefersReducedMotion) return;

  const cursorGlow = document.getElementById("cursorGlow");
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

  const heroCard = document.getElementById("heroCard");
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

  document.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    });
  });
}
