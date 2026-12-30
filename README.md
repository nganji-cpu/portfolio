# Nganji Portfolio

A personal portfolio website for Nganji Mpabuka Armand Paul, built with React, Vite, Tailwind CSS, React Router, Framer Motion, and lucide-react.

## Run locally

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the development server:

   ```bash
   npm run dev
   ```

3. Open the local URL shown in the terminal (usually `http://localhost:5173`).

## Build

Create a production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Deploy on Vercel

1. Push this project to a GitHub repository.
2. In [Vercel](https://vercel.com), click **Add New Project** and import the repository.
3. Vercel should detect Vite automatically. If needed, confirm these settings:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy**.

`vercel.json` is included so refreshing direct routes (for example `/projects/vacai`) works correctly.

## Edit content

All main content is in one file:

- `src/data/portfolio.js`

Update this file to change text, projects, skills, links, and other site content.

## Important files

- `public/CV.pdf` — CV file used by the “Download CV” button (existing file kept).
- `public/snapgram.io_nen2nvc67r2r.jpg` — profile photo used on the site (existing file kept).
- `public/favicon.svg` — site icon.
- `public/og-image.svg` — default Open Graph image.

## Notes

- The contact form does not use a backend. It opens the visitor’s email app with a prefilled message to `nganjiarmand1@gmail.com`.
- Theme preference (light/dark) is saved in the browser.

## TODOs (things still needed from you)

- [ ] **Project links:** Add live demo and/or GitHub repository links for each project in `src/data/portfolio.js` (`projects[].links`).
- [ ] **Project screenshots:** Add screenshots for projects. Place image files in `public/` (or another public path) and add them to `projects[].screenshots` in `src/data/portfolio.js`.
- [ ] **Case study details:** Add “What I learned” for each project (`projects[].learned`) in your own words.
- [ ] **Case study detail (Kigali Heights):** Confirm the exact stack/tools used for Kigali Heights Residence and update `projects[].stack` if needed.
- [ ] **Case study detail (VacAI):** Add any other frontend tools used for VacAI (for example Tailwind CSS) if you want them listed.
- [ ] **Photo name (optional):** If you prefer, rename/copy the photo to `/photo.jpg` and update `site.photo` in `src/data/portfolio.js`. The site currently uses the existing `/snapgram.io_nen2nvc67r2r.jpg`.
- [ ] **CV name (optional):** The site currently uses the existing `/CV.pdf` (exact name). If you want `/cv.pdf`, rename/copy the file and update `site.cv`.
- [ ] **Personal bio detail (optional):** Add a short personal detail to the About story in `src/data/portfolio.js` if you want the page to feel even more personal.
- [ ] **Deployed URL:** After deployment, add your real site URL in `src/data/portfolio.js` (`site.seo.url`) and update the TODO comment in `index.html` for canonical/`og:url`.
- [ ] **Open Graph image:** Replace `public/og-image.svg` with a 1200x630 PNG/JPG (`og-image.png`) for best social preview compatibility, then update the meta image paths in `index.html` and `src/components/seo/Seo.jsx`.
- [ ] **Sitemap (optional):** Add a sitemap and update `public/robots.txt` with the deployed sitemap URL.
