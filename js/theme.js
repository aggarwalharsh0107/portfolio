import { showToast } from "./toast.js";

const STORAGE_KEY = "ha-portfolio-theme";

export function applyTheme(theme) {
  const next = theme === "light" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);

  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute("content", next === "light" ? "#f6f8fb" : "#0b0d10");
  }

  const toggle = document.getElementById("themeToggle");
  if (toggle) {
    toggle.textContent = next === "dark" ? "☀" : "☾";
    toggle.setAttribute("aria-label", `Switch to ${next === "dark" ? "light" : "dark"} theme`);
    toggle.setAttribute("title", `Switch to ${next === "dark" ? "light" : "dark"} theme`);
  }

  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // Storage optional
  }
}

export function getTheme() {
  return document.documentElement.getAttribute("data-theme") || "dark";
}

export function toggleTheme() {
  const next = getTheme() === "dark" ? "light" : "dark";
  applyTheme(next);
  showToast(`Switched to ${next} theme`);
}

export function initTheme() {
  let saved = "dark";
  try {
    saved = localStorage.getItem(STORAGE_KEY) || "dark";
  } catch {
    saved = "dark";
  }
  applyTheme(saved);

  const toggle = document.getElementById("themeToggle");
  if (toggle) {
    toggle.addEventListener("click", toggleTheme);
  }
}
