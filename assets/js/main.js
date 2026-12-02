/* =========================================================
 * Chintan Hirpara — Portfolio · Ed. 2026
 * Vanilla JS, zero dependencies. All dynamic content is built with
 * createElement / textContent (never innerHTML) — data cannot inject markup.
 * ========================================================= */
(function () {
  'use strict';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var root = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var SVGNS = 'http://www.w3.org/2000/svg';

  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    if (attrs) for (var k in attrs) {
      if (!Object.prototype.hasOwnProperty.call(attrs, k) || attrs[k] == null) continue;
      if (k === 'text') n.textContent = attrs[k];
      else if (k === 'class') n.className = attrs[k];
      else n.setAttribute(k, attrs[k]);
    }
    (kids || []).forEach(function (c) { if (c) n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return n;
  }
  function svg(tag, attrs) { var n = document.createElementNS(SVGNS, tag); for (var k in attrs) n.setAttribute(k, attrs[k]); return n; }
  function safeUrl(u) {
    try { var p = new URL(u, location.href); return (p.protocol === 'https:' || p.protocol === 'mailto:') ? p.href : null; }
    catch (e) { return null; }
  }
  function store(type, key, val) {
    try { var s = window[type]; if (val === undefined) return s.getItem(key); s.setItem(key, val); } catch (e) { return null; }
  }
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };

  /* =========================================================
   * DATA
   * ========================================================= */
  var GH = 'https://github.com/ChintanHirpara2707/';

  var capabilities = [
    { t: 'Frontend engineering', d: 'Interfaces that feel instant and read like editorial design — server-rendered where it matters, animated where it helps, accessible everywhere.', s: ['React', 'Next.js App Router', 'Angular', 'Astro', 'TypeScript', 'Tailwind', 'Framer Motion', 'GSAP', 'WebGL / GLSL', 'React Native'] },
    { t: 'Backend & API design', d: 'Typed, versionable REST APIs with clean MVC boundaries, validation at the edge of every handler and predictable error contracts.', s: ['Node.js', 'Express', 'NestJS', 'REST', 'MVC', 'PostgreSQL', 'MongoDB', 'MySQL', 'Supabase'] },
    { t: 'Security engineering', d: 'Security as a design input: authentication, authorisation, Row-Level Security and OWASP Top 10 mitigations designed in, then verified with real tooling.', s: ['OWASP Top 10', 'JWT / OAuth', 'RBAC', 'Row-Level Security', 'Input validation', 'Burp Suite', 'Metasploit', 'Secure SDLC'] },
    { t: 'Applied AI systems', d: 'LLM features that hold up in production — retrieval-augmented generation, embeddings and vector search grounded in your own data.', s: ['Claude API', 'OpenAI', 'Gemini', 'RAG', 'Embeddings', 'Vector search', 'Local/offline models'] },
    { t: 'Cloud, delivery & ops', d: 'From domain and DNS to deploy pipeline and analytics — I own the path to production, not just the code.', s: ['AWS Lightsail & S3', 'Cloudflare R2', 'Vercel', 'cPanel', 'DNS', 'PostHog', 'Git', 'Linux'] }
  ];

  var projects = [
    {
      id: 'aetrova', title: 'Aetrova', disc: 'AI platform · Backend', year: '2026', v: 'v4', motif: 'orbit',
      kicker: ['AI platform', 'In development', 'Lead engineer'],
      intro: 'An AI-powered brand intelligence platform that gives large language models real, retrievable context about a brand.',
      facts: [['Role', 'Architecture & build'], ['Type', 'Product'], ['Infra', 'AWS Lightsail'], ['Status', 'In development']],
      challenge: 'Generic LLM output knows nothing about a specific brand. The platform needed to retrieve the right brand context at query time and feed it to the model — fast, and without leaking one tenant\'s data into another\'s answers.',
      approach: ['Claude LLM integration behind a typed Node.js / TypeScript service layer', 'Vector search for brand-context retrieval (retrieval-augmented generation)', 'PostgreSQL for structured data, Cloudflare R2 for object storage', 'Developer CLI for operating and testing the platform', 'Deployed on AWS Lightsail'],
      arch: [['Client', 'Web app · Developer CLI'], ['API', 'Node.js · TypeScript'], ['Retrieval', 'Embeddings · Vector search'], ['Model', 'Claude LLM'], ['Storage', 'PostgreSQL · Cloudflare R2'], ['Infra', 'AWS Lightsail']],
      stack: ['Node.js', 'TypeScript', 'PostgreSQL', 'Vector Search', 'Claude API', 'Cloudflare R2', 'AWS Lightsail']
    },
    {
      id: 'renol', title: 'Renol Foods', disc: 'Client · Creative dev', year: '2026', v: 'v1', motif: 'waves',
      kicker: ['Client project', 'Live', 'Design & engineering'],
      intro: 'A responsive website for a food-powder manufacturer, built around an interactive WebGL product showcase.',
      facts: [['Role', 'Design & build'], ['Client', 'Renol Foods'], ['Catalogue', '37 products · 6 categories'], ['Hosting', 'Vercel']],
      challenge: 'Make powdered food products feel tactile and premium on screen while keeping a 37-product catalogue fast, filterable and easy to enquire about.',
      approach: ['Scroll- and drag-driven product showcase with GSAP', 'WebGL shader-rendered 3D fruit carousel with particle effects', 'Filterable product listing across 6 categories', 'Licence badges and a WhatsApp-based enquiry flow', 'Static-first Astro build deployed on Vercel'],
      arch: [['Build', 'Astro · TypeScript'], ['Motion', 'GSAP · WebGL (GLSL)'], ['UI', 'Tailwind CSS'], ['Conversion', 'WhatsApp enquiry'], ['Edge', 'Vercel CDN']],
      stack: ['Astro', 'TypeScript', 'Tailwind CSS', 'GSAP', 'WebGL', 'GLSL', 'Vercel'],
      live: 'https://renolfoods.com'
    },
    {
      id: 'terrafido', title: 'Terrafido Impex', disc: 'Client · B2B web', year: '2026', v: 'v2', motif: 'grid',
      kicker: ['Client project', 'Live', 'Full build'],
      intro: 'A B2B corporate website for a PAN-India construction-chemical supplier.',
      facts: [['Role', 'Design & build'], ['Client', 'Terrafido Impex'], ['Catalogue', '9 products'], ['Hosting', 'Vercel']],
      challenge: 'Present technical construction chemicals with enough credibility for B2B buyers — certifications, machinery and products — and turn visits into qualified enquiries.',
      approach: ['Next.js App Router with TypeScript', '9-product catalogue, machinery gallery and ISO certification showcase', 'Framer Motion animations and shadcn/ui components', 'WhatsApp inquiry flow for fast B2B leads'],
      arch: [['Framework', 'Next.js App Router'], ['UI', 'Tailwind · shadcn/ui'], ['Motion', 'Framer Motion'], ['Conversion', 'WhatsApp inquiry'], ['Edge', 'Vercel']],
      stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'shadcn/ui', 'Vercel'],
      live: 'https://terrafidoimpex.com'
    },
    {
      id: 'startup24', title: 'Startup24 Support', disc: 'Client · Full-stack', year: '2025', v: 'v6', motif: 'bars',
      kicker: ['Client project', 'Live', 'Full-stack & deployment'],
      intro: 'A production consultancy platform with a custom admin dashboard, media storage and product analytics.',
      facts: [['Role', 'Full-stack & DevOps'], ['Client', 'Startup24 Support'], ['Data', 'PostgreSQL · S3'], ['Hosting', 'Hostinger cPanel']],
      challenge: 'Give a non-technical team full control of their content while keeping the public site fast and measurable — and own the deployment end to end.',
      approach: ['Next.js with mixed SSR / CSR rendering', 'Custom admin dashboard backed by PostgreSQL', 'AWS S3 media storage', 'PostHog analytics', 'Full Hostinger cPanel deployment including domain and DNS configuration'],
      arch: [['Client', 'Next.js SSR / CSR'], ['Admin', 'Custom dashboard'], ['Data', 'PostgreSQL'], ['Media', 'AWS S3'], ['Insight', 'PostHog'], ['Infra', 'cPanel · DNS']],
      stack: ['Next.js', 'PostgreSQL', 'AWS S3', 'shadcn/ui', 'PostHog', 'cPanel'],
      live: 'https://startup24support.com'
    },
    {
      id: 'adhyay', title: 'Adhyay Placement', disc: 'Mobile · Data security', year: '2026', v: 'v5', motif: 'nodes',
      kicker: ['Product', 'In progress', 'Mobile + web'],
      intro: 'A recruitment platform with three user roles, where the database itself guarantees each role sees only its own data.',
      facts: [['Role', 'Full-stack'], ['Roles', '3 user roles'], ['Schema', '7 related tables'], ['Security', 'Row-Level Security']],
      challenge: 'Students, recruiters and administrators share one database. A single missed check in application code could expose private data — so isolation had to live in the database too.',
      approach: ['Normalized PostgreSQL schema of 7 related tables', 'Supabase Row-Level Security policies per role', 'Role-based authentication with JWT', 'React Native + Expo client in TypeScript'],
      arch: [['Client', 'React Native · Expo'], ['Auth', 'Supabase Auth · JWT'], ['Policy', 'Row-Level Security'], ['Data', 'PostgreSQL (7 tables)']],
      stack: ['React Native', 'Expo', 'TypeScript', 'Supabase', 'PostgreSQL', 'RLS', 'JWT'],
      live: 'https://adhyayplacement.vercel.app', code: GH + 'adhyay_placement_portal'
    },
    {
      id: 'wms', title: 'Warehouse OS', disc: 'Full-stack · RBAC', year: '2026', v: 'v3', motif: 'stack',
      kicker: ['Full-stack system', 'Open source', 'MEAN / MERN'],
      intro: 'A warehouse service and inventory management system with real-time tracking and role-specific permissions.',
      facts: [['Role', 'Architecture & build'], ['API', '10+ secure endpoints'], ['Auth', 'JWT · RBAC'], ['Pattern', 'MVC']],
      challenge: 'Warehouse staff, managers and admins need different views of the same live inventory — without any role reaching data it should not.',
      approach: ['10+ secure REST endpoints with JWT authentication', 'Role-based access control aligned with OWASP Top 10', 'Real-time inventory tracking', 'Backend structured as routes → controllers → models'],
      arch: [['Client', 'Angular / React'], ['API', 'Express REST'], ['Auth', 'JWT · RBAC middleware'], ['Logic', 'Controllers · Models'], ['Data', 'MongoDB']],
      stack: ['Angular', 'React', 'Node.js', 'Express', 'MongoDB', 'JWT', 'RBAC'],
      code: GH + 'Warehouse-Management-System'
    },
    {
      id: 'adhyaksh', title: 'Adhyaksh', disc: 'AI · Local-first desktop', year: '2026', v: 'v7', motif: 'rings',
      kicker: ['AI assistant', 'Open source', 'Local-first'],
      intro: 'A private, local-first desktop assistant for Windows that understands English, Hindi, Gujarati, Hinglish and Gujlish.',
      facts: [['Role', 'Solo build'], ['Platform', 'Windows desktop'], ['Languages', '5 incl. code-mixed'], ['Privacy', 'Offline-first']],
      challenge: 'Most assistants send everything to the cloud and only understand English. This one needed to run privately on the user\'s machine and understand how people in Gujarat actually speak.',
      approach: ['Offline voice and vision', 'RAG notebooks over the user\'s own documents', 'Desktop HUD interface', 'Support for code-mixed Hinglish and Gujlish'],
      arch: [['Input', 'Voice · Vision · Text'], ['Language', 'EN · HI · GU · mixed'], ['Memory', 'RAG notebooks'], ['Output', 'Desktop HUD']],
      stack: ['Python', 'LLM', 'RAG', 'Speech', 'Vision'],
      code: GH + 'adhyaksh_claude'
    },
    {
      id: 'lms', title: 'Library System', disc: 'MERN · Secure APIs', year: '2025', v: 'v8', motif: 'lines',
      kicker: ['Full-stack system', 'Open source', 'MERN'],
      intro: 'A library platform where admins and members manage books, issues, returns, fines and reports.',
      facts: [['Role', 'Full-stack'], ['Auth', 'JWT · RBAC'], ['Users', 'Admins & members'], ['Focus', 'SQLi / XSS hardening']],
      challenge: 'Two very different user types share one system, and every form is a potential injection point.',
      approach: ['React frontend with Express REST APIs on MongoDB', 'JWT login with admin / member role separation', 'Input validation and parameterised queries to eliminate SQL injection and XSS', 'Admin dashboard with fines and reports'],
      arch: [['Client', 'React'], ['API', 'Express REST'], ['Auth', 'JWT · RBAC'], ['Data', 'MongoDB']],
      stack: ['MongoDB', 'Express', 'React', 'Node.js', 'JWT', 'RBAC'],
      code: GH + 'LibraryManagementSystem'
    }
  ];

  var archive = [
    ['CyberShield', 'Full-stack vulnerability tracker', GH + 'cybershield'],
    ['PasswordShield', 'Strength, generation & leak checks', GH + 'PasswordShield'],
    ['Attire', 'AI wardrobe & outfit organiser', GH + 'Attire'],
    ['Metro Hacks Brief', 'Transit ridership anomaly brief', GH + 'metro-hacks-morning-brief'],
    ['Document Q&A Chat', 'Chat with your documents', GH + 'document_qa_chat'],
    ['Rustom Car Dealer', 'Django dealership, customer & admin', GH + 'RustomCarDealer'],
    ['Music Player', 'Android · Kotlin', GH + 'MusicPlayer'],
    ['Daily Thought', 'Android · Kotlin', GH + 'DailyThought'],
    ['To-Do', 'Android · Kotlin', GH + 'ToDoApp']
  ];

  var stack = [
    ['Languages', ['TypeScript', 'JavaScript', 'SQL', 'Python', 'Kotlin', 'Java', 'HTML / CSS']],
    ['Frontend', ['React', 'Next.js', 'Angular', 'Astro', 'Redux Toolkit', 'Tailwind', 'GSAP · WebGL']],
    ['Backend', ['Node.js', 'Express', 'NestJS', 'REST', 'MVC', 'React Native']],
    ['Data', ['PostgreSQL', 'MongoDB', 'MySQL', 'Supabase', 'Firebase', 'Vector DB']],
    ['Security', ['OWASP Top 10', 'JWT / OAuth', 'RBAC · RLS', 'Burp Suite', 'Metasploit', 'Kali Linux']],
    ['Cloud & tools', ['AWS', 'Cloudflare R2', 'Vercel', 'Git · GitHub', 'Postman', 'PostHog', 'Jira']]
  ];

  var layers = [
    { k: 'L0', l: 'Edge & CDN', s: 'Vercel · Cloudflare', h: 'The perimeter', p: 'Requests hit a CDN first. Static assets are cached, TLS is enforced and security headers are applied before any code runs.', b: ['HTTPS only + HSTS', 'Strict Content-Security-Policy', 'Frame, MIME & referrer headers'] },
    { k: 'L1', l: 'Client', s: 'React · Next.js', h: 'Fast, honest UI', p: 'Server-render what search engines and first paint need; hydrate only what must be interactive. The client never holds secrets.', b: ['SSR / static where possible', 'No secrets in bundles', 'Escaped output — no raw HTML'] },
    { k: 'L2', l: 'Auth', s: 'JWT · OAuth', h: 'Who are you?', p: 'Short-lived tokens, verified on every request. Sessions are revocable and credentials never touch logs.', b: ['Signed, expiring tokens', 'Hashed credentials', 'Rate-limited sign-in'] },
    { k: 'L3', l: 'API', s: 'Node · Express · Nest', h: 'What may you do?', p: 'Every handler validates its input against a schema and checks role-based permissions before touching data.', b: ['Schema validation on every route', 'RBAC middleware', 'Uniform error contracts'] },
    { k: 'L4', l: 'Data', s: 'PostgreSQL · Mongo', h: 'Second lock', p: 'Parameterised queries only. Where the platform allows, Row-Level Security makes the database itself refuse cross-role reads.', b: ['Parameterised queries', 'Row-Level Security policies', 'Least-privilege DB roles'] },
    { k: 'L5', l: 'Intelligence', s: 'LLM · RAG · Vectors', h: 'Grounded AI', p: 'Model calls stay server-side, grounded in retrieved context, with tenant boundaries respected at retrieval time.', b: ['Server-side model keys', 'Retrieval scoped per tenant', 'Outputs treated as untrusted'] }
  ];

  /* =========================================================
   * PRELOADER + HERO INTRO
   * ========================================================= */
  var hero = $('.hero');
  $$('[data-split]').forEach(function (n) {
    var t = n.textContent; n.textContent = '';
    n.setAttribute('aria-hidden', 'true');
    t.split('').forEach(function (c, i) {
      var s = el('span', { class: 'ch', text: c });
      s.style.transitionDelay = (i * 45) + 'ms';
      n.appendChild(s);
    });
  });
  function startHero() { requestAnimationFrame(function () { hero.classList.add('in'); }); }

  var loader = $('#loader');
  var seen = store('sessionStorage', 'ch-seen');
  if (reduce || seen) { loader.classList.add('skip-it'); startHero(); }
  else {
    store('sessionStorage', 'ch-seen', '1');
    document.body.classList.add('locked');
    var words = $$('.loader-words span'), wi = 0, num = $('#loader-num'), bar = $('#loader-bar');
    words[0].classList.add('on');
    var wTimer = setInterval(function () {
      words[wi].classList.remove('on'); words[wi].classList.add('off');
      wi = (wi + 1) % words.length;
      words[wi].classList.remove('off'); words[wi].classList.add('on');
    }, 420);
    var t0 = performance.now(), dur = 1900;
    (function step(now) {
      var p = clamp((now - t0) / dur, 0, 1), e = 1 - Math.pow(1 - p, 3), v = Math.round(e * 100);
      num.textContent = ('00' + v).slice(-3);
      bar.style.transform = 'scaleX(' + e + ')';
      if (p < 1) requestAnimationFrame(step);
      else {
        clearInterval(wTimer);
        setTimeout(function () {
          loader.classList.add('done');
          document.body.classList.remove('locked');
          setTimeout(startHero, 250);
          setTimeout(function () { loader.classList.add('skip-it'); }, 1200);
        }, 200);
      }
    })(t0);
  }

  /* =========================================================
   * CLOCK (Ahmedabad / IST)
   * ========================================================= */
  var clock = $('#clock');
  var fmt = null;
  try { fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }); } catch (e) { /* old browser */ }
  function tick() { if (fmt) clock.textContent = 'AMD ' + fmt.format(new Date()) + ' IST'; }
  tick(); setInterval(tick, 1000);
  $('#year').textContent = String(new Date().getFullYear());

  /* =========================================================
   * EMAIL (assembled at runtime to deter scrapers)
   * ========================================================= */
  var mail = ['chintan', 'secdev'].join('.') + String.fromCharCode(64) + ['gmail', 'com'].join('.');
  $$('.js-email').forEach(function (a) { a.setAttribute('href', 'mailto:' + mail); });
  $('#email-text').textContent = mail;
  var copyStatus = $('#copy-status');
  $('#copy-email').addEventListener('click', function () {
    var ok = function () { copyStatus.textContent = 'Copied to clipboard ✓'; setTimeout(function () { copyStatus.textContent = 'Click to copy'; }, 2400); };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(mail).then(ok, function () { location.href = 'mailto:' + mail; });
    else location.href = 'mailto:' + mail;
  });

  /* =========================================================
   * MENU
   * ========================================================= */
  var menu = $('#menu'), menuBtn = $('#menu-open'), menuLabel = $('span', menuBtn);
  function setMenu(open) {
    if (open) { menu.hidden = false; requestAnimationFrame(function () { menu.classList.add('open'); }); }
    else { menu.classList.remove('open'); setTimeout(function () { if (!menu.classList.contains('open')) menu.hidden = true; }, 800); }
    menuBtn.setAttribute('aria-expanded', String(open));
    menuLabel.textContent = open ? 'Close' : 'Menu';
    document.body.classList.toggle('locked', open);
    if (open) setTimeout(function () { var f = $('a', menu); if (f) f.focus(); }, 300);
  }
  menuBtn.addEventListener('click', function () { setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'); });
  $$('a', menu).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });

  /* =========================================================
   * CAPABILITIES
   * ========================================================= */
  var capList = $('#cap-list');
  capabilities.forEach(function (c, i) {
    var id = 'cap-' + i;
    var btn = el('button', { class: 'cap-btn', type: 'button', 'aria-expanded': 'false', 'aria-controls': id, 'data-cursor': 'Open' }, [
      el('span', { class: 'n', text: '(' + ('0' + (i + 1)).slice(-2) + ')' }),
      el('span', { class: 't', text: c.t }),
      el('span', { class: 'pm', 'aria-hidden': 'true' })
    ]);
    var panel = el('div', { class: 'cap-panel', id: id, role: 'region' }, [
      el('div', null, [el('div', { class: 'cap-inner' }, [
        el('p', { text: c.d }),
        el('ul', null, c.s.map(function (s) { return el('li', { text: s }); }))
      ])])
    ]);
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', String(open));
      panel.classList.toggle('open', open);
    });
    capList.appendChild(el('li', { class: 'cap rv' }, [btn, panel]));
  });

  /* =========================================================
   * PROJECT VISUALS (generated SVG motifs — no images)
   * ========================================================= */
  function motif(type) {
    var s = svg('svg', { viewBox: '0 0 400 300', preserveAspectRatio: 'xMidYMid slice' });
    var acc = '#ff4d00', w = 'rgba(255,255,255,.55)', i;
    if (type === 'orbit') for (i = 1; i < 7; i++) s.appendChild(svg('circle', { cx: 200, cy: 150, r: i * 26, fill: 'none', stroke: i === 4 ? acc : w, 'stroke-width': i === 4 ? 1.5 : .6 }));
    if (type === 'waves') for (i = 0; i < 9; i++) s.appendChild(svg('path', { d: 'M0 ' + (70 + i * 20) + ' C 100 ' + (20 + i * 20) + ', 300 ' + (130 + i * 20) + ', 400 ' + (70 + i * 20), fill: 'none', stroke: i === 4 ? acc : w, 'stroke-width': i === 4 ? 1.6 : .6 }));
    if (type === 'grid') for (i = 0; i < 6; i++) for (var j = 0; j < 4; j++) s.appendChild(svg('rect', { x: 60 + i * 48, y: 60 + j * 48, width: 36, height: 36, fill: (i + j) % 5 === 0 ? acc : 'none', stroke: w, 'stroke-width': .6 }));
    if (type === 'bars') for (i = 0; i < 12; i++) { var h = 30 + ((i * 37) % 150); s.appendChild(svg('rect', { x: 50 + i * 26, y: 240 - h, width: 14, height: h, fill: i === 8 ? acc : 'none', stroke: w, 'stroke-width': .6 })); }
    if (type === 'nodes') { var pts = [[80, 90], [200, 60], [320, 100], [130, 200], [270, 210], [200, 140]]; pts.forEach(function (a, x) { pts.forEach(function (b, y) { if (x < y) s.appendChild(svg('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: w, 'stroke-width': .5 })); }); }); pts.forEach(function (p, x) { s.appendChild(svg('circle', { cx: p[0], cy: p[1], r: x === 5 ? 7 : 4, fill: x === 5 ? acc : '#fff' })); }); }
    if (type === 'stack') for (i = 0; i < 6; i++) s.appendChild(svg('path', { d: 'M200 ' + (60 + i * 26) + ' l110 30 l-110 30 l-110 -30 z', fill: i === 0 ? acc : 'none', stroke: w, 'stroke-width': .7 }));
    if (type === 'rings') for (i = 0; i < 5; i++) { s.appendChild(svg('circle', { cx: 150 + i * 25, cy: 150, r: 70, fill: 'none', stroke: i === 2 ? acc : w, 'stroke-width': i === 2 ? 1.5 : .6 })); }
    if (type === 'lines') for (i = 0; i < 16; i++) s.appendChild(svg('line', { x1: 60 + i * 18, y1: 60, x2: 60 + i * 18, y2: 240 - (i % 4) * 22, stroke: i === 9 ? acc : w, 'stroke-width': i === 9 ? 3 : 1.2 }));
    return s;
  }
  function viz(p, label) {
    var d = el('div', { class: 'viz ' + p.v });
    d.appendChild(motif(p.motif));
    if (label) d.appendChild(el('span', { text: p.title }));
    return d;
  }

  /* =========================================================
   * WORK LIST + HOVER PREVIEW
   * ========================================================= */
  var workList = $('#work-list'), preview = $('#preview'), previewInner = $('#preview-inner');
  projects.forEach(function (p, i) {
    var row = el('button', { class: 'work-row', type: 'button', 'data-cursor': 'View case', 'aria-label': 'Open case study: ' + p.title }, [
      el('span', { class: 'w-no', text: ('0' + (i + 1)).slice(-2) }),
      el('span', { class: 'w-title', text: p.title }),
      el('span', { class: 'w-disc', text: p.disc }),
      el('span', { class: 'w-year', text: p.year }),
      el('span', { class: 'w-arrow', 'aria-hidden': 'true', text: '→' })
    ]);
    row.addEventListener('click', function () { openCase(i); });
    if (fine) {
      row.addEventListener('pointerenter', function () {
        previewInner.textContent = ''; previewInner.appendChild(viz(p, true)); preview.classList.add('on');
      });
      row.addEventListener('pointerleave', function () { preview.classList.remove('on'); });
    }
    workList.appendChild(el('li', { class: 'work-item rv' }, [row]));
  });
  var archiveList = $('#archive-list');
  archive.forEach(function (a) {
    var u = safeUrl(a[2]);
    archiveList.appendChild(el('li', { class: 'rv' }, [el('a', { href: u, target: '_blank', rel: 'noopener noreferrer', 'data-cursor': 'Source' }, [el('b', { text: a[0] + ' ↗' }), el('span', { text: a[1] })])]));
  });

  /* =========================================================
   * CASE STUDY DRAWER
   * ========================================================= */
  var drawer = $('#drawer'), panelEl = $('.drawer-panel', drawer), csBody = $('#cs-body'), lastFocus = null, current = 0;
  function block(title, content) { return el('section', { class: 'cs-block' }, [el('h3', { text: title }), content]); }
  function renderCase(i) {
    var p = projects[i]; current = i;
    csBody.textContent = '';
    var links = el('div', { class: 'cs-links' });
    if (p.live && safeUrl(p.live)) links.appendChild(el('a', { href: safeUrl(p.live), target: '_blank', rel: 'noopener noreferrer', text: 'Visit live site ↗' }));
    if (p.code && safeUrl(p.code)) links.appendChild(el('a', { href: safeUrl(p.code), target: '_blank', rel: 'noopener noreferrer', text: 'View source ↗' }));
    var prev = projects[(i - 1 + projects.length) % projects.length], next = projects[(i + 1) % projects.length];
    var prevBtn = el('button', { type: 'button' }, [el('small', { text: '← Previous' }), el('span', { text: prev.title })]);
    var nextBtn = el('button', { type: 'button' }, [el('small', { text: 'Next →' }), el('span', { text: next.title })]);
    prevBtn.addEventListener('click', function () { renderCase((i - 1 + projects.length) % projects.length); panelEl.scrollTop = 0; });
    nextBtn.addEventListener('click', function () { renderCase((i + 1) % projects.length); panelEl.scrollTop = 0; });

    csBody.appendChild(el('div', { class: 'cs' }, [
      el('p', { class: 'cs-kicker mono' }, p.kicker.map(function (k) { return el('span', { text: k }); })),
      el('h2', { id: 'cs-title', text: p.title }),
      el('p', { class: 'cs-intro', text: p.intro }),
      el('div', { class: 'cs-cover' }, [viz(p, false)]),
      el('dl', { class: 'cs-facts' }, p.facts.map(function (f) { return el('div', null, [el('dt', { text: f[0] }), el('dd', { text: f[1] })]); })),
      block('The challenge', el('p', { text: p.challenge })),
      block('What I built', el('ul', null, p.approach.map(function (a) { return el('li', { text: a }); }))),
      block('Architecture', el('ol', { class: 'cs-arch' }, p.arch.map(function (a) { return el('li', null, [el('b', { text: a[0] }), el('span', { text: a[1] })]); }))),
      block('Stack', el('ul', { class: 'cs-tags' }, p.stack.map(function (s) { return el('li', { text: s }); }))),
      links.childNodes.length ? links : null,
      el('nav', { class: 'cs-nav', 'aria-label': 'Case studies' }, [prevBtn, nextBtn])
    ]));
  }
  function openCase(i) {
    lastFocus = document.activeElement;
    renderCase(i);
    drawer.hidden = false; document.body.classList.add('locked');
    preview.classList.remove('on');
    requestAnimationFrame(function () { drawer.classList.add('open'); panelEl.scrollTop = 0; panelEl.focus(); });
  }
  function closeCase() {
    drawer.classList.remove('open'); document.body.classList.remove('locked');
    setTimeout(function () { drawer.hidden = true; }, 900);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  $$('[data-close]', drawer).forEach(function (b) { b.addEventListener('click', closeCase); });
  drawer.addEventListener('keydown', function (e) {
    if (e.key !== 'Tab') return;
    var f = $$('button, a[href]', panelEl); if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (!drawer.hidden) closeCase();
    else if (menuBtn.getAttribute('aria-expanded') === 'true') { setMenu(false); menuBtn.focus(); }
  });

  /* =========================================================
   * ARCHITECTURE / PROCESS
   * ========================================================= */
  var nodesEl = $('#arch-nodes'), detail = $('#arch-detail'), archSvg = $('#arch-svg'), active = -1, userPicked = false;
  layers.forEach(function (L, i) {
    var b = el('button', { class: 'arch-node', type: 'button', 'aria-pressed': 'false' }, [
      el('span', { class: 'k', text: L.k }), el('span', { class: 'l', text: L.l }), el('span', { class: 's', text: L.s })
    ]);
    var pick = function () { setLayer(i); };
    b.addEventListener('click', function () { userPicked = true; pick(); });
    if (fine) b.addEventListener('pointerenter', function () { userPicked = true; pick(); });
    b.addEventListener('focus', pick);
    nodesEl.appendChild(el('li', { class: 'rv' }, [b]));
  });
  var nodeBtns = $$('.arch-node', nodesEl);
  function setLayer(i) {
    if (i === active) return; active = i;
    nodeBtns.forEach(function (b, j) { b.classList.toggle('on', j === i); b.setAttribute('aria-pressed', String(j === i)); });
    var L = layers[i];
    detail.textContent = '';
    detail.appendChild(el('p', { class: 'mono', text: L.k + ' — ' + L.l }));
    detail.appendChild(el('h3', { text: L.h }));
    detail.appendChild(el('p', { text: L.p }));
    detail.appendChild(el('ul', null, L.b.map(function (x) { return el('li', { text: x }); })));
  }
  setLayer(0);
  // auto-advance until the visitor interacts
  if (!reduce) setInterval(function () { if (!userPicked && isVisible(nodesEl)) setLayer((active + 1) % layers.length); }, 2600);
  function isVisible(n) { var r = n.getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; }

  // connector path + travelling packet
  var flowPath = null, flowDot = null;
  function drawArch() {
    if (!archSvg || getComputedStyle(archSvg).display === 'none') return;
    var base = archSvg.getBoundingClientRect();
    var d = '';
    nodeBtns.forEach(function (b, i) {
      var r = b.getBoundingClientRect(), x = r.left - base.left - 18, y = r.top - base.top + r.height / 2;
      d += (i ? ' L ' : 'M ') + x.toFixed(1) + ' ' + y.toFixed(1);
    });
    archSvg.textContent = '';
    flowPath = svg('path', { d: d, class: 'flow-path' });
    flowDot = svg('circle', { r: 4, class: 'flow-dot' });
    archSvg.appendChild(flowPath);
    nodeBtns.forEach(function (b) {
      var r = b.getBoundingClientRect();
      archSvg.appendChild(svg('circle', { cx: r.left - base.left - 18, cy: r.top - base.top + r.height / 2, r: 2.5, fill: 'currentColor', opacity: .5 }));
    });
    archSvg.appendChild(flowDot);
  }
  var flowT = 0;
  function animFlow() {
    if (flowPath && flowDot && !reduce) {
      var len = flowPath.getTotalLength();
      if (len) { flowT = (flowT + 1.6) % len; var pt = flowPath.getPointAtLength(flowT); flowDot.setAttribute('cx', pt.x); flowDot.setAttribute('cy', pt.y); }
    }
    requestAnimationFrame(animFlow);
  }

  /* =========================================================
   * STACK
   * ========================================================= */
  var stackGrid = $('#stack-grid');
  stack.forEach(function (c) {
    stackGrid.appendChild(el('div', { class: 'stack-col rv' }, [el('h3', { text: c[0] }), el('ul', null, c[1].map(function (s) { return el('li', { text: s }); }))]));
  });

  /* =========================================================
   * MANIFESTO — words light up with scroll
   * ========================================================= */
  var manifesto = $('#manifesto'), mWords = [];
  if (manifesto) {
    var txt = manifesto.textContent.trim(); manifesto.textContent = '';
    txt.split(/\s+/).forEach(function (w, i, arr) {
      var s = el('span', { class: 'w', text: w }); mWords.push(s);
      manifesto.appendChild(s); if (i < arr.length - 1) manifesto.appendChild(document.createTextNode(' '));
    });
  }
  function updateManifesto() {
    if (!manifesto || reduce) return;
    var r = manifesto.getBoundingClientRect();
    var p = clamp((innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.35), 0, 1);
    var n = Math.floor(p * mWords.length * 1.05);
    for (var i = 0; i < mWords.length; i++) mWords[i].classList.toggle('lit', i < n);
  }

  /* =========================================================
   * MARQUEE (scroll-velocity aware)
   * ========================================================= */
  var band = $('#band');
  if (band) { var clone = Array.prototype.slice.call(band.children); for (var c = 0; c < 3; c++) clone.forEach(function (n) { band.appendChild(n.cloneNode(true)); }); }
  var bandX = 0, lastSY = window.scrollY, vel = 0, dir = 1;
  function animBand() {
    if (band && !reduce) {
      var sy = window.scrollY, dy = sy - lastSY; lastSY = sy;
      if (dy !== 0) dir = dy > 0 ? 1 : -1;
      vel += (Math.abs(dy) * 0.25 - vel) * 0.1;
      bandX -= (0.6 + vel) * dir;
      var half = band.scrollWidth / 2;
      if (half) { if (bandX <= -half) bandX += half; if (bandX > 0) bandX -= half; }
      band.style.transform = 'translate3d(' + bandX + 'px,0,0)';
    }
    requestAnimationFrame(animBand);
  }

  /* =========================================================
   * REVEALS + COUNTERS
   * ========================================================= */
  ['.sec-head', '.display', '.about-cols > *', '.principles li', '.ledger li', '.pubs li', '.certs li', '.sub', '.contact-title', '.contact-row', '.figures li', '.process-lead', '.archive h3']
    .forEach(function (s) { $$(s).forEach(function (n) { n.classList.add('rv'); }); });
  function countUp(b) {
    var target = parseInt(b.getAttribute('data-count'), 10) || 0;
    if (reduce) { b.textContent = String(target); return; }
    var s = performance.now();
    (function st(now) { var t = clamp((now - s) / 1600, 0, 1); b.textContent = String(Math.round(target * (1 - Math.pow(1 - t, 4)))); if (t < 1) requestAnimationFrame(st); })(s);
  }
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('in');
        var b = e.target.querySelector('[data-count]'); if (b) countUp(b);
        io.unobserve(e.target);
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -8% 0px' });
    var groups = {};
    $$('.rv').forEach(function (n) {
      var key = n.parentNode ? (n.parentNode.id || n.parentNode.className) : '';
      groups[key] = (groups[key] || 0) + 1;
      n.style.transitionDelay = Math.min((groups[key] - 1) % 6, 5) * 60 + 'ms';
      io.observe(n);
    });
  } else { $$('.rv').forEach(function (n) { n.classList.add('in'); }); $$('[data-count]').forEach(countUp); }

  /* =========================================================
   * CURSOR + MAGNETIC + PREVIEW FOLLOW
   * ========================================================= */
  var mx = innerWidth / 2, my = innerHeight / 2;
  if (fine) {
    var cur = $('.cursor'), curLabel = $('#cursor-label'), cx = mx, cy = my, px = mx, py = my;
    window.addEventListener('pointermove', function (e) { mx = e.clientX; my = e.clientY; }, { passive: true });
    document.addEventListener('pointerover', function (e) {
      var t = e.target.closest ? e.target.closest('[data-cursor], a, button') : null;
      if (t && t.hasAttribute('data-cursor')) { curLabel.textContent = t.getAttribute('data-cursor'); cur.classList.add('big'); }
      else { cur.classList.remove('big'); }
    });
    document.addEventListener('pointerleave', function () { cur.classList.add('hide'); });
    document.addEventListener('pointerenter', function () { cur.classList.remove('hide'); });
    (function loop() {
      cx += (mx - cx) * 0.2; cy += (my - cy) * 0.2;
      px += (mx - px) * 0.1; py += (my - py) * 0.1;
      cur.style.transform = 'translate3d(' + cx + 'px,' + cy + 'px,0)';
      preview.style.left = px + 'px'; preview.style.top = py + 'px';
      requestAnimationFrame(loop);
    })();

    if (!reduce) $$('.magnetic').forEach(function (m) {
      m.addEventListener('pointermove', function (e) {
        var r = m.getBoundingClientRect();
        m.style.transform = 'translate(' + ((e.clientX - r.left - r.width / 2) * 0.3) + 'px,' + ((e.clientY - r.top - r.height / 2) * 0.3) + 'px)';
      });
      m.addEventListener('pointerleave', function () { m.style.transform = ''; });
    });
  }

  /* =========================================================
   * HERO FIELD — dot matrix that bends around the cursor
   * ========================================================= */
  var cv = $('#field');
  if (cv && cv.getContext) {
    var ctx = cv.getContext('2d'), W, H, dpr = Math.min(window.devicePixelRatio || 1, 2), dots = [], gap = 34, heroVisible = true;
    var size = function () {
      var r = hero.getBoundingClientRect(); W = r.width; H = r.height;
      cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      gap = W < 600 ? 26 : 34; dots = [];
      for (var y = gap / 2; y < H; y += gap) for (var x = gap / 2; x < W; x += gap) dots.push({ x: x, y: y });
    };
    size();
    var rs; window.addEventListener('resize', function () { clearTimeout(rs); rs = setTimeout(function () { size(); drawArch(); }, 150); });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { heroVisible = e[0].isIntersecting; }).observe(hero);
    var t = 0;
    var drawField = function () {
      if (heroVisible) {
        t += 0.012;
        ctx.clearRect(0, 0, W, H);
        var hr = hero.getBoundingClientRect(), lx = mx - hr.left, ly = my - hr.top;
        for (var i = 0; i < dots.length; i++) {
          var d = dots[i], dx = d.x - lx, dy = d.y - ly, dist = Math.sqrt(dx * dx + dy * dy), f = fine ? Math.max(0, 1 - dist / 220) : 0;
          var wave = reduce ? 0 : Math.sin(d.x * 0.012 + t) * Math.cos(d.y * 0.012 + t * 0.8);
          var ox = dist ? dx / dist * f * 26 : 0, oy = dist ? dy / dist * f * 26 : 0;
          var a = 0.09 + (wave + 1) * 0.05 + f * 0.6;
          ctx.fillStyle = f > 0.35 ? 'rgba(255,77,0,' + a.toFixed(3) + ')' : 'rgba(235,232,225,' + a.toFixed(3) + ')';
          ctx.fillRect(d.x + ox - 0.9, d.y + oy - 0.9, 1.8 + f * 1.4, 1.8 + f * 1.4);
        }
      }
      if (!reduce) requestAnimationFrame(drawField);
    };
    drawField();
  }

  /* =========================================================
   * SCROLL LOOP
   * ========================================================= */
  var ticking = false;
  window.addEventListener('scroll', function () {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () { updateManifesto(); ticking = false; });
  }, { passive: true });
  updateManifesto();
  window.addEventListener('load', drawArch);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(drawArch);
  drawArch();
  animFlow();
  animBand();

  if (window.console) console.log('%cCH — engineered from scratch. Say hi: ' + mail, 'font:12px monospace;color:#ff4d00');
})();
