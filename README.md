# Chintan Hirpara — Developer Portfolio

Personal portfolio of **Chintan Hirpara**, Full-Stack Developer (React · Next.js · Node.js · PostgreSQL · AI).

![Preview](assets/img/og.png)

## Features
- Editorial design system: self-hosted Inter Tight, Instrument Serif and JetBrains Mono; ink/paper palette with one signal-orange accent
- Preloader with counter, split-letter hero, interactive dot-matrix field that bends around the cursor
- Live Ahmedabad (IST) clock, full-screen overlay menu, custom blend-mode cursor with contextual labels
- Scroll-lit manifesto, scroll-velocity marquee, numbered capabilities accordion
- Project index with cursor-following previews and slide-in case studies (challenge, build, architecture, stack)
- Interactive "How a request travels my stack" architecture diagram with an animated packet
- Ledger-style timeline, citation-style publications, toolbox grid
- No frameworks, no build step, no dependencies; responsive, keyboard accessible, respects reduced motion

## Security
- Strict **Content-Security-Policy** (`script-src 'self'`, `style-src 'self'`, no inline code, `object-src 'none'`, `frame-ancestors 'none'`)
- Security headers via `vercel.json` (Vercel) and `_headers` (Netlify / Cloudflare Pages): HSTS, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy, COOP, CORP
- Zero third-party scripts, trackers or analytics; fonts self-hosted (SIL OFL) → no supply-chain risk
- All dynamic content rendered with `textContent` (never `innerHTML`); outgoing URLs whitelisted to `https:`/`mailto:`
- External links use `rel="noopener noreferrer"`
- Email address assembled at runtime to deter scrapers; phone number not published
- `.well-known/security.txt`

## Run locally
```bash
python3 -m http.server 8080
# open http://localhost:8080
```

## Deploy
- **Vercel** (recommended — applies all security headers): import this repo, framework preset "Other", no build command.
- **Netlify / Cloudflare Pages**: publish directory `/`; `_headers` is applied automatically.
- **GitHub Pages**: Settings → Pages → Source: *GitHub Actions*. The workflow in `.github/workflows/deploy.yml` deploys on every push to `main` (GitHub Pages can't set custom headers; the CSP still applies via the `<meta>` tag).

## Edit content
- Projects, case studies, capabilities, stack, architecture: `assets/js/main.js` (DATA section)
- Hero, about, timeline, publications, certifications: `index.html`
- Colours: CSS variables at the top of `assets/css/style.css`
- Résumé: replace `assets/Chintan_Hirpara_Resume.pdf`
