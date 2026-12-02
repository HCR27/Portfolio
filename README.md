# Chintan Hirpara — Developer Portfolio

Personal portfolio of **Chintan Hirpara**, Full-Stack Developer (React · Next.js · Node.js · PostgreSQL · AI).

![Preview](assets/img/og.png)

## Features
- Animated hero with typing effect, live terminal and particle-network background
- Skills with category filters, project grid with filters, timeline, research & certifications
- Command palette (`Ctrl/⌘ + K`), light/dark theme, scroll progress, reveal animations
- Fully responsive, keyboard accessible, respects `prefers-reduced-motion`
- No frameworks, no build step, no dependencies — just HTML, CSS and JavaScript

## Security
- Strict **Content-Security-Policy** (`script-src 'self'`, `style-src 'self'`, no inline code, `object-src 'none'`, `frame-ancestors 'none'`)
- Security headers via `vercel.json` (Vercel) and `_headers` (Netlify / Cloudflare Pages): HSTS, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy, COOP, CORP
- Zero third-party scripts, fonts, trackers or analytics → no supply-chain risk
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
- Projects, skills and terminal text: `assets/js/main.js` (top of file)
- About, journey, research, certifications: `index.html`
- Colours: CSS variables at the top of `assets/css/style.css`
- Résumé: replace `assets/Chintan_Hirpara_Resume.pdf`
