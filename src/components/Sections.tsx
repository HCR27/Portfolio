import { useRef, useState, type ReactNode } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { gsap, useGSAP, SplitText, ScrollTrigger, reduced, finePointer, scrollToTarget } from '../lib/anim';
import { capabilities, toolbox, timeline, publications, certifications, getEmail, GH, LINKEDIN, RESUME, safeUrl } from '../data';
import { useClock } from './Chrome';

/* ---------------- Section heading ---------------- */
export function SecHead({ n, label }: { n: string; label: string }) {
  return <header className="sec-head" data-reveal><span className="mono">({n})</span><span className="mono">{label}</span></header>;
}
export function Display({ a, b }: { a: string; b: string }) {
  return <h2 className="display" data-split-reveal><span>{a}</span><em>{b}</em></h2>;
}

/* ---------------- Scroll-velocity marquee ---------------- */
export function Velocity({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  const track = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const el = track.current; if (!el || reduced) return;
    let x = 0, dir = reverse ? 1 : -1, boost = 0;
    const st = ScrollTrigger.create({ trigger: el, start: 'top bottom', end: 'bottom top', onUpdate: (s) => { boost = Math.min(Math.abs(s.getVelocity()) / 220, 14); dir = (s.direction === 1 ? -1 : 1) * (reverse ? -1 : 1); } });
    const tick = () => {
      boost *= 0.94;
      x += (0.55 + boost) * dir;
      const half = el.scrollWidth / 2;
      if (half) { if (x <= -half) x += half; if (x > 0) x -= half; }
      gsap.set(el, { x });
    };
    gsap.ticker.add(tick);
    return () => { gsap.ticker.remove(tick); st.kill(); };
  }, []);
  const row = items.flatMap((t, i) => [<span key={'t' + i} className={i % 2 ? 'serif' : ''}>{t}</span>, <b key={'b' + i}>✺</b>]);
  return <div className="band" aria-hidden="true"><div className="band-track" ref={track}>{row}{row.map((r, i) => <span key={'c' + i} className="band-clone">{r}</span>)}</div></div>;
}

/* ---------------- Tilt card ---------------- */
function Tilt({ children, className }: { children: ReactNode; className?: string }) {
  const mx = useMotionValue(0.5), my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [10, -10]), { stiffness: 160, damping: 18 });
  const ry = useSpring(useTransform(mx, [0, 1], [-10, 10]), { stiffness: 160, damping: 18 });
  const gx = useTransform(mx, (v) => `${v * 100}%`), gy = useTransform(my, (v) => `${v * 100}%`);
  return (
    <motion.div className={className} style={{ rotateX: rx, rotateY: ry, transformPerspective: 900, ['--gx' as string]: gx, ['--gy' as string]: gy }}
      onPointerMove={(e) => { if (!finePointer) return; const r = e.currentTarget.getBoundingClientRect(); mx.set((e.clientX - r.left) / r.width); my.set((e.clientY - r.top) / r.height); }}
      onPointerLeave={() => { mx.set(0.5); my.set(0.5); }}>
      {children}
    </motion.div>
  );
}

