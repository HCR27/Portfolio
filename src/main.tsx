import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles/index.css';

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>);

if (typeof console !== 'undefined') console.log('%cCH — engineered from scratch. Strict CSP, zero trackers.', 'font:12px monospace;color:#ff4d00');
