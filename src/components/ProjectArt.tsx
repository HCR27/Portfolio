import type { ReactElement } from 'react';
import type { Motif } from '../data';

const W = 'rgba(255,255,255,.5)';
const A = '#a3b899';

/** Generative SVG cover art — one visual language per project, no image files. */
export default function ProjectArt({ motif, tone, label }: { motif: Motif; tone: string; label?: string }) {
  const els: ReactElement[] = [];
  let k = 0;
  const add = (e: ReactElement) => els.push(<g key={k++}>{e}</g>);

  if (motif === 'orbit') for (let i = 1; i < 8; i++) add(<circle cx={200} cy={150} r={i * 24} fill="none" stroke={i === 4 ? A : W} strokeWidth={i === 4 ? 1.6 : 0.6} className={i === 4 ? 'art-spin' : undefined} strokeDasharray={i === 4 ? '4 6' : undefined} />);
  if (motif === 'waves') for (let i = 0; i < 10; i++) add(<path d={`M0 ${60 + i * 20} C 100 ${10 + i * 20}, 300 ${120 + i * 20}, 400 ${60 + i * 20}`} fill="none" stroke={i === 5 ? A : W} strokeWidth={i === 5 ? 1.8 : 0.6} />);
  if (motif === 'grid') for (let i = 0; i < 7; i++) for (let j = 0; j < 4; j++) add(<rect x={40 + i * 46} y={58 + j * 46} width={34} height={34} fill={(i + j * 2) % 7 === 0 ? A : 'none'} stroke={W} strokeWidth={0.6} />);
  if (motif === 'bars') for (let i = 0; i < 13; i++) { const h = 30 + ((i * 37) % 160); add(<rect x={40 + i * 25} y={250 - h} width={13} height={h} fill={i === 8 ? A : 'none'} stroke={W} strokeWidth={0.6} />); }
  if (motif === 'nodes') {
    const p = [[70, 90], [200, 55], [330, 100], [120, 210], [280, 215], [200, 140]];
    p.forEach((a, x) => p.forEach((b, y) => { if (x < y) add(<line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={W} strokeWidth={0.5} />); }));
    p.forEach((c, x) => add(<circle cx={c[0]} cy={c[1]} r={x === 5 ? 8 : 4} fill={x === 5 ? A : '#fff'} />));
  }
  if (motif === 'stack') for (let i = 0; i < 6; i++) add(<path d={`M200 ${55 + i * 28} l120 32 l-120 32 l-120 -32 z`} fill={i === 0 ? A : 'none'} stroke={W} strokeWidth={0.7} />);
  if (motif === 'rings') for (let i = 0; i < 5; i++) add(<circle cx={150 + i * 25} cy={150} r={72} fill="none" stroke={i === 2 ? A : W} strokeWidth={i === 2 ? 1.6 : 0.6} />);
  if (motif === 'lines') for (let i = 0; i < 17; i++) add(<line x1={56 + i * 18} y1={55} x2={56 + i * 18} y2={245 - (i % 4) * 24} stroke={i === 9 ? A : W} strokeWidth={i === 9 ? 3 : 1.2} />);

  return (
    <div className="art" style={{ background: tone }}>
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">{els}</svg>
      {label && <span className="art-label">{label}</span>}
    </div>
  );
}
