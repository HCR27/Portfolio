import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { gsap, useGSAP, ScrollTrigger, reduced, lockScroll } from '../lib/anim';
import { projects, archive, safeUrl } from '../data';
import { useApp } from '../lib/store';
import ProjectArt from './ProjectArt';
import { SecHead } from './Sections';

/* ---------------- Work: horizontal pinned gallery ---------------- */
export function Work() {
  const { openCase } = useApp();
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
      const el = track.current!;
      const dist = () => el.scrollWidth - window.innerWidth;
      const tween = gsap.to(el, {
        x: () => -dist(), ease: 'none',
        scrollTrigger: {
          trigger: '.work-pin', start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 0.8, invalidateOnRefresh: true, anticipatePin: 1,
          onUpdate: (s) => gsap.set('.work-progress i', { scaleX: s.progress }),
        },
      });
      gsap.utils.toArray<HTMLElement>('.wcard-art').forEach((art) => {
        gsap.fromTo(art.querySelector('svg'), { xPercent: -8 }, { xPercent: 8, ease: 'none', scrollTrigger: { trigger: art, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true } });
      });
    });
    return () => mm.revert();
  }, { scope: root });

  return (
    <section className="work paper" id="work" ref={root}>
      <div className="work-pin">
        <div className="work-track" ref={track}>
          <div className="work-intro">
            <SecHead n="03" label="Selected work, 2025 — 2026" />
            <h2 className="display"><span>Selected</span><em>work</em></h2>
            <p className="work-hint">{projects.length} case studies — client launches, products and systems. Each one opens into the problem, the architecture and the stack.</p>
            <p className="mono work-scroll">Keep scrolling →</p>
          </div>
          {projects.map((p, i) => (
            <button key={p.id} type="button" className="wcard" data-cursor="View case" aria-label={`Open case study: ${p.title}`}
              onClick={(e) => openCase(i, e.currentTarget.querySelector('.wcard-art')!.getBoundingClientRect())}>
              <div className="wcard-art"><ProjectArt motif={p.motif} tone={p.tone} /></div>
              <div className="wcard-meta">
                <span className="mono">{String(i + 1).padStart(2, '0')}</span>
                <span className="mono">{p.disc}</span>
                <span className="mono">{p.year}</span>
              </div>
              <h3 className="wcard-title">{p.title}</h3>
              <p className="wcard-intro">{p.intro}</p>
            </button>
          ))}
          <div className="wcard end">
            <p className="mono">Archive &amp; experiments</p>
            <ul className="archive-list">
              {archive.map(([t, d, u]) => (
                <li key={t}><a href={safeUrl(u)} target="_blank" rel="noopener noreferrer" data-cursor="Source"><b>{t} ↗</b><span>{d}</span></a></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="work-progress" aria-hidden="true"><i /></div>
      </div>
    </section>
  );
}

/* ---------------- Case study overlay ---------------- */
export function CaseStudy({ index, from, onClose, onNav }: { index: number | null; from: DOMRect | null; onClose: () => void; onNav: (i: number) => void }) {
  const panel = useRef<HTMLDivElement>(null);
  const lastFocus = useRef<Element | null>(null);
  const open = index !== null;

  useEffect(() => {
    if (open) { lastFocus.current = document.activeElement; lockScroll(true); setTimeout(() => panel.current?.focus(), 50); }
    else { lockScroll(false); if (lastFocus.current instanceof HTMLElement) lastFocus.current.focus(); ScrollTrigger.refresh(); }
  }, [open]);
  useEffect(() => { panel.current?.scrollTo({ top: 0 }); }, [index]);

  const trap = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') { e.preventDefault(); onClose(); return; }
    if (e.key !== 'Tab' || !panel.current) return;
    const f = panel.current.querySelectorAll<HTMLElement>('button, a[href]');
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  };

  const vw = typeof window !== 'undefined' ? window.innerWidth : 1, vh = typeof window !== 'undefined' ? window.innerHeight : 1;
  const startClip = from ? `inset(${from.top}px ${vw - from.right}px ${vh - from.bottom}px ${from.left}px round 6px)` : 'inset(100% 0px 0px 0px round 0px)';
  const p = index !== null ? projects[index] : null;
  const n = projects.length;

  return (
    <AnimatePresence>
      {p && index !== null && (
        <motion.div key="case" className="case" role="dialog" aria-modal="true" aria-labelledby="cs-title" onKeyDown={trap}
          initial={{ clipPath: startClip }} animate={{ clipPath: 'inset(0px 0px 0px 0px round 0px)' }} exit={{ clipPath: 'inset(0px 0px 100% 0px round 0px)' }}
          transition={{ duration: reduced ? 0 : 0.95, ease: [0.76, 0, 0.24, 1] }}>
          <div className="case-scroll" ref={panel} tabIndex={-1} data-lenis-prevent>
            <button className="case-close mono" type="button" onClick={onClose} data-cursor="Close">Close ✕</button>
            <motion.article key={p.id} className="cs" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reduced ? 0 : 0.45, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}>
              <div className="cs-cover"><ProjectArt motif={p.motif} tone={p.tone} /></div>
              <div className="cs-head">
                <p className="cs-kicker mono">{p.kicker.map((k) => <span key={k}>{k}</span>)}</p>
                <h2 id="cs-title">{p.title}</h2>
                <p className="cs-intro">{p.intro}</p>
              </div>
              <dl className="cs-facts">{p.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
              <section className="cs-block"><h3>The challenge</h3><p>{p.challenge}</p></section>
              <section className="cs-block"><h3>What I built</h3><ul>{p.approach.map((a) => <li key={a}>{a}</li>)}</ul></section>
              <section className="cs-block"><h3>Architecture</h3>
                <ol className="cs-arch">{p.arch.map(([k, v], i) => <li key={k}><b>{String(i).padStart(2, '0')} · {k}</b><span>{v}</span></li>)}</ol>
              </section>
              <section className="cs-block"><h3>Stack</h3><ul className="cs-tags">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul></section>
              {(p.live || p.code) && (
                <div className="cs-links">
                  {p.live && <a href={safeUrl(p.live)} target="_blank" rel="noopener noreferrer">Visit live site ↗</a>}
                  {p.code && <a href={safeUrl(p.code)} target="_blank" rel="noopener noreferrer">View source ↗</a>}
                </div>
              )}
              <nav className="cs-nav" aria-label="Case studies">
                <button type="button" onClick={() => onNav((index - 1 + n) % n)}><small>← Previous</small><span>{projects[(index - 1 + n) % n].title}</span></button>
                <button type="button" onClick={() => onNav((index + 1) % n)}><small>Next →</small><span>{projects[(index + 1) % n].title}</span></button>
              </nav>
            </motion.article>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
