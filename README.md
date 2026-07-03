# Outline Studio

**Outline Studio** is a visual workshop outline builder for educators, trainers, and tech societies. Design professional multi-page workshop roadmaps with live preview, drag-and-drop editing, custom categories, and one-click PDF export.

Created by **[Syed Nokhaiz Al Hassan](https://github.com/nzdeveloper009)**.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript)

---

## Live demo

**https://nzdeveloper009.github.io/Outline-Studio/**

---

## Quick start

```bash
git clone https://github.com/nzdeveloper009/Outline-Studio.git
cd Outline-Studio
npm install
npm run dev
```

Open **http://localhost:5173**

### Production build

```bash
npm run build
npm run preview
```

Preview at `http://localhost:4173/` (Vercel-style). For GitHub Pages preview: `npm run preview:gh-pages`.

---

## Deploy to Vercel

1. Import the GitHub repo at [vercel.com](https://vercel.com)
2. **Framework preset:** Vite (auto-detected)
3. **Build command:** `npm run build`
4. **Output directory:** `dist`
5. Deploy — no extra env vars needed (`base` is `/` by default)

`vercel.json` is included for SPA fallback (share links with `?outline=...`).

---

## Deploy to GitHub Pages

This is a **Vite + React** app. GitHub Pages cannot run `/src/main.tsx` from the repo root — you must deploy the **built** `dist/` folder with the correct base path (`/Outline-Studio/`).

### Recommended: GitHub Actions (automatic)

1. Push this repo to `main` (includes `.github/workflows/deploy.yml`)
2. On GitHub: **Settings → Pages**
3. Under **Build and deployment → Source**, choose **GitHub Actions** (not “Deploy from branch / root”)
4. After the workflow runs, the site live at:  
   **https://nzdeveloper009.github.io/Outline-Studio/**

The GitHub Action sets `GITHUB_PAGES=true` so assets use the `/Outline-Studio/` base path. Vercel builds without that variable.

### Manual alternative

```bash
npm run deploy
```

Then set Pages source to branch **`gh-pages`** / **`/ (root)`**.

---

## Features

### Workshop categories
- **6 built-in categories** — Mobile, Cyber Security, AI, DevOps, Automation, MERN/Web
- **Custom categories** — add your own (e.g. Blockchain, Game Dev, UI/UX); theme, icon, and templates auto-generate from the name (no API key required)
- Category-aware color palettes and recommended templates

### Templates (7 layouts)
| Template | Best for |
|---|---|
| Roadmap Classic | Certificate tracks, week modules (Android-style PDF) |
| Modern Cards | Card grid, bold typography |
| Academic Clean | University / formal outlines |
| Timeline Pro | Vertical milestone timeline |
| Magazine Bold | Editorial hero layout |
| Corporate Pro | Professional training brochure |
| Compact Grid | Dense 3-column module grid |

### Editor
- Live preview with dark/light app theme
- **Canvas drag** — reorder modules & resources on the preview
- Undo / redo (50 steps)
- Print preview (fullscreen exact page layout)
- Instructor block, certificate badge, Urdu RTL + Noto Nastaliq Urdu font
- Custom colors, fonts, A4 / Letter page size

### Projects & sharing
- Save / load **multiple named projects** (localStorage)
- **Import / Export JSON**
- **Shareable link** (`?outline=...` compressed URL)

### Content
- Custom track count (1–6)
- Duplicate track / duplicate module
- **Module library** — preset weeks per category
- Drag-and-drop modules in sidebar
- WhatsApp section with **auto-generated QR**
- Resource links with drag-and-drop ordering

### Export
- **PDF export** — each page captured at full width (794px), high quality

---

## Project structure

```
src/
├── components/
│   ├── editor/       # Sidebar panels (Basics, Style, Content, Projects, Extras)
│   ├── preview/      # Template renderers + shared preview components
│   └── ui/           # Reusable form primitives
├── context/          # Outline state, undo/redo, projects, theme
├── data/             # Categories, templates, defaults, module presets
├── types/            # TypeScript interfaces
└── utils/            # PDF export, QR, share URLs, category generator
```

---

## Tech stack

React · TypeScript · Vite · Tailwind CSS v4 · @dnd-kit · qrcode · lz-string · html2canvas · jsPDF

---

## Share with your team

1. **Projects tab → Generate share link → Copy**
2. Or **Export JSON** and send the file
3. Recipient opens the link or imports JSON in Outline Studio

---

## Contributing

Contributions are welcome! See [CONTRIBUTING.md](CONTRIBUTING.md).

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes
4. Push and open a Pull Request

Please read the [license](#license--attribution) before using or redistributing.

---

## License & attribution

This project is open source under the **[MIT License](LICENSE)**.

**Copyright © Syed Nokhaiz Al Hassan**

When you use, fork, deploy, or distribute Outline Studio (including modified versions), please:

1. **Keep the MIT license** and copyright notice in the repository
2. **Credit the original author** — *Syed Nokhaiz Al Hassan* — in your README, documentation, or about page
3. Link back to this repository when reasonable: [https://github.com/nzdeveloper009/Outline-Studio](https://github.com/nzdeveloper009/Outline-Studio)

Example attribution:

> Built with [Outline Studio](https://github.com/nzdeveloper009/Outline-Studio) by Syed Nokhaiz Al Hassan

---

## Author

**Syed Nokhaiz Al Hassan**

- GitHub: [@nzdeveloper009](https://github.com/nzdeveloper009)
- LinkedIn: [Syed Nokhaiz Al Hassan](https://pk.linkedin.com/in/syed-nokhaiz-al-hassan-mark)

---

## Acknowledgments

Built for university workshop programs and computing societies — especially workflows like the Android Workshop 2026 outline at University of Gujrat.
