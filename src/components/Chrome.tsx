/* Global chrome: preloader, cursor, header, overlay menu, click sparks, command palette. */
import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { gsap, useGSAP, finePointer, reduced, scrollToTarget } from '../lib/anim';
import { GH, LINKEDIN, RESUME, getEmail, projects, safeUrl } from '../data';
import { useApp } from '../lib/store';

/* ---------------- Preloader ---------------- */
export function Preloader({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const num = useRef<HTMLSpanElement>(null);
  const words = ['Design', 'Engineer', 'Secure', 'Ship'];

  useGSAP(() => {
    const counter = { v: 0 };
    const tl = gsap.timeline({ onComplete: onDone });
    tl.to(counter, {
      v: 100, duration: 2.2, ease: 'power3.inOut',
      onUpdate: () => { if (num.current) num.current.textContent = String(Math.round(counter.v)).padStart(3, '0'); },
    });
    tl.to('.pl-bar i', { scaleX: 1, duration: 2.2, ease: 'power3.inOut' }, 0);
    const ws = gsap.utils.toArray<HTMLElement>('.pl-word');
    gsap.set(ws, { yPercent: 110, autoAlpha: 1 });
    ws.forEach((w, i) => {
      tl.to(w, { yPercent: 0, duration: 0.5, ease: 'expo.out' }, i * 0.55);
      if (i < ws.length - 1) tl.to(w, { yPercent: -110, duration: 0.4, ease: 'expo.in' }, i * 0.55 + 0.42);
    });
    tl.to('.pl-content', { opacity: 0, y: -30, duration: 0.5, ease: 'power2.in' }, '+=0.1');
    tl.to('.pl-col', { yPercent: -100, duration: 1.1, ease: 'expo.inOut', stagger: 0.07 }, '-=0.2');
  }, { scope: root });

  return (
    <div className="preloader" ref={root} aria-hidden="true">
      <div className="pl-cols">{Array.from({ length: 5 }, (_, i) => <span className="pl-col" key={i} />)}</div>
      <div className="pl-content">
        <div className="pl-top mono"><span>Chintan Hirpara</span><span>Portfolio — Ed. 2026</span></div>
        <div className="pl-words">{words.map((w) => <em className="pl-word" key={w}>{w}</em>)}</div>
        <div className="pl-count"><span ref={num}>000</span></div>
        <div className="pl-bar"><i /></div>
      </div>
    </div>
  );
}

/* ---------------- Cursor ---------------- */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState('');
  const [state, setState] = useState<'idle' | 'big' | 'hide'>('idle');

  useEffect(() => {
    if (!finePointer || !dot.current) return;
    const xTo = gsap.quickTo(dot.current, 'x', { duration: 0.35, ease: 'power3' });
    const yTo = gsap.quickTo(dot.current, 'y', { duration: 0.35, ease: 'power3' });
    const move = (e: PointerEvent) => { xTo(e.clientX); yTo(e.clientY); };
    const over = (e: PointerEvent) => {
      const t = (e.target as Element).closest?.('[data-cursor]');
      if (t) { setLabel(t.getAttribute('data-cursor') || ''); setState('big'); } else setState('idle');
    };
    const leave = () => setState('hide');
    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerover', over);
    document.addEventListener('pointerleave', leave);
    return () => { window.removeEventListener('pointermove', move); document.removeEventListener('pointerover', over); document.removeEventListener('pointerleave', leave); };
  }, []);

  if (!finePointer) return null;
  return (
    <div className={`cursor ${state}`} ref={dot} aria-hidden="true">
      <span className="cursor-dot" />
      <span className="cursor-label">{label}</span>
    </div>
  );
}

/* ---------------- Clock ---------------- */
export function useClock() {
  const fmt = useMemo(() => {
    try { return new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }); } catch { return null; }
  }, []);
  const [now, setNow] = useState(() => (fmt ? fmt.format(new Date()) : ''));
  useEffect(() => { const id = setInterval(() => fmt && setNow(fmt.format(new Date())), 1000); return () => clearInterval(id); }, [fmt]);
  return now;
}

