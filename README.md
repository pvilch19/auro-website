# AURO Website

A static HTML, CSS, and JavaScript website for AURO — premium video content for hospitality, travel, and short-term rentals. No build tools, frameworks, or backend are required.

## Project Structure

```
auro-website/
├── index.html          Home page
├── packages.html        Pricing / packages
├── contact.html         Contact form
├── styles.css            All styles
├── script.js              All behavior (nav, modals, form, rendering)
├── js/
│   └── data.js            Editable content: hero copy, sample work,
│                           service cards, services, FAQ, etc.
├── images/                 Logos, favicons, thumbnails
│   └── sample-work/          Homepage sample-card thumbnails
└── videos/                  Placeholder concept video clips
```

This launch package intentionally keeps the public site to three pages: `index.html`, `packages.html`, and `contact.html`. It does not depend on a separate eight-category portfolio page.

## Previewing Locally

Because the site loads `js/data.js` and other files via relative paths, open it through a local server rather than double-clicking the HTML files (some browsers block local `fetch`/module-style loads from `file://`).

**Option A — Python (built into macOS/Linux, and Windows with Python installed):**
```bash
cd auro-website
python3 -m http.server 8000
```
Then open `http://localhost:8000`.

**Option B — Node:**
```bash
npx serve auro-website
```

**Option C — VS Code:** install the "Live Server" extension, right-click `index.html`, and choose "Open with Live Server."

## Where to Replace the Logos

All logo and favicon files live in `images/` and are currently placeholders generated from the brand reference art you supplied:

| File | Used for |
|---|---|
| `images/auro-wordmark-white.png` | Nav bar and footer (white logo on dark background) |
| `images/auro-wordmark-black.png` | Available for any future light-background context |
| `images/auro-icon.png` | The sparkle-O mark on its own, no wordmark |
| `images/favicon.ico` | Legacy favicon (older browsers) |
| `images/favicon.svg` | Modern favicon (referenced first, scales cleanly) |
| `images/favicon.png` | Apple touch icon / fallback |
| `images/og-cover.jpg` | Social share preview image (1200×630) |

Replace any of these with real exported brand assets at the same filenames and everything referencing them updates automatically — no HTML changes needed.

## Where to Add Sample Videos

Every video on the site is currently a short, clearly-labeled placeholder clip generated for this build (you'll see "AURO — CONCEPT PLACEHOLDER" burned into the frame). Replace them before launch:

- **Homepage sample-work cards** (`videos/sample-*.mp4` and matching posters in `images/sample-work/`) — edit the `sampleWork` array in `js/data.js`.
Keep new files as `.mp4` (H.264) for the widest browser support, and keep the same field names in `js/data.js` (`poster`, `video`) — just point them at your new filenames.

**Every video on the site is muted by default** (hover-to-preview and the poster/thumbnail state). If you add a real showreel to the hero section, keep it muted with no autoplay audio, per the brand direction.

## Formspree Contact Form

The contact form is connected to Formspree. In `contact.html`, the form tag reads:

```html
<form id="contact-form" action="https://formspree.io/f/mjybgknw" method="POST" novalidate>
```

If you create a new Formspree form later, replace `mjybgknw` with the new form ID. No JavaScript changes are needed. `script.js` sends real submissions via `fetch()` and shows the thank-you panel only when Formspree returns a successful response.

Until you make that change, submitting the form shows an honest in-page notice — *"This contact form is still being configured. Please email hello@aurovideo.com directly."* — instead of a fake confirmation. This is intentional: the form should never claim to have sent an inquiry that didn't actually go anywhere.

**Alternatives** (comments with exact steps are also in `contact.html`):
- **Web3Forms** — set `action="https://api.web3forms.com/submit"` and add a hidden `access_key` input.
- **Netlify Forms** — add `data-netlify="true"` to the form tag and a hidden `form-name` input; no endpoint needed.

## Deploying to GitHub

1. Create a new repository (e.g. `auro-website`).
2. From inside this folder:
   ```bash
   git init
   git add .
   git commit -m "Initial AURO website"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/auro-website.git
   git push -u origin main
   ```
3. Optional: enable **GitHub Pages** in the repo's Settings → Pages, source = `main` branch, root directory.

## Deploying to Vercel

All paths in this project are relative and root-based, so it deploys with zero configuration.

**Via the Vercel dashboard:**
1. Import the GitHub repository at [vercel.com/new](https://vercel.com/new).
2. Framework preset: **Other** (no build command, no output directory override needed).
3. Deploy.

**Via the CLI:**
```bash
npm install -g vercel
cd auro-website
vercel
```

## Connecting the aurovideo.com Domain

1. In the Vercel project dashboard, go to **Settings → Domains** and add `aurovideo.com` (and `www.aurovideo.com` if desired).
2. Vercel will show the DNS records to add. At your domain registrar:
   - Add the **A record** Vercel provides for the root domain, or
   - Add the **CNAME record** Vercel provides for the `www` subdomain.
3. Wait for DNS propagation (usually minutes, can take up to 24–48 hours).
4. Vercel automatically provisions HTTPS once DNS resolves.

If deploying elsewhere (Netlify, GitHub Pages, etc.), the same idea applies — add the custom domain in that host's dashboard and point your registrar's DNS records at what it gives you.

## Pre-Launch Checklist

- [ ] Replace all placeholder logos and favicons with final exported brand assets
- [ ] Replace all placeholder videos and their poster images with real footage
- [ ] Test a real Formspree submission end-to-end and confirm the notification email arrives
- [ ] Review every price on `packages.html` against current rates
- [ ] Review all copy in `js/data.js` — statistics, sample-work titles, service descriptions — for accuracy before publishing
- [ ] Confirm the "Created for modern hospitality" list and concept-project disclaimer still reflect reality
- [ ] Test keyboard navigation and visible focus states throughout
- [ ] Test the mobile menu, FAQ accordion, video modal, and Project Terms modal on a real phone
- [ ] Run Lighthouse/PageSpeed once real video/image assets are in place (compress before uploading)
- [ ] Confirm `hello@aurovideo.com` is a live, monitored inbox

## What This Project Intentionally Does Not Do

- It does not claim any statistic as a verified result — the service cards on the homepage describe operational facts only (turnaround time, format support, revision policy), not performance outcomes.
- It does not claim any specific client or brand relationship. The "Created for modern hospitality" section describes the type of property AURO serves, not a client list.
- It does not present concept/demo videos as completed client work — every sample is labeled "Concept Project" and the disclaimer is shown wherever concept work appears.
- It does not simulate a successful contact-form submission when no real backend is connected.
