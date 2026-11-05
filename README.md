# venus3c | Venu Gopal — Portfolio

A unique hybrid portfolio: professional dark-navy design + hacker-terminal flair. Live at **https://venu-exe.github.io/**

## ✨ Features
- **Interactive hero terminal** — real command input: `help`, `whoami`, `profile`, `skills`, `projects`, `platforms`, `journey`, `contact`, `email`, `coffee`, `hack`, `sudo`, `clear`, `exit`
- **Layered animated background** — moving grid + mouse-parallax glow orbs + subtle matrix rain + CRT scanlines
- **Glitch h1** (`venus3c`) on hover, gradient text, "available for collaboration" pulsing badge
- **Animated stat counters** — programs tested, reports submitted, tools built, platforms active
- **4 accent themes** (cyan / green / violet / amber) persisted in `localStorage`
- Profile with avatar scan-frame, focus tags, PGP fingerprint · 8 arsenal cards with tool tags
- 15 pinned project cards + "view all 31 repositories" · 4 platform cards (HackerOne, Bugcrowd, Intigriti, GitHub)
- Journey timeline (no years — numbered nodes) · Buy Me a Coffee section · 6 contact cards
- Sticky nav with active-section highlighting, mobile hamburger, scroll reveals, `prefers-reduced-motion` support

## 🛠️ Tech stack
Vanilla HTML5 / CSS3 / JavaScript — no build step. Fonts: Inter, Space Grotesk, JetBrains Mono (Google Fonts). Icons: FontAwesome 6 CDN.

## 📁 Structure
```
index.html   — all sections
style.css    — theme (accent vars on html[data-accent], responsive)
script.js    — matrix rain, orb parallax, reveals, counters, nav, terminal engine
assets/avatar.jpg
.nojekyll    — serve as pure static site on GitHub Pages
robots.txt
```

## 🚀 Run locally
```bash
cd /home/venu/Projects/portfolio
python3 -m http.server 8080   # → http://localhost:8080
```

## 🌐 Deploy
Pushing `main` of `Venu-exe.github.io` auto-publishes to https://venu-exe.github.io/ (GitHub Pages, root, `.nojekyll`).

## ✏️ Customize
- Identity/content: `index.html` (name, handle, links, projects, PGP key)
- Colors: `:root` + `html[data-accent=...]` in `style.css`
- Terminal commands: `COMMANDS` map in `script.js`

---
*Ethical hacking only · responsible disclosure · no harm, just protection.*