/* ---------------- Header ---------------- */
export function Header({ menuOpen }: { menuOpen: boolean }) {
  const { openMenu, openPalette } = useApp();
  const time = useClock();
  return (
    <header className="hdr">
      <a href="#top" className="hdr-brand" onClick={(e) => { e.preventDefault(); scrollToTarget(0); }} aria-label="Chintan Hirpara — back to top">
        <span className="mono hdr-mark">CH</span><span className="hdr-name">Chintan Hirpara<sup>©</sup></span>
      </a>
      <p className="hdr-role">Full-Stack Engineer<span className="sep">/</span>Ahmedabad, IN</p>
      <div className="hdr-right">
        <p className="hdr-time mono"><span className="live-dot" />AMD {time} IST</p>
        <button className="hdr-k mono" type="button" onClick={openPalette} aria-label="Open command palette" data-cursor="⌘K">⌘K</button>
        <button className="hdr-menu" type="button" aria-expanded={menuOpen} aria-controls="menu" onClick={() => openMenu(!menuOpen)}>
          <span>{menuOpen ? 'Close' : 'Menu'}</span><i /><i />
        </button>
      </div>
    </header>
  );
}

/* ---------------- Overlay menu ---------------- */
export const sections = [
  ['about', 'About'], ['capabilities', 'Capabilities'], ['work', 'Work'], ['process', 'Process'], ['record', 'Record'], ['contact', 'Contact'],
] as const;

