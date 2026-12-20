# PulseForge Digital

Responsive multi-page digital marketing agency website built with **React 19**, **Vite 8**, and **Tailwind CSS v4**.

## Project Structure

~~~text
pulseforge-digital/
├── .gitignore
├── index.html
├── package.json
├── README.md
├── vercel.json
├── vite.config.js
└── src/
    ├── App.jsx
    ├── index.css
    └── main.jsx
~~~

## Requirements

- **Node.js** `>=20.19.0` (or `>=22.12.0` LTS recommended)

## Commands

~~~bash
npm install      # Install dependencies
npm run dev      # Start local dev server
npm run build    # Build production bundle into dist/
npm run preview  # Preview the production build locally
~~~

## Client Customization

- **Branding, contact info, images & stats:** Edit `SITE_CONFIG` at the top of `src/App.jsx`.
- **Services, pricing, case studies, blog posts & team:** Update the data arrays directly below `SITE_CONFIG` in `src/App.jsx`.
- **Forms:** Wire the newsletter, consultation modal, contact form, careers modal, and feedback submission handlers to Formspree, Web3Forms, or Resend before handover.
- **Deployment:** Push to GitHub and import into Vercel (auto-configured via `vercel.json`).
