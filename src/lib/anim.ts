import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';
import { useGSAP } from '@gsap/react';
import type Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, SplitText, ScrambleTextPlugin, useGSAP);
gsap.defaults({ ease: 'expo.out' });

export const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const finePointer = typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/** Shared Lenis instance (null when reduced motion or before init). */
export const scroller: { lenis: Lenis | null } = { lenis: null };

export function scrollToTarget(target: string | number, immediate = false) {
  const el = typeof target === 'string' ? document.querySelector<HTMLElement>(target) : null;
  if (scroller.lenis) scroller.lenis.scrollTo(el ?? (target as number), { duration: immediate ? 0 : 1.6, immediate });
  else if (el) el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  else window.scrollTo({ top: target as number, behavior: reduced ? 'auto' : 'smooth' });
}

export function lockScroll(lock: boolean) {
  document.documentElement.classList.toggle('locked', lock);
  if (scroller.lenis) (lock ? scroller.lenis.stop() : scroller.lenis.start());
}

export { gsap, ScrollTrigger, SplitText, useGSAP };
