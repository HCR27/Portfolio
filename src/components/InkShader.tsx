import { useEffect, useRef } from 'react';
import { Renderer, Program, Mesh, Triangle } from 'ogl';
import { reduced } from '../lib/anim';

const vertex = /* glsl */ `
attribute vec2 uv;
attribute vec2 position;
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position, 0.0, 1.0); }
`;

/* Domain-warped fBm "ink in water", lit by an ember that follows the pointer. */
const fragment = /* glsl */ `
precision highp float;
uniform float uTime;
uniform vec2 uRes;
uniform vec2 uMouse;
uniform float uHover;
varying vec2 vUv;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  mat2 r = mat2(0.8, -0.6, 0.6, 0.8);
  for (int i = 0; i < 6; i++) { v += a * noise(p); p = r * p * 2.03 + 0.17; a *= 0.5; }
  return v;
}

void main() {
  vec2 uv = vUv;
  float aspect = uRes.x / uRes.y;
  vec2 p = (uv - 0.5) * vec2(aspect, 1.0) * 2.2;
  vec2 m = (uMouse - 0.5) * vec2(aspect, 1.0) * 2.2;
  float t = uTime * 0.045;

  float md = length(p - m);
  p += (p - m) * 0.18 * exp(-md * 2.2) * uHover;

  vec2 q = vec2(fbm(p + t), fbm(p + vec2(5.2, 1.3) - t));
  vec2 r = vec2(fbm(p + 3.5 * q + vec2(1.7, 9.2) + t * 1.4), fbm(p + 3.5 * q + vec2(8.3, 2.8) - t));
  float f = fbm(p + 3.0 * r);

  vec3 ink = vec3(0.039, 0.039, 0.039);
  vec3 smoke = vec3(0.16, 0.15, 0.14);
  vec3 ember = vec3(0.64, 0.72, 0.60);

  vec3 col = mix(ink, smoke, smoothstep(0.35, 0.95, f));
  col = mix(col, vec3(0.32, 0.30, 0.27), smoothstep(0.75, 1.0, f * length(q)) * 0.6);
  float glow = exp(-md * 1.6) * (0.35 + 0.65 * uHover);
  col += ember * glow * smoothstep(0.35, 0.85, f) * 0.6;
  col += ember * pow(smoothstep(0.62, 1.0, length(r)), 3.0) * 0.12;

  float vig = smoothstep(1.35, 0.25, length((uv - 0.5) * vec2(aspect * 0.8, 1.0)));
  col *= mix(0.35, 1.0, vig);
  col += (hash(uv * uRes + fract(uTime)) - 0.5) * 0.035;
  gl_FragColor = vec4(col, 1.0);
}
`;

export default function InkShader({ className }: { className?: string }) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let renderer: Renderer;
    try {
      renderer = new Renderer({ dpr: Math.min(window.devicePixelRatio || 1, 1.5), alpha: false, antialias: false, powerPreference: 'low-power' });
    } catch {
      el.classList.add('no-webgl');
      return;
    }
    const gl = renderer.gl;
    gl.clearColor(0.039, 0.039, 0.039, 1);
    el.appendChild(gl.canvas);
    gl.canvas.setAttribute('aria-hidden', 'true');

    const program = new Program(gl, {
      vertex,
      fragment,
      uniforms: { uTime: { value: 0 }, uRes: { value: [1, 1] }, uMouse: { value: [0.62, 0.45] }, uHover: { value: 0 } },
    });
    const mesh = new Mesh(gl, { geometry: new Triangle(gl), program });

    const resize = () => {
      const { width, height } = el.getBoundingClientRect();
      renderer.setSize(width, height);
      program.uniforms.uRes.value = [width, height];
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);

    const target = { x: 0.62, y: 0.45, h: 0 };
    const cur = { x: 0.62, y: 0.45, h: 0 };
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      target.x = (e.clientX - r.left) / r.width;
      target.y = 1 - (e.clientY - r.top) / r.height;
      target.h = 1;
    };
    const onLeave = () => { target.h = 0; };
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);

    let visible = true;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(el);

    let raf = 0;
    const start = performance.now();
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!visible || document.hidden) return;
      cur.x += (target.x - cur.x) * 0.06;
      cur.y += (target.y - cur.y) * 0.06;
      cur.h += (target.h - cur.h) * 0.04;
      program.uniforms.uTime.value = (now - start) / 1000;
      program.uniforms.uMouse.value = [cur.x, cur.y];
      program.uniforms.uHover.value = cur.h;
      renderer.render({ scene: mesh });
    };
    if (reduced) {
      program.uniforms.uTime.value = 12;
      renderer.render({ scene: mesh });
    } else raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      gl.canvas.remove();
    };
  }, []);

  return <div ref={host} className={className} aria-hidden="true" />;
}
