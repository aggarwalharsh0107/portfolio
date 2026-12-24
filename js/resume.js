let resumeTrigger = null;

export function openResumeModal(trigger = null) {
  const modal = document.getElementById("resumeModal");
  const closeBtn = document.getElementById("resumeClose");
  if (!modal) return;
  resumeTrigger = trigger;
  modal.hidden = false;
  document.body.style.overflow = "hidden";
  requestAnimationFrame(() => {
    modal.classList.add("open");
    closeBtn?.focus();
  });
}

export function initResumeModal() {
  const modal = document.getElementById("resumeModal");
  const closeBtn = document.getElementById("resumeClose");
  const printBtn = document.getElementById("resumePrintBtn");

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.classList.remove("open");
    document.body.style.overflow = "";
    setTimeout(() => {
      modal.hidden = true;
      if (resumeTrigger) {
        resumeTrigger.focus();
        resumeTrigger = null;
      }
    }, 200);
  }

  document.querySelectorAll("[data-open-resume]").forEach((btn) => {
    btn.addEventListener("click", () => openResumeModal(btn));
  });

  closeBtn?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  printBtn?.addEventListener("click", () => window.print());

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && !modal.hidden) {
      closeModal();
    }
  });
}
