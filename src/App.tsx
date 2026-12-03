import { useCallback, useEffect, useMemo, useState } from 'react';
import Lenis from 'lenis';
import { gsap, useGSAP, ScrollTrigger, SplitText, reduced, scroller, lockScroll } from './lib/anim';
import { Ctx } from './lib/store';
import { Preloader, Cursor, Header, Menu, ClickSpark, CommandPalette } from './components/Chrome';
import Hero from './components/Hero';
import { Velocity, About, Capabilities, Toolbox, Record, Contact, Footer } from './components/Sections';
import { Work, CaseStudy } from './components/Work';
import Process from './components/Process';

const seen = (() => { try { return sessionStorage.getItem('ch-seen') === '1'; } catch { return false; } })();

export default function App() {
  const skipIntro = reduced || seen;
  const [ready, setReady] = useState(skipIntro);
  const [loading, setLoading] = useState(!skipIntro);
  const [menu, setMenu] = useState(false);
  const [palette, setPalette] = useState(false);
  const [caseIdx, setCaseIdx] = useState<number | null>(null);
  const [caseFrom, setCaseFrom] = useState<DOMRect | null>(null);

  /* Smooth scroll (Lenis) driven by GSAP's ticker so ScrollTrigger stays in sync. */
  useEffect(() => {
    if (reduced) return;
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, autoRaf: false });
    scroller.lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    const raf = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(raf); lenis.destroy(); scroller.lenis = null; };
  }, []);

  useEffect(() => { lockScroll(loading || menu); }, [loading, menu]);

  const finishIntro = useCallback(() => {
    try { sessionStorage.setItem('ch-seen', '1'); } catch { /* storage blocked */ }
    setReady(true);
    setTimeout(() => setLoading(false), 50);
  }, []);

  /* Global reveal system. */
  useGSAP(() => {
    if (!ready) return;
    const splits: SplitText[] = [];
    if (!reduced) {
      ScrollTrigger.batch('[data-reveal]', {
        start: 'top 88%', once: true,
        onEnter: (els) => gsap.fromTo(els, { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 1.3, stagger: 0.07, ease: 'expo.out', overwrite: true }),
      });
      gsap.set('[data-reveal]', { opacity: 0 });
      gsap.utils.toArray<HTMLElement>('[data-split-reveal]').forEach((el) => {
        const s = SplitText.create(el.children, { type: 'lines', mask: 'lines' });
        splits.push(s);
        gsap.from(s.lines, { yPercent: 110, duration: 1.5, stagger: 0.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 85%' } });
      });
    }
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener('load', refresh);
    return () => { splits.forEach((s) => s.revert()); window.removeEventListener('load', refresh); };
  }, { dependencies: [ready] });

  /* Keyboard shortcuts. */
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setPalette((p) => !p); }
      else if (e.key === 'Escape') { if (menu) setMenu(false); }
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [menu]);

  const ctx = useMemo(() => ({
    ready,
    openCase: (i: number, from?: DOMRect) => { setMenu(false); setCaseFrom(from ?? null); setCaseIdx(i); },
    openPalette: () => setPalette(true),
    openMenu: (o: boolean) => setMenu(o),
  }), [ready]);

  return (
    <Ctx.Provider value={ctx}>
      <a className="skip" href="#main">Skip to content</a>
      {loading && <Preloader onDone={finishIntro} />}
      <div className="grain" aria-hidden="true" />
      <Cursor />
      <ClickSpark />
      <Header menuOpen={menu} />
      <Menu open={menu} />
      <main id="main">
        <Hero />
        <Velocity items={['Secure by design', 'Typed end to end', 'Shipped to production', 'AI-native', 'OWASP-aligned', 'Pixel-precise']} />
        <About />
        <Capabilities />
        <Work />
        <Process />
        <Velocity reverse items={['React', 'Next.js', 'Node.js', 'TypeScript', 'PostgreSQL', 'Claude', 'GSAP', 'WebGL']} />
        <Toolbox />
        <Record />
        <Contact />
      </main>
      <Footer />
      <CaseStudy index={caseIdx} from={caseFrom} onClose={() => setCaseIdx(null)} onNav={(i) => { setCaseFrom(null); setCaseIdx(i); }} />
      <CommandPalette open={palette} onClose={() => setPalette(false)} />
    </Ctx.Provider>
  );
}
