# Venu-exe | Cybersecurity Portfolio Website

A dark hacker/terminal-themed single-page portfolio for **Venu-exe** — ethical hacker & security researcher.

## ✨ Features
- **Matrix digital rain** canvas background + CRT scanline/vignette overlays
- **Typewriter terminal hero** (`whoami` / `mission.txt` / `status --all`) with HUD stat chips
- **Glitch-text** profile header with framed avatar and scanning animation
- **Animated skill bars** (arsenal), project cards, platform badges, journey timeline
- **4 accent themes** (matrix green / cyan / purple / amber), persisted in `localStorage`
- **Simulated secure contact channel** — PGP fingerprint display + terminal-style transmission log (messages stored locally only)
- Sticky nav with active-section highlighting, mobile hamburger menu, scroll-reveal animations
- Respects `prefers-reduced-motion`

## 🛠️ Tech Stack
- HTML5 (semantic, single page)
- Vanilla CSS3 (custom properties, keyframe animations, glitch effect)
- Vanilla JavaScript (canvas matrix rain, typewriter, IntersectionObserver reveals)
- FontAwesome 6 + Google Fonts (`Fira Code`, `Share Tech Mono`)

## 📁 Structure
```
index.html      — all sections (hero, profile, arsenal, projects, platforms, timeline, contact)
style.css       — full theme (accent variables, responsive, CRT overlays)
script.js       — matrix rain, typewriter, reveals, nav, accent picker, contact form
assets/avatar.jpg
robots.txt
```

## 🚀 Run locally
```bash
cd /home/venu/Projects/portfolio
python3 -m http.server 8080
# then open http://localhost:8080
```
(Opening `index.html` directly in a browser also works.)

## 🌐 Deploy for free
- **GitHub Pages:** push this folder to `Venu-exe.github.io` (or any repo) → Settings → Pages → `main` branch → live at `https://venu-exe.github.io/`
- **Vercel / Netlify:** drag-and-drop this folder for instant HTTPS deployment, then attach a custom domain (e.g. `venuexe.dev`, `venush.dev`).

## ✏️ Customize
- Text content: edit `index.html` (name, projects, links, PGP fingerprint, timeline)
- Colors: accent themes are CSS variables on `:root` / `html[data-accent=...]` in `style.css`
- Behavior: `script.js` (typing speed, matrix density, form log steps)

---
*Ethical Hacking Only · Responsible Disclosure · No Harm. Just Protection.*
