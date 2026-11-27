# Nethmi Umesha — Personal Developer Portfolio

A personal developer portfolio built for **Nethmi Umesha** (Full Stack Developer, Software Engineer, BICT Honours Undergraduate & Researcher).

Designed with a modern dark theme, editorial typography, electric neon lime accents, glassmorphic card architecture, smooth spring cursor interactions, and a clean data-driven structure.

---

## ⚡ Tech Stack

- **Framework:** React 18 with Vite & TypeScript
- **Styling:** Tailwind CSS & PostCSS
- **Animations & Interactions:** Framer Motion & Spring Physics
- **Icons:** Lucide React
- **Architecture:** Zero-database, pure client-side data architecture (`src/data/*.ts`)

---

## 🚀 Getting Started

### 1. Prerequisites
- **Node.js** (v18.0.0 or higher) & **npm**

> If running on Windows in this workspace:
> ```powershell
> $env:Path = "C:\Users\nethmi_h\AppData\Local\Programs\nodejs;$env:Path"
> ```

### 2. Development Server
Start the local Vite dev server with hot module replacement (HMR):
```bash
npm run dev
```
Open your browser at `http://localhost:5173`.

### 3. Production Build
Compile TypeScript and bundle optimized static assets into `dist/`:
```bash
npm run build
```

To preview the production build locally:
```bash
npm run preview
```

---

## 📂 Content Management (Zero-Code Data Updates)

All portfolio information is separated from UI components. You can add, edit, or delete items simply by editing the corresponding TypeScript file in `src/data/`:

| Section | Data File | Description |
|---|---|---|
| **Personal Branding & Hero** | [`src/data/profile.ts`](file:///d:/portfolio/src/data/profile.ts) | Name, bio, tagline, stats, social links |
| **Professional Experience** | [`src/data/experience.ts`](file:///d:/portfolio/src/data/experience.ts) | Roles, responsibilities, engineered systems |
| **Featured Projects** | [`src/data/projects.ts`](file:///d:/portfolio/src/data/projects.ts) | Project showcases, tech tags, metrics, links |
| **Technical Skills** | [`src/data/skills.ts`](file:///d:/portfolio/src/data/skills.ts) | Categorized skills (Frontend, Backend, Mobile, etc.) |
| **Academic Research** | [`src/data/research.ts`](file:///d:/portfolio/src/data/research.ts) | Honours research, methodology, metrics, publications |
| **Education & Achievements** | [`src/data/education.ts`](file:///d:/portfolio/src/data/education.ts) | Degree, certifications, leadership & honors |

---

## 🧭 Page Sections & Anchors

Every navigation item links to a dedicated, visible, styled section:

- **About:** `#about`
- **Experience:** `#experience` (Epic Lanka internship, SmartPOS, BML ECR, SoftNAC Monitor)
- **Projects:** `#projects` (Filterable showcase with modal deep dives)
- **Skills:** `#skills` (Interactive categorized technical stack)
- **Research:** `#research` (Multilingual Smart Contract Vulnerability Detection)
- **Certifications:** `#certifications` (Verified credentials with issuer links)
- **Leadership:** `#leadership` (Academic honors, IEEE/ICT societies, hackathons)
- **Contact:** `#contact` (One-click email copy & interactive contact form)

---

## 🌐 Free Deployment Guide

### Option 1: Cloudflare Pages (Recommended)
1. Push your repository to GitHub.
2. In Cloudflare Dashboard, go to **Workers & Pages** > **Create application** > **Pages** > **Connect to Git**.
3. Select your repository (`hewageumesha/portfolio` or your repo name).
4. Configure build settings:
   - **Framework preset:** `Vite`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
5. Click **Save and Deploy**. Cloudflare provides free automated builds, global edge CDN, and free custom domain HTTPS.

### Option 2: Netlify
1. Log in to [Netlify](https://www.netlify.com/) and click **Add new site** > **Import an existing project**.
2. Select GitHub and choose your repository.
3. Build command: `npm run build`, Publish directory: `dist`.
4. Deploy!

### Option 3: GitHub Pages
1. In `vite.config.ts`, ensure `base: './'` or `base: '/<repo-name>/'`.
2. Push code to GitHub and set up GitHub Actions with the official Vite deployment workflow.
