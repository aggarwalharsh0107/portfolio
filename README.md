# Personal Portfolio Website

A modern, responsive dark-theme personal portfolio built with vanilla **HTML**, **CSS**, and **JavaScript**—no build step or dependencies required.

## Files

- `index.html` — Semantic page structure (Navigation, Hero, About, Skills, Projects, Contact, Footer, and Project Modal)
- `styles.css` — Dark theme design tokens, glassmorphic cards, responsive layouts, custom project previews, and animations
- `script.js` — Smooth scroll progress, mobile menu, active nav spy, typing effect, particle canvas, card tilt/spotlight, scroll reveals, animated counters/bars, category filters, case-study modal, copy-to-clipboard email, and form validation

## Run Locally

### Option 1: Open directly
Double-click `index.html` to open it in any modern browser.

### Option 2: Run with a local server (recommended)
From this folder:

```bash
# Using Python
python -m http.server 8000

# OR using Node.js
npx serve .
```

Then visit `http://localhost:8000`.

## Customize

1. **Name, bio, contact & links**: Search for `Harsh Aggarwal` and `+91 8865880702` in `index.html` (and update the `HA` monogram badge).
2. **Colors & fonts**: Edit the CSS custom properties inside `:root` at the top of `styles.css`.
3. **Typing roles & project case studies**: Update the `roles` array and `PROJECT_DATA` object in `script.js`.
4. **Contact form backend**: Replace the simulated submit handler in `script.js` with a service such as Formspree, Web3Forms, or your own API endpoint.