export function Menu({ open }: { open: boolean }) {
  const { openMenu } = useApp();
  const time = useClock();
  const go = (id: string) => { openMenu(false); setTimeout(() => scrollToTarget('#' + id), 450); };
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="menu" className="menu" role="dialog" aria-modal="true" aria-label="Site menu"
          initial={{ clipPath: 'inset(0 0 100% 0)' }} animate={{ clipPath: 'inset(0 0 0% 0)' }} exit={{ clipPath: 'inset(100% 0 0% 0)' }}
          transition={{ duration: reduced ? 0 : 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <nav aria-label="Primary">
            <ol className="menu-links">
              {sections.map(([id, label], i) => (
                <li key={id}>
                  <motion.a
                    href={'#' + id} onClick={(e) => { e.preventDefault(); go(id); }}
                    initial={{ y: '110%' }} animate={{ y: 0 }} exit={{ y: '-110%' }}
                    transition={{ duration: 0.9, delay: reduced ? 0 : 0.25 + i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <small>{String(i + 1).padStart(2, '0')}</small>{label}
                  </motion.a>
                </li>
              ))}
            </ol>
          </nav>
          <motion.div className="menu-foot" initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: 0.6 } }} exit={{ opacity: 0 }}>
            <a href={GH} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            <a href={RESUME} download>Résumé ↓</a>
            <a href={'mailto:' + getEmail()}>Email ↗</a>
            <span className="mono menu-time">Ahmedabad — {time} IST</span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ---------------- Click sparks (canvas) ---------------- */
export function ClickSpark() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (reduced) return;
    const cv = ref.current; if (!cv) return;
    const ctx = cv.getContext('2d'); if (!ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = () => { cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    size(); window.addEventListener('resize', size);
    type Spark = { x: number; y: number; a: number; t: number };
    let sparks: Spark[] = []; let raf = 0;
    const draw = (now: number) => {
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      sparks = sparks.filter((s) => now - s.t < 450);
      for (const s of sparks) {
        const p = (now - s.t) / 450, e = p * (2 - p), d = e * 26, len = 10 * (1 - e);
        ctx.strokeStyle = '#a3b899'; ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(s.x + d * Math.cos(s.a), s.y + d * Math.sin(s.a));
        ctx.lineTo(s.x + (d + len) * Math.cos(s.a), s.y + (d + len) * Math.sin(s.a));
        ctx.stroke();
      }
      raf = sparks.length ? requestAnimationFrame(draw) : 0;
    };
    const click = (e: MouseEvent) => {
      const t = performance.now();
      for (let i = 0; i < 8; i++) sparks.push({ x: e.clientX, y: e.clientY, a: (Math.PI * 2 * i) / 8, t });
      if (!raf) raf = requestAnimationFrame(draw);
    };
    window.addEventListener('click', click);
    return () => { window.removeEventListener('click', click); window.removeEventListener('resize', size); cancelAnimationFrame(raf); };
  }, []);
  return <canvas ref={ref} className="sparks" aria-hidden="true" />;
}

/* ---------------- Command palette ---------------- */
interface Cmd { label: string; hint: string; run: () => void }
export function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { openCase } = useApp();
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const lastFocus = useRef<Element | null>(null);

  const cmds = useMemo<Cmd[]>(() => {
    const open = (u: string) => () => { const s = safeUrl(u); if (s) window.open(s, '_blank', 'noopener,noreferrer'); };
    return [
      ...[['#about', 'About'], ['#capabilities', 'Capabilities'], ['#work', 'Work'], ['#process', 'Process'], ['#record', 'Record'], ['#contact', 'Contact']]
        .map(([id, l]) => ({ label: 'Go to ' + l, hint: 'Section', run: () => scrollToTarget(id) })),
      ...projects.map((p, i) => ({ label: p.title, hint: 'Case study', run: () => openCase(i) })),
      { label: 'Copy email address', hint: 'Action', run: () => { void navigator.clipboard?.writeText(getEmail()); } },
      { label: 'Send an email', hint: 'Action', run: () => { window.location.href = 'mailto:' + getEmail(); } },
      { label: 'Download résumé', hint: 'File', run: () => { const a = document.createElement('a'); a.href = RESUME; a.download = ''; document.body.appendChild(a); a.click(); a.remove(); } },
      { label: 'Open GitHub', hint: 'Link', run: open(GH) },
      { label: 'Open LinkedIn', hint: 'Link', run: open(LINKEDIN) },
    ];
  }, [openCase]);

  const list = cmds.filter((c) => c.label.toLowerCase().includes(q.trim().toLowerCase()));
  useEffect(() => {
    if (open) { lastFocus.current = document.activeElement; setQ(''); setSel(0); setTimeout(() => input.current?.focus(), 30); }
    else if (lastFocus.current instanceof HTMLElement) lastFocus.current.focus();
  }, [open]);

  const run = (i: number) => { const c = list[i]; onClose(); if (c) setTimeout(c.run, 120); };
  const key = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setSel((s) => (s + 1) % Math.max(1, list.length)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setSel((s) => (s - 1 + list.length) % Math.max(1, list.length)); }
    else if (e.key === 'Enter') { e.preventDefault(); run(sel); }
    else if (e.key === 'Escape') { e.preventDefault(); onClose(); }
    else if (e.key === 'Tab') e.preventDefault();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="palette" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
          <motion.div className="palette-box" role="dialog" aria-modal="true" aria-label="Command palette"
            initial={{ y: -16, scale: 0.97, opacity: 0 }} animate={{ y: 0, scale: 1, opacity: 1 }} exit={{ y: -8, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 420, damping: 32 }}>
            <input ref={input} value={q} onChange={(e) => { setQ(e.target.value.slice(0, 60)); setSel(0); }} onKeyDown={key}
              placeholder="Search sections, projects, actions…" autoComplete="off" spellCheck={false} maxLength={60}
              role="combobox" aria-expanded="true" aria-controls="palette-list" aria-activedescendant={list.length ? `cmd-${sel}` : undefined} />
            <ul id="palette-list" role="listbox">
              {list.map((c, i) => (
                <li key={c.label} id={`cmd-${i}`} role="option" aria-selected={i === sel} onMouseMove={() => setSel(i)} onClick={() => run(i)}>
                  <span>{c.label}</span><span className="mono">{c.hint}</span>
                </li>
              ))}
              {!list.length && <li className="empty">No results</li>}
            </ul>
            <p className="palette-hint mono">↑↓ navigate · ↵ select · esc close</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
