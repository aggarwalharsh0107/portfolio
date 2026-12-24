import { PROJECT_DATA } from "./data.js";

let lastTrigger = null;

export function openProjectModal(projectId, triggerEl = null) {
  const modal = document.getElementById("projectModal");
  const modalClose = document.getElementById("modalClose");
  const modalCategory = document.getElementById("modalCategory");
  const modalTitle = document.getElementById("modalTitle");
  const modalSummary = document.getElementById("modalSummary");
  const modalHighlights = document.getElementById("modalHighlights");
  const modalTech = document.getElementById("modalTech");
  const modalLiveLink = document.getElementById("modalLiveLink");
  const modalCodeLink = document.getElementById("modalCodeLink");

  const data = PROJECT_DATA[projectId];
  if (!modal || !data) return;

  lastTrigger = triggerEl;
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
    modalClose?.focus();
  });
}

export function initModal() {
  const modal = document.getElementById("projectModal");
  const modalClose = document.getElementById("modalClose");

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
      openProjectModal(btn.getAttribute("data-open-modal"), btn);
    });
  });

  modalClose?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && !modal.hidden) {
      closeModal();
    }
  });
}
