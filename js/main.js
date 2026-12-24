import { initTheme } from "./theme.js";
import { initNav } from "./nav.js";
import { initTyping } from "./typing.js";
import { initInteractions } from "./interactions.js";
import { initParticles } from "./particles.js";
import { initReveals } from "./reveals.js";
import { initFilters } from "./filters.js";
import { initModal } from "./modal.js";
import { initResumeModal } from "./resume.js";
import { initCommandPalette } from "./command-palette.js";
import { initGithubFeed } from "./github-feed.js";
import { initContact } from "./contact.js";

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const hasFinePointer = window.matchMedia("(pointer: fine)").matches;

initTheme();
initNav(prefersReducedMotion);
initTyping(prefersReducedMotion);
initInteractions(hasFinePointer, prefersReducedMotion);
initParticles(prefersReducedMotion);
initReveals(prefersReducedMotion);
initFilters();
initModal();
initResumeModal();
initCommandPalette();
initGithubFeed();
initContact();
