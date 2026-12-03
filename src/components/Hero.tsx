import { useEffect, useRef } from 'react';
import InkShader from './InkShader';
import { gsap, useGSAP, SplitText, reduced, scrollToTarget } from '../lib/anim';
import { useApp } from '../lib/store';

const roles = ['Full-stack engineer', 'Security-minded builder', 'AI systems developer', 'Production shipper'];

function CircularBadge() {
  const text = 'AVAILABLE FOR WORK • 2026 • OPEN TO ROLES • ';
  return (
    <div className="badge-ring" aria-hidden="true">
      <svg viewBox="0 0 200 200">
        <defs><path id="ring" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" /></defs>
        <text><textPath href="#ring">{text}</textPath></text>
      </svg>
      <span className="live-dot big" />
    </div>
  );
}

export default function Hero() {
  const { ready } = useApp();
  const root = useRef<HTMLElement>(null);
  const role = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    if (!ready) return;
    const split = SplitText.create('.hero-name .split', { type: 'chars', mask: 'chars' });
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    if (reduced) { gsap.set('.hero-fade', { opacity: 1, y: 0 }); return; }
    tl.from(split.chars, { yPercent: 115, duration: 1.4, stagger: 0.035 })
      .fromTo('.hero-fade', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1.2, stagger: 0.08 }, '-=1.0')
      .from('.hero-rule', { scaleX: 0, transformOrigin: 'left', duration: 1.4 }, '-=1.2');

    // scroll: name drifts & shader recedes
    gsap.to('.hero-name', { yPercent: -18, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.hero-bg', { scale: 1.15, opacity: 0.35, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } });
    return () => split.revert();
  }, { scope: root, dependencies: [ready] });

  // scrambled role rotation
  useEffect(() => {
    if (!ready || reduced || !role.current) return;
    let i = 0;
    const id = window.setInterval(() => {
      i = (i + 1) % roles.length;
      gsap.to(role.current, { duration: 1.1, scrambleText: { text: roles[i], chars: '01<>/{}#$*', speed: 0.6 } });
    }, 3200);
    return () => clearInterval(id);
  }, [ready]);

  return (
    <section className="hero" id="top" ref={root}>
      <InkShader className="hero-bg" />
      <div className="hero-top hero-fade">
        <p className="eyebrow"><span className="live-dot" />Available for full-time roles &amp; select freelance — 2026</p>
        <CircularBadge />
      </div>
      <h1 className="hero-name" aria-label="Chintan Hirpara">
        <span className="line"><span className="split" aria-hidden="true">Chintan</span></span>
        <span className="line indent"><em className="split" aria-hidden="true">Hirpara</em></span>
      </h1>
      <div className="hero-rule" />
      <div className="hero-grid">
        <p className="hero-lead hero-fade">
          <span className="mono hero-role" ref={role}>{roles[0]}</span>
          Engineering <em>secure, scalable</em> products — from pixel to production. Typed end&nbsp;to&nbsp;end, least-privilege by default, built to survive real users.
        </p>
        <dl className="hero-meta hero-fade">
          <div><dt>Discipline</dt><dd>Full-stack &amp; security</dd></div>
          <div><dt>Core</dt><dd>TypeScript · React · Node</dd></div>
          <div><dt>Now building</dt><dd>Aetrova — AI brand intel</dd></div>
          <div><dt>Based</dt><dd>Ahmedabad · Remote-ready</dd></div>
        </dl>
      </div>
      <a className="scroll-cue hero-fade" href="#about" onClick={(e) => { e.preventDefault(); scrollToTarget('#about'); }}><span>Scroll</span><i /></a>
    </section>
  );
}
