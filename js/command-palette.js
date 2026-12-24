import { toggleTheme } from "./theme.js";
import { openProjectModal } from "./modal.js";
import { openResumeModal } from "./resume.js";
import { showToast } from "./toast.js";

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

function buildCommands() {
  return [
    { group: "Navigate", label: "Go to Hero / Home", run: () => scrollToSection("home") },
    { group: "Navigate", label: "Go to About", run: () => scrollToSection("about") },
    { group: "Navigate", label: "Go to Skills", run: () => scrollToSection("skills") },
    { group: "Navigate", label: "Go to Featured Projects", run: () => scrollToSection("projects") },
    { group: "Navigate", label: "Go to Journey Timeline", run: () => scrollToSection("timeline") },
    { group: "Navigate", label: "Go to Live GitHub Repos", run: () => scrollToSection("github-repos") },
    { group: "Navigate", label: "Go to Contact", run: () => scrollToSection("contact") },
    { group: "Project", label: "Open Case Study: LexivaRank", run: () => openProjectModal("lexivarank") },
    { group: "Project", label: "Open Case Study: INTERVEXA", run: () => openProjectModal("intervexa") },
    { group: "Project", label: "Open Case Study: ResQGrid", run: () => openProjectModal("resqgrid") },
    { group: "Project", label: "Open Case Study: SANKET", run: () => openProjectModal("sanket") },
    { group: "Project", label: "Open Case Study: DSA Visualizer", run: () => openProjectModal("dsa-visualizer") },
    { group: "Action", label: "Toggle Dark / Light Theme", run: () => toggleTheme() },
    { group: "Action", label: "Preview / Print Resume (CV)", run: () => openResumeModal() },
    {
      group: "Action",
      label: "Copy Phone Number (+91 8865880702)",
      run: async () => {
        try {
          await navigator.clipboard.writeText("+91 8865880702");
        } catch {
          // ignore
        }
        showToast("Copied +91 8865880702 to clipboard");
      },
    },
    {
      group: "External",
      label: "Open GitHub Profile",
      run: () => window.open("https://github.com/aggarwalharsh0107", "_blank", "noopener,noreferrer"),
    },
    {
      group: "External",
      label: "Open LinkedIn Profile",
      run: () => window.open("https://www.linkedin.com/in/harsh-aggarwal-4ba2aa372", "_blank", "noopener,noreferrer"),
    },
    {
      group: "External",
      label: "Open DSA Visualizer Repo",
      run: () => window.open("https://github.com/aggarwalharsh0107/dsa-visualizer", "_blank", "noopener,noreferrer"),
    },
  ];
}

export function initCommandPalette() {
  const backdrop = document.getElementById("cmdPalette");
  const input = document.getElementById("cmdInput");
  const listEl = document.getElementById("cmdList");
  const triggers = document.querySelectorAll("[data-open-cmd]");
  if (!backdrop || !input || !listEl) return;

  const commands = buildCommands();
  let filtered = commands.slice();
  let activeIdx = 0;

  function render() {
    if (!filtered.length) {
      listEl.innerHTML = `<div class="cmd-empty">No matching actions found.</div>`;
      return;
    }
    listEl.innerHTML = filtered
      .map(
        (cmd, idx) => `
        <button type="button" class="cmd-item ${idx === activeIdx ? "is-active" : ""}" data-cmd-idx="${idx}">
          <span>${cmd.label}</span>
          <span class="cmd-item-group">${cmd.group}</span>
        </button>`
      )
      .join("");

    listEl.querySelectorAll("[data-cmd-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.cmdIdx);
        execute(filtered[idx]);
      });
    });
  }

  function open() {
    backdrop.hidden = false;
    input.value = "";
    filtered = commands.slice();
    activeIdx = 0;
    render();
    requestAnimationFrame(() => {
      backdrop.classList.add("open");
      input.focus();
    });
  }

  function close() {
    if (backdrop.hidden) return;
    backdrop.classList.remove("open");
    setTimeout(() => {
      backdrop.hidden = true;
    }, 180);
  }

  function execute(cmd) {
    if (!cmd) return;
    close();
    cmd.run();
  }

  triggers.forEach((t) => t.addEventListener("click", open));
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) close();
  });

  input.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    filtered = q
      ? commands.filter((c) => c.label.toLowerCase().includes(q) || c.group.toLowerCase().includes(q))
      : commands.slice();
    activeIdx = 0;
    render();
  });

  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      activeIdx = filtered.length ? (activeIdx + 1) % filtered.length : 0;
      render();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      activeIdx = filtered.length ? (activeIdx - 1 + filtered.length) % filtered.length : 0;
      render();
    } else if (e.key === "Enter") {
      e.preventDefault();
      execute(filtered[activeIdx]);
    }
  });

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (backdrop.hidden) open();
      else close();
    } else if (e.key === "Escape" && !backdrop.hidden) {
      close();
    }
  });
}
