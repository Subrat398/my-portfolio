# Subrat Pradhan — Developer Portfolio

A modern, mobile-responsive, dark-themed personal developer portfolio built with **React**, **Vite**, **Framer Motion**, and **Lucide React**.

## Tech Stack

- **Framework:** React 18 + Vite 6 (JavaScript)
- **Styling:** Custom CSS3 design system (`src/index.css`) with glassmorphism, radial aurora glows, and responsive breakpoints
- **Icons:** `lucide-react`
- **Animations:** `framer-motion` (with `prefers-reduced-motion` support)

## Project Structure

```text
├── public/
│   ├── favicon.png                 # Site favicon generated from profile portrait
│   ├── profile.jpg                 # Featured profile & Open Graph image
│   └── Subrat_Pradhan_Resume.pdf   # Downloadable CV / resume PDF
├── src/
│   ├── components/
│   │   ├── About.jsx
│   │   ├── Certifications.jsx
│   │   ├── Contact.jsx
│   │   ├── Education.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Navbar.jsx
│   │   ├── Projects.jsx
│   │   └── Skills.jsx
│   ├── data/
│   │   └── portfolioData.js        # Centralized personal info, projects & certifications
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Getting Started Locally

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Start the development server:**

   ```bash
   npm run dev
   ```

   Open the local URL printed by Vite (typically `http://localhost:5173`).

3. **Create a production build:**

   ```bash
   npm run build
   ```

   Preview the production bundle locally with:

   ```bash
   npm run preview
   ```

## Easy Customization

- **Personal details, links, projects & certifications:** Edit `src/data/portfolioData.js`.
  - Add repository or demo URLs to `githubUrl` and `liveUrl` in `PROJECTS`.
  - Add certificate verification URLs to `credentialUrl` in `CERTIFICATIONS`.
- **Profile Photo & Favicon:** Replace `public/profile.jpg` and `public/favicon.png`.
- **Resume PDF:** Replace `public/Subrat_Pradhan_Resume.pdf` with an updated resume PDF.

## Deploying to Vercel

### Option 1: Vercel Dashboard (GitHub Integration)

1. Push this repository to GitHub (`https://github.com/Subrat398/my-portfolio`).
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel automatically detects **Vite**:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy**.

### Option 2: Vercel CLI

```bash
npm i -g vercel
vercel
```

Run `vercel --prod` when ready to publish to production.
