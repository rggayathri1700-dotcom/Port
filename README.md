# Gayathri R.G — Cyberpunk Portfolio

A production-ready, cyberpunk-themed personal portfolio built with **React (Vite)**, **Framer Motion**, **AOS**, and **React Icons**.

## ✨ Features

- Cyber-HUD visual identity: digital grid, particle network canvas, scanlines, corner-bracket "target lock" card frames
- Cyberpunk boot-sequence loading screen
- Animated hero with typewriter role cycling
- Glassmorphism cards throughout, neon cyan / electric purple / neon pink accent system
- Scroll-triggered animations (Framer Motion + AOS)
- Sticky navbar with active-section highlighting (IntersectionObserver)
- Custom cursor glow (desktop only — gracefully disabled on touch devices)
- Scroll progress indicator
- Fully responsive (mobile, tablet, desktop)
- Accessible: skip link, visible focus states, `prefers-reduced-motion` respected
- SEO-friendly meta tags in `index.html`

## 🗂 Project Structure

```
cyber-portfolio/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/        # One component per section/feature
│   │   ├── CyberBackground.jsx
│   │   ├── CursorGlow.jsx
│   │   ├── Loader.jsx
│   │   ├── ScrollProgress.jsx
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Certifications.jsx
│   │   ├── Focus.jsx
│   │   ├── Objectives.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── hooks/
│   │   └── useTypewriter.js
│   ├── styles/             # One CSS file per component, plus global.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Then open the printed local URL (typically `http://localhost:5173`).

### Build for production

```bash
npm run build
npm run preview
```

## ✏️ Customization

- **Colors / tokens**: edit the CSS variables at the top of `src/styles/global.css`.
- **Content**: all copy lives directly in each component file under `src/components/` — no CMS/data layer, intentionally, since this is a single-owner static portfolio.
- **Contact form**: `Contact.jsx` currently simulates a send (no backend). To make it functional, wire the `handleSubmit` function to an email service such as Formspree, EmailJS, or your own API endpoint.
- **LinkedIn**: the footer's LinkedIn icon is a placeholder (`href="#"`) — update it once you have a profile link.

## 🛠 Tech Stack

| Tool | Purpose |
|---|---|
| React + Vite | App framework & build tool |
| Framer Motion | Scroll/entry animations, transitions |
| AOS | Supplementary scroll-reveal animations |
| React Icons | Iconography (Feather, Tabler, Simple Icons, etc.) |
| Plain CSS | Styling — one stylesheet per component, no framework |
