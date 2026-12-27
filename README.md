# Subrat Pradhan — Data Science, Generative AI & Agentic AI Portfolio

A production-ready personal developer portfolio built with **React 18**, **Vite**, **React Router**, **Framer Motion**, and **Lucide React**, showcasing projects and technical capabilities across Data Science, Data Analytics, Machine Learning, Generative AI, Agentic AI, and Python Development.

- **GitHub Repository:** [github.com/Subrat398/my-portfolio](https://github.com/Subrat398/my-portfolio)
- **Production Domain:** [subratpradhan.com](https://www.subratpradhan.com)

---

## Tech Stack

- **Frontend:** React 18, React Router v7, Vite 6
- **Styling:** Custom CSS3 design system (`src/styles/tokens.css` + `src/index.css`) with dark theme, CSS custom properties, glassmorphism, and responsive breakpoints down to `320px`
- **Animations:** `framer-motion` (wrapped with `MotionConfig reducedMotion="user"` and `prefers-reduced-motion` CSS fallbacks)
- **Icons:** `lucide-react`
- **Hosting:** Vercel (`vercel.json` configured with SPA route rewrites)

---

## Key Features

- **Synchronized Resume Content:** All sections (`Hero`, `About`, `Technical Skills`, `Featured Projects`, `Training`, `Education`, `Certifications`, `Contact`, and `Footer`) are driven centrally from `src/data/portfolioData.js`.
- **8 Structured Skill Categories:** Exact alignment with the latest resume across Programming & Databases, Data Analytics & Visualization, Machine Learning & Data Science, Deep Learning & NLP, Generative AI & LLMs, RAG & Agentic AI, Tools & Frameworks, and AI Productivity Tools.
- **Flagship & Standard Project Showcase:**
  - Larger featured cards for **RecallMe AI – Your Second Brain** and **DataMind AI – Autonomous Data Analyst** (with real DataMind AI application screenshots).
  - Dedicated lazy-loaded project case study routes (`/projects/:slug`) with problem statements, proposed solutions, verified features, system architecture steps, implementation details, and evaluation notes.
  - Functional category filters (`All Projects`, `Generative AI`, `Agentic AI`, `Machine Learning`, `Data Analytics`, `Business Intelligence`).
  - Explicit **Technical Architecture Illustrations** where real application screenshots are not yet supplied (zero fabricated screenshots or placeholder buttons).
- **Resume Preview & Download:** Built-in accessible modal PDF preview (`ResumeModal`) and direct `Subrat_Pradhan_Resume.pdf` download from the Navbar and Hero.
- **SEO & Accessibility:** Canonical URL, Open Graph & Twitter/X metadata, `Person` JSON-LD structured data, `robots.txt`, `sitemap.xml`, skip-to-content link, keyboard navigation, and visible focus indicators.

---

## Project Structure

```text
my-portfolio/
├── public/
│   ├── projects/                 # Verified project application screenshots
│   ├── favicon.png               # Site favicon
│   ├── profile.jpg               # Profile portrait & Open Graph image
│   ├── Subrat_Pradhan_Resume.pdf # Latest downloadable CV / resume PDF
│   ├── robots.txt                # Search engine crawl directives
│   └── sitemap.xml               # XML sitemap for https://www.subratpradhan.com
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.jsx
│   │   │   └── Footer.jsx
│   │   ├── sections/
│   │   │   ├── Hero.jsx
│   │   │   ├── About.jsx
│   │   │   ├── Skills.jsx
│   │   │   ├── Projects.jsx
│   │   │   ├── Training.jsx
│   │   │   ├── Education.jsx
│   │   │   ├── Certifications.jsx
│   │   │   └── Contact.jsx
│   │   └── ui/
│   │       ├── ProjectCard.jsx
│   │       ├── ProjectVisual.jsx
│   │       ├── ResumeModal.jsx
│   │       ├── SectionHeading.jsx
│   │       ├── SkillCard.jsx
│   │       └── TechnologyBadge.jsx
│   ├── data/
│   │   └── portfolioData.js      # Centralized portfolio content & case studies
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── ProjectDetails.jsx
│   │   └── NotFound.jsx
│   ├── styles/
│   │   └── tokens.css            # Design system CSS variables
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env.example
├── index.html
├── package.json
├── vercel.json
└── vite.config.js
```

---

## Local Installation & Development

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Start the development server:**

   ```bash
   npm run dev
   ```

   Open the local URL printed by Vite (default `http://localhost:5173`).

3. **Create a production build:**

   ```bash
   npm run build
   ```

4. **Preview the production bundle locally:**

   ```bash
   npm run preview
   ```

---

## Content & Asset Customization

- **Portfolio Copy, Skills, Projects, Training, Education & Certifications:** Edit `src/data/portfolioData.js`.
  - Leave `githubUrl`, `liveUrl`, `credentialUrl`, or `certificateFile` as `''` until verified URLs or files exist; buttons are hidden automatically when empty.
- **Project Screenshots:** Place real screenshots in `public/projects/` and add `{ src, alt, caption }` entries to the project's `screenshots` array in `src/data/portfolioData.js`. When `screenshots` is empty, `ProjectVisual` renders an explicitly labeled technical workflow illustration.
- **Resume PDF:** Replace `public/Subrat_Pradhan_Resume.pdf` (keep the filename consistent with `PERSONAL_INFO.resumeUrl` in `src/data/portfolioData.js`).
- **Profile Photo & Favicon:** Replace `public/profile.jpg` and `public/favicon.png`.

---

## Contact Form & Environment Variables

By default, the Contact form validates inputs client-side (with a hidden honeypot spam field) and prepares a formatted `mailto:` link plus clipboard copy fallback—no fake submissions or third-party keys are required.

To enable direct form submissions via Formspree:

1. Copy `.env.example` to `.env`:

   ```bash
   cp .env.example .env
   ```

2. Set `VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/<your_form_id>` in `.env` (and in Vercel Project Settings -> Environment Variables). Never commit `.env`.

---

## Deployment on Vercel & GitHub

1. Push updates to the `main` branch of `https://github.com/Subrat398/my-portfolio`.
2. In Vercel, import `Subrat398/my-portfolio` with:
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. `vercel.json` rewrites all routes (`/(.*)`) to `/index.html` so direct navigation to `/projects/:slug` works cleanly in production.
4. Connect the custom domain `https://www.subratpradhan.com` in Vercel Project Settings -> Domains.
