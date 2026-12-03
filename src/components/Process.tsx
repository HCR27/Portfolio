import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { gsap, useGSAP, ScrollTrigger, reduced } from '../lib/anim';
import { layers } from '../data';
import { SecHead, Display } from './Sections';

const principles = [
  ['P.01', 'Threat-model first', 'Abuse cases are written next to user stories. Auth, rate limits and validation are designed, not bolted on.'],
  ['P.02', 'Types are contracts', 'TypeScript from database row to React prop, so whole classes of bugs never reach review.'],
  ['P.03', 'Least privilege', 'RBAC in the API and Row-Level Security in the database — two locks, not one.'],
  ['P.04', 'Ship, then observe', 'Analytics, logs and real users decide what comes next — not opinions.'],
];

export default function Process() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const pinned = useRef(false);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
      pinned.current = true;
      const st = ScrollTrigger.create({
        trigger: '.arch-pin', start: 'top top', end: () => '+=' + window.innerHeight * 2.4, pin: true, scrub: true,
        onUpdate: (s) => {
          setActive(Math.min(layers.length - 1, Math.floor(s.progress * layers.length)));
          gsap.set('.rail-fill', { scaleY: s.progress });
          gsap.set('.packet', { top: `${s.progress * 100}%` });
        },
      });
      return () => { pinned.current = false; st.kill(); };
    });
    return () => mm.revert();
  }, { scope: root });

  const L = layers[active];
  return (
    <section className="sec process" id="process" ref={root}>
      <SecHead n="04" label="Process" />
      <Display a="How a request" b="travels my stack" />
      <div className="arch-pin">
        <p className="process-lead">Every system I ship follows the same reference path. {reduced ? 'Tap' : 'Scroll through, or tap'} a layer to see what I enforce there.</p>
        <div className="arch">
          <div className="arch-rail" aria-hidden="true"><i className="rail-fill" /><b className="packet" /></div>
          <ol className="arch-nodes">
            {layers.map((l, i) => (
              <li key={l.k}>
                <button type="button" className={`arch-node ${i === active ? 'on' : ''} ${i < active ? 'past' : ''}`} aria-pressed={i === active}
                  onClick={() => setActive(i)} onPointerEnter={() => { if (!pinned.current) setActive(i); }} data-cursor="Inspect">
                  <span className="k mono">{l.k}</span><span className="l">{l.l}</span><span className="s mono">{l.s}</span>
                </button>
              </li>
            ))}
          </ol>
          <div className="arch-detail" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.div key={L.k} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: reduced ? 0 : 0.35 }}>
                <p className="mono arch-k">{L.k} — {L.l}</p>
                <h3>{L.h}</h3>
                <p>{L.p}</p>
                <ul>{L.b.map((b) => <li key={b} className="mono">{b}</li>)}</ul>
              </motion.div>
            </AnimatePresence>
            <p className="arch-count mono" aria-hidden="true"><b>{String(active + 1).padStart(2, '0')}</b> / {String(layers.length).padStart(2, '0')}</p>
          </div>
        </div>
      </div>
      <ol className="principles">
        {principles.map(([k, h, p]) => <li key={k} data-reveal><span className="mono">{k}</span><h3>{h}</h3><p>{p}</p></li>)}
      </ol>
    </section>
  );
}
