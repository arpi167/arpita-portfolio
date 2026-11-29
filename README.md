# Arpita Gajanan Bhat: Personal Portfolio

A static portfolio built with **React + Vite + TypeScript**. Black and light-purple design, no backend, no database. It deploys to Vercel as a plain static site.

## What is on the site

- **Home, About, Skills, Projects, Experience, Certifications, Extracurricular, Contact**
- **10 projects**, listed newest to oldest in one grid (no Featured/Directory split), with case-study pages for the major ones
- **Experience:** two internships, each with its own detail page (`/experience/:slug`); 11 Forage virtual job simulations with certificate images (where supplied) and descriptions based on Forage; training and workshops
- **38 certificates** in the Certifications section (internship and Forage certificates are shown under Experience instead), with preview, open-original, download, filters and search
- **Extracurricular Activities:** Unstop (participation only; 9 certificate files plus the rest listed) and CoRE (Member)
- Accessible, responsive layout; reduced-motion support; SEO and Open Graph metadata

## Run locally

Requires Node.js 18 or newer.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build into dist/
npm run preview    # serve the production build locally
npm run lint       # TypeScript type check
```

## Fill in these items before publishing

Edit `src/data/profile.ts`. LinkedIn, email and phone are already set.

| Field | What to do |
| --- | --- |
| `resumeUrl` | Optional. Put a real resume PDF in `public/assets/` and set e.g. `'/assets/resume.pdf'`. |
| `siteUrl` | After deploying, paste your Vercel URL (used for share previews). |

Your email and phone number are shown publicly on the site. Set `email` or `phone` to `''` to hide one.

Then check:

1. **Demo links.** `recoverai` and `vehicle-image-processing-pipeline` link to demo URLs copied from your READMEs. They could not be opened from the build environment, so open both yourself. Free hosts such as Streamlit and Railway can sleep or be switched off. If one is dead, delete its `demoUrl` line in `src/data/projects.ts`.
2. **Certificates with privacy holds.** Two originals are deliberately **not** published because they show personal details (the CII-HP certificate shows a date of birth; the Qspiders certificate shows a college registration number). Their cards show "Original withheld for privacy". To publish one, add the file to `public/assets/certificates/originals/` and remove `privacyHold` from its entry in `src/data/certifications.ts`.
3. **Forage simulations.** Five (Deloitte Cyber, AWS, Tata ESG, Tata Cybersecurity, Deloitte Technology) show no certificate image because the files were not supplied. Add them to `public/assets/certificates/` and point the matching entry in `src/data/certifications.ts` at them. The AWS description is minimal.
4. **Self-reported figures.** Product Demand Classification (87.9% accuracy) and Cognitive Decision Modeling (112+ survey responses) come from your own portfolio text. They are labelled "self-reported" on the site because no repository was linked to verify them.

## How to update content

All content lives in `src/data/` and is separate from the UI.

| To add or change | Edit |
| --- | --- |
| A project | `src/data/projects.ts` (add a record; add a `caseStudy` for a detail page) |
| A certificate | `src/data/certifications.ts` plus files in `public/assets/certificates/` (`originals/`, `previews/`, `thumbs/`) |
| Skills | `src/data/skills.ts` |
| Internships and training | `src/data/experience.ts` |
| Forage simulations | `src/data/simulations.ts` |
| Unstop and CoRE | `src/data/extracurricular.ts` |
| Name, links, bio, education | `src/data/profile.ts` |

## Deploy to Vercel (gets you one public URL)

1. Create a GitHub repository named `arpita-portfolio`.
2. From this folder:
   ```bash
   git init
   git add .
   git commit -m "Build personal portfolio"
   git branch -M main
   git remote add origin https://github.com/arpi167/arpita-portfolio.git
   git push -u origin main
   ```
   If `git remote -v` already shows an origin, do not add it again.
3. Go to https://vercel.com, sign in with GitHub, choose **Add New → Project** and import `arpita-portfolio`.
4. Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`. Click **Deploy**.
5. Vercel gives you a URL such as `https://arpita-portfolio-xxxx.vercel.app`. That is your portfolio link for job applications.
6. Open the URL in a private/incognito window and check every nav link, project link, certificate preview and download, and your LinkedIn, GitHub and email links.

`vercel.json` already contains the rewrite that makes direct links such as `/projects/echovision` work.

Every push to `main` redeploys automatically. A custom domain is optional and can be added later under the project's **Settings → Domains**; the Vercel URL is enough to start applying.

## Privacy

Everything in `public/` is publicly downloadable once deployed. Before publishing, look through `public/assets/` once more for anything you would not want public. No API keys or secrets are used anywhere in this project.
