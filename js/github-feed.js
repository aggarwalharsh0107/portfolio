import { FALLBACK_REPOS } from "./data.js";

const LANG_COLORS = {
  JavaScript: "#facc15",
  HTML: "#f97316",
  CSS: "#38bdf8",
  TypeScript: "#3b82f6",
  Python: "#22c55e",
  "C++": "#a855f7",
};

function escapeHtml(text) {
  return String(text || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export async function initGithubFeed() {
  const grid = document.getElementById("githubReposGrid");
  const filterBar = document.getElementById("ghLangFilters");
  const statusEl = document.getElementById("ghFeedStatus");
  if (!grid || !filterBar || !statusEl) return;

  let repos = [];
  let activeLang = "all";

  function renderRepos() {
    const visible = activeLang === "all"
      ? repos
      : repos.filter((r) => (r.language || "Other") === activeLang);

    grid.innerHTML = visible
      .slice(0, 9)
      .map((repo) => {
        const lang = repo.language || "Other";
        const color = LANG_COLORS[lang] || "#5eead4";
        const desc = repo.description || "Explore source code and commits on GitHub.";
        return `
        <a href="${escapeHtml(repo.html_url)}" target="_blank" rel="noopener noreferrer" class="gh-card">
          <div class="gh-card-head">
            <span class="gh-repo-name">${escapeHtml(repo.name)}</span>
            <span class="gh-arrow" aria-hidden="true">↗</span>
          </div>
          <p class="gh-repo-desc">${escapeHtml(desc)}</p>
          <div class="gh-card-foot">
            <span><i class="gh-lang-dot" style="background:${color}"></i>${escapeHtml(lang)}</span>
            <span>★ ${Number(repo.stargazers_count || 0)}</span>
            <span>⑂ ${Number(repo.forks_count || 0)}</span>
          </div>
        </a>`;
      })
      .join("");
  }

  function renderLangFilters() {
    const langs = Array.from(new Set(repos.map((r) => r.language || "Other"))).sort();
    filterBar.innerHTML = [
      `<button type="button" class="filter-btn active" data-gh-lang="all" role="tab" aria-selected="true">All (${repos.length})</button>`,
      ...langs.map(
        (lang) => `<button type="button" class="filter-btn" data-gh-lang="${escapeHtml(lang)}" role="tab" aria-selected="false">${escapeHtml(lang)}</button>`
      ),
    ].join("");

    filterBar.querySelectorAll("[data-gh-lang]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeLang = btn.getAttribute("data-gh-lang") || "all";
        filterBar.querySelectorAll("[data-gh-lang]").forEach((b) => {
          const isActive = b === btn;
          b.classList.toggle("active", isActive);
          b.setAttribute("aria-selected", String(isActive));
        });
        renderRepos();
      });
    });
  }

  try {
    const res = await fetch("https://api.github.com/users/aggarwalharsh0107/repos?sort=updated&per_page=12");
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (Array.isArray(data) && data.length > 0) {
      repos = data.filter((r) => !r.fork);
      statusEl.textContent = `Synced live · ${repos.length} public repositories`;
    } else {
      throw new Error("Empty repository list");
    }
  } catch {
    repos = FALLBACK_REPOS;
    statusEl.textContent = `Showing featured snapshot · ${repos.length} repositories`;
  }

  renderLangFilters();
  renderRepos();
}
