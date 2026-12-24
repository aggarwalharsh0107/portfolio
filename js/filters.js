export function initFilters() {
  const fillBar = (bar) => {
    bar.style.width = `${bar.dataset.level || 0}%`;
  };

  // Skills filter
  const skillButtons = document.querySelectorAll("[data-skill-filter]");
  const skillCards = document.querySelectorAll("#skillsGrid .skill-card");

  skillButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-skill-filter");
      skillButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      skillCards.forEach((card) => {
        const show = filter === "all" || card.getAttribute("data-skill-category") === filter;
        card.classList.toggle("is-hidden", !show);
        if (show) {
          card.classList.add("visible");
          const bar = card.querySelector(".skill-fill");
          if (bar) {
            bar.style.width = "0%";
            requestAnimationFrame(() => fillBar(bar));
          }
        }
      });
    });
  });

  // Projects filter + live search
  const projectButtons = document.querySelectorAll("[data-project-filter]");
  const projectCards = document.querySelectorAll("#projectsGrid .project-card");
  const searchInput = document.getElementById("projectSearchInput");
  const searchCount = document.getElementById("projectSearchCount");
  const emptyMsg = document.getElementById("projectsEmpty");

  let activeCategory = "all";

  function applyProjectFilters() {
    const query = (searchInput?.value || "").trim().toLowerCase();
    let visible = 0;

    projectCards.forEach((card) => {
      const cat = card.getAttribute("data-project-category");
      const text = card.textContent.toLowerCase();
      const matchCat = activeCategory === "all" || cat === activeCategory;
      const matchQuery = !query || text.includes(query);
      const show = matchCat && matchQuery;

      card.classList.toggle("is-hidden", !show);
      if (show) {
        card.classList.add("visible");
        visible += 1;
      }
    });

    if (searchCount) {
      searchCount.textContent = `${visible} shown`;
    }
    if (emptyMsg) {
      emptyMsg.hidden = visible > 0;
    }
  }

  projectButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategory = btn.getAttribute("data-project-filter") || "all";
      projectButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      applyProjectFilters();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", applyProjectFilters);
  }

  applyProjectFilters();
}