/* ---------------- About ---------------- */
export function About() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const split = SplitText.create('.manifesto', { type: 'words', wordsClass: 'mw' });
    if (!reduced) gsap.fromTo(split.words, { opacity: 0.12 }, { opacity: 1, ease: 'none', stagger: 0.1, scrollTrigger: { trigger: '.manifesto', start: 'top 80%', end: 'bottom 45%', scrub: true } });
    gsap.utils.toArray<HTMLElement>('[data-count]').forEach((b) => {
      const target = Number(b.dataset.count) || 0, o = { v: 0 };
      ScrollTrigger.create({ trigger: b, start: 'top 90%', once: true, onEnter: () => gsap.to(o, { v: target, duration: reduced ? 0 : 1.8, ease: 'power3.out', onUpdate: () => { b.textContent = String(Math.round(o.v)); } }) });
    });
    return () => split.revert();
  }, { scope: root });

  return (
    <section className="sec about" id="about" ref={root}>
      <SecHead n="01" label="About" />
      <p className="manifesto">I build software the way a security engineer thinks and a product team ships — clear interfaces, typed contracts, validated inputs and least-privilege access from the first commit. From WebGL storefronts to RAG pipelines and role-isolated databases, my work is measured by one thing: it runs in production, for real people, without breaking.</p>
      <div className="about-cols">
        <Tilt className="portrait">
          <div className="portrait-inner" data-cursor="Hello"><span>C</span><span>H</span><i className="glare" /></div>
          <p className="mono portrait-cap">Fig. 01 — Ahmedabad, IN · 23.02°N 72.57°E</p>
        </Tilt>
        <div className="about-text" data-reveal>
          <p>I'm Chintan — a full-stack engineer completing an M.Sc. in Information Technology at Lok Jagruti Kendra University. I've delivered live products for businesses across food manufacturing, construction chemicals and startup consulting, and I'm building an AI platform on Claude, vector search and PostgreSQL.</p>
          <p>My edge is security. Hands-on penetration testing with Burp Suite and Metasploit, and two peer-reviewed papers on AI and cybersecurity, mean I think about the attacker while I design the API — not after the incident.</p>
          <ul className="figures">
            {[[4, 'Live client products'], [2, 'Published papers'], [16, 'Public repositories'], [4, 'Certifications']].map(([n, l]) => (
              <li key={l as string}><b data-count={n}>0</b><span>{l}</span></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Capabilities — stacked sticky cards ---------------- */
export function Capabilities() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    if (reduced) return;
    const cards = gsap.utils.toArray<HTMLElement>('.cap-card');
    cards.forEach((card, i) => {
      if (i === cards.length - 1) return;
      gsap.to(card.querySelector('.cap-inner'), {
        scale: 0.92 + i * 0.012, filter: 'brightness(0.45)', ease: 'none',
        scrollTrigger: { trigger: cards[i + 1], start: 'top bottom', end: 'top 20%', scrub: true },
      });
    });
  }, { scope: root });

  return (
    <section className="sec caps" id="capabilities" ref={root}>
      <SecHead n="02" label="Capabilities" />
      <Display a="What I bring" b="to the team" />
      <div className="cap-stack">
        {capabilities.map((c, i) => (
          <article className="cap-card" key={c.t} style={{ top: `calc(12vh + ${i * 26}px)` }}>
            <div className="cap-inner">
              <div className="cap-top"><span className="mono">({String(i + 1).padStart(2, '0')}) / 05</span><span className="mono">{['Interface', 'Server', 'Defence', 'Intelligence', 'Delivery'][i]}</span></div>
              <h3>{c.t}</h3>
              <div className="cap-body">
                <p>{c.d}</p>
                <ul>{c.s.map((s) => <li key={s}>{s}</li>)}</ul>
              </div>
              <span className="cap-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ---------------- Toolbox — spotlight bento ---------------- */
export function Toolbox() {
  const spot = (e: React.PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--sx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--sy', `${e.clientY - r.top}px`);
  };
  return (
    <section className="sec toolbox" id="toolbox">
      <SecHead n="—" label="Toolbox" />
      <div className="bento">
        {toolbox.map((t) => (
          <article key={t.h} className={`bento-card ${t.span ?? ''}`} onPointerMove={spot} data-reveal>
            <h3 className="mono">{t.h}</h3>
            <ul>{t.items.map((s) => <li key={s}>{s}</li>)}</ul>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ---------------- Record ---------------- */
export function Record() {
  return (
    <section className="sec record" id="record">
      <SecHead n="05" label="Record" />
      <Display a="The" b="record" />
      <h3 className="sub mono" data-reveal>Timeline</h3>
      <ol className="ledger">
        {timeline.map(([y, t, k]) => <li key={t} data-reveal><span className="mono">{y}</span><span>{t}</span><span>{k}</span></li>)}
      </ol>
      <h3 className="sub mono" data-reveal>Publications</h3>
      <ol className="pubs">
        {publications.map((p, i) => (
          <li key={p.t} data-reveal>
            <span className="mono">[{i + 1}]</span>
            <div>
              <p className="pub-title">{p.t}</p>
              <p className="pub-meta">C. Hirpara. <em>ICAICS-2026</em>, Sankalchand Patel University · SPU Journal.</p>
              <p className="pub-links mono">{p.links.map(([l, u]) => <a key={l} className="u" href={safeUrl(u)} target="_blank" rel="noopener noreferrer">{l} ↗</a>)}</p>
            </div>
          </li>
        ))}
      </ol>
      <h3 className="sub mono" data-reveal>Certifications</h3>
      <ul className="certs">
        {certifications.map(([c, o]) => <li key={c} data-reveal><span>{c}</span><span className="mono">{o}</span></li>)}
      </ul>
    </section>
  );
}

/* ---------------- Contact ---------------- */
function Magnetic({ children, className, href, cursor }: { children: ReactNode; className: string; href: string; cursor?: string }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const move = (e: React.PointerEvent) => {
    if (!finePointer || reduced || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    gsap.to(ref.current, { x: (e.clientX - r.left - r.width / 2) * 0.35, y: (e.clientY - r.top - r.height / 2) * 0.35, duration: 0.6, ease: 'power3' });
  };
  const leave = () => ref.current && gsap.to(ref.current, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1, 0.35)' });
  return <a ref={ref} className={className} href={href} onPointerMove={move} onPointerLeave={leave} data-cursor={cursor}>{children}</a>;
}

export function Contact() {
  const email = getEmail();
  const [copied, setCopied] = useState(false);
  const emailRef = useRef<HTMLSpanElement>(null);
  const copy = async () => {
    try { await navigator.clipboard.writeText(email); setCopied(true); setTimeout(() => setCopied(false), 2200); }
    catch { window.location.href = 'mailto:' + email; }
  };
  const scramble = () => { if (!reduced && emailRef.current) gsap.to(emailRef.current, { duration: 0.8, scrambleText: { text: email, chars: 'lowerCase', speed: 0.8 } }); };
  return (
    <section className="contact" id="contact">
      <p className="mono contact-kicker" data-reveal>(06) — Contact</p>
      <h2 className="contact-title" data-split-reveal><span>Let's build</span><em>something that lasts.</em></h2>
      <div className="contact-row" data-reveal>
        <Magnetic className="orb" href={'mailto:' + email} cursor="Write"><span>Get in<br />touch</span></Magnetic>
        <div className="contact-side">
          <button className="email-btn" type="button" onClick={copy} onPointerEnter={scramble} data-cursor="Copy">
            <span ref={emailRef}>{email}</span>
            <small className="mono" aria-live="polite">{copied ? 'Copied to clipboard ✓' : 'Click to copy'}</small>
          </button>
          <ul className="contact-links">
            <li><a className="u" href={GH} target="_blank" rel="noopener noreferrer">GitHub</a></li>
            <li><a className="u" href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            <li><a className="u" href={RESUME} download>Résumé (PDF)</a></li>
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Footer (curtain reveal) ---------------- */
export function Footer() {
  const time = useClock();
  return (
    <div className="ftr-wrap">
      <footer className="ftr">
        <div className="ftr-grid">
          <div><p className="mono ftr-k">Local time</p><p>Ahmedabad — {time} IST</p></div>
          <div><p className="mono ftr-k">Elsewhere</p><p><a className="u" href={GH} target="_blank" rel="noopener noreferrer">GitHub</a> · <a className="u" href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn</a></p></div>
          <div><p className="mono ftr-k">Colophon</p><p>React · GSAP · Motion · Lenis · WebGL</p></div>
          <div><p className="mono ftr-k">Security</p><p>Strict CSP · No trackers · No CDNs</p></div>
        </div>
        <div className="ftr-name" aria-hidden="true">Chintan Hirpara</div>
        <div className="ftr-row mono">
          <span>© {new Date().getFullYear()} — Designed &amp; engineered from scratch</span>
          <a className="u" href="#top" onClick={(e) => { e.preventDefault(); scrollToTarget(0); }}>Back to top ↑</a>
        </div>
      </footer>
    </div>
  );
}
