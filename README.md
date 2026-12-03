# Chintan Hirpara — Portfolio v2

Personal portfolio of **Chintan Hirpara**, Full-Stack Engineer (React · Next.js · Node.js · PostgreSQL · AI).

![Preview](public/img/og.png)

## Stack
React 19 · TypeScript · Vite · GSAP (ScrollTrigger, SplitText, ScrambleText) · Motion · Lenis smooth scroll · OGL (WebGL)

## Experience
- Column-wipe preloader with counter, split-letter hero over a live **WebGL ink shader** that reacts to the cursor
- Rotating availability badge, scrambled role ticker, live Ahmedabad (IST) clock
- Scroll-velocity marquees, scroll-lit manifesto, 3D tilt portrait with glare
- **Stacked sticky capability cards**, **pinned horizontal work gallery** with parallax art
- Case studies that open from the clicked card (clip-path expansion) — challenge, build, architecture, stack
- **Pinned, scroll-driven architecture walkthrough** ("How a request travels my stack")
- Spotlight bento toolbox, ledger timeline, citation-style publications
- Magnetic contact orb, click sparks, custom blend-mode cursor, ⌘K command palette, curtain-reveal footer
- Fully responsive; honours `prefers-reduced-motion` (no smooth scroll, no preloader, static shader)

## Security
- Strict **Content-Security-Policy** injected at build (`script-src 'self'`, `style-src 'self'`, no inline code, `object-src 'none'`, `worker-src 'none'`) plus `frame-ancestors 'none'` via headers
- Security headers in `vercel.json` / `public/_headers`: HSTS, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy, COOP, CORP
- Everything bundled and self-hosted: **no CDNs, no third-party scripts, no trackers**; fonts self-hosted (SIL OFL)
- Exact-pinned dependencies with lockfile; CI runs `npm ci --ignore-scripts` and `npm audit`
- No `dangerouslySetInnerHTML`; outgoing links allow-listed to `https:`/`mailto:`; `rel="noopener noreferrer"` everywhere
- Email assembled at runtime; phone number not published

## Develop
```bash
npm ci
npm run dev       # http://127.0.0.1:5173
npm run build     # type-check + production build to dist/
npm run preview
```

## Deploy (free)
- **Vercel** (recommended — applies all security headers): import repo; settings come from `vercel.json`.
- **Netlify / Cloudflare Pages**: build `npm run build`, publish `dist`; `_headers` is applied automatically.
- **GitHub Pages**: Settings → Pages → Source: *GitHub Actions*; deploys on push to `main`.

## Edit content
All text, projects and case studies live in `src/data.ts`.
