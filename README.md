# Rishav Anand Portfolio

Recruiter-focused React portfolio for Rishav Anand, a B.Tech Computer Science student working on backend engineering, distributed systems, and real-time applications.

## Included improvements

- Centralized profile, project, achievement, and skill data in `src/data/portfolio.js`
- Correct GitHub, LinkedIn, and project repository links
- Conservative, evidence-oriented project descriptions
- Embedded and downloadable resume
- Responsive navigation with a working mobile menu
- Keyboard focus states, skip navigation, semantic headings, and reduced-motion support
- Improved text contrast and touch-device behavior
- Open Graph metadata, JSON-LD, favicon, robots file, and social preview image
- Built-in source checks, Node tests, production build validation, and GitHub Actions CI
- Enlarged recruiter-facing typography with a comfortable 16–17 px reading base
- Full-width project case studies with alternating architecture panels and larger evidence metrics
- Refined visual system with restrained dual-accent gradients, section indexing, and consistent card geometry

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Validate before deployment

```bash
npm run validate
```

This runs content/source checks, tests, and a production build.

## Production deployment

Deploy the repository to Vercel, Netlify, Cloudflare Pages, or GitHub Pages. Build command: `npm run build`. Output directory: `dist`.

After the final production domain is known, generate canonical metadata and the sitemap:

```bash
npm run seo -- https://your-production-domain.example
npm run validate
```

Commit the generated `index.html` and `public/sitemap.xml` before deploying.

## Information to keep synchronized

When the resume changes, update `src/data/portfolio.js` and replace `public/resume/Rishav_Anand_Resume.pdf`. Keep project metrics conservative and preserve the test environment or methodology in each project repository.
