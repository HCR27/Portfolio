/* Portfolio — Chintan Hirpara
 * Vanilla JS, no dependencies. All dynamic content is built with
 * createElement/textContent (never innerHTML) so data can't inject markup. */
(function () {
  'use strict';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  function el(tag, attrs, children) {
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === 'text') n.textContent = attrs[k];
      else if (k === 'class') n.className = attrs[k];
      else n.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) { if (c) n.appendChild(c); });
    return n;
  }

  function safeUrl(u) {
    try { var p = new URL(u, location.href); return (p.protocol === 'https:' || p.protocol === 'mailto:') ? p.href : null; }
    catch (e) { return null; }
  }

  /* ---------- Data ---------- */
  var GH = 'https://github.com/ChintanHirpara2707/';

  var skills = [
    ['JavaScript', 'fe'], ['TypeScript', 'fe'], ['React.js', 'fe'], ['Next.js', 'fe'], ['Angular', 'fe'],
    ['Astro', 'fe'], ['Redux Toolkit', 'fe'], ['Tailwind CSS', 'fe'], ['shadcn/ui', 'fe'], ['Framer Motion', 'fe'],
    ['GSAP', 'fe'], ['WebGL / GLSL', 'fe'], ['React Native', 'fe'], ['HTML5 & CSS3', 'fe'],
    ['Node.js', 'be'], ['Express.js', 'be'], ['NestJS', 'be'], ['REST APIs', 'be'], ['MVC Architecture', 'be'],
    ['Python', 'be'], ['Kotlin', 'be'], ['Java', 'be'],
    ['PostgreSQL', 'db'], ['MongoDB', 'db'], ['MySQL', 'db'], ['Supabase', 'db'], ['Firebase', 'db'], ['Vector Search', 'db'],
    ['Claude API', 'ai'], ['OpenAI API', 'ai'], ['Gemini API', 'ai'], ['RAG', 'ai'], ['Embeddings', 'ai'], ['Claude Code', 'ai'],
    ['OWASP Top 10', 'sec'], ['JWT / OAuth', 'sec'], ['RBAC', 'sec'], ['Row-Level Security', 'sec'], ['Burp Suite', 'sec'],
    ['Metasploit', 'sec'], ['Kali Linux', 'sec'], ['Secure SDLC', 'sec'],
    ['Git & GitHub', 'tools'], ['Vercel', 'tools'], ['AWS (S3, Lightsail)', 'tools'], ['Cloudflare R2', 'tools'],
    ['Postman', 'tools'], ['Linux CLI', 'tools'], ['Jira', 'tools'], ['PostHog', 'tools'], ['Razorpay', 'tools'], ['cPanel & DNS', 'tools']
  ];
  var catColor = { fe: '#38bdf8', be: '#22c55e', db: '#f59e0b', ai: '#a78bfa', sec: '#f43f5e', tools: '#5eead4' };

  var projects = [
    {
      title: 'Renol Foods', short: 'RF', cover: 'c1', cat: ['client'], meta: 'Client project · Live',
      desc: 'Responsive website for a food-powder manufacturer with an immersive WebGL product showcase.',
      points: ['37-product catalogue across 6 categories with filterable listing', 'Scroll & drag-driven GSAP showcase with a GLSL shader 3D fruit carousel + particles', 'Licence badges and WhatsApp-based enquiry flow'],
      tags: ['Astro', 'TypeScript', 'Tailwind', 'GSAP', 'WebGL', 'Vercel'],
      live: 'https://renolfoods.com'
    },
    {
      title: 'Aetrova', short: 'AE', cover: 'c4', cat: ['ai', 'fullstack'], meta: 'AI platform · 2026',
      desc: 'AI-powered brand intelligence platform with Claude LLM integration.',
      points: ['Vector search for brand-context retrieval (RAG)', 'PostgreSQL + Cloudflare R2 storage', 'Deployed on AWS Lightsail with a developer CLI'],
      tags: ['Node.js', 'TypeScript', 'PostgreSQL', 'Vector Search', 'Claude', 'AWS']
    },
    {
      title: 'Terrafido Impex', short: 'TI', cover: 'c2', cat: ['client'], meta: 'Client project · 2026',
      desc: 'B2B corporate website for a PAN-India construction-chemical supplier.',
      points: ['9-product catalogue, machinery gallery & ISO certification showcase', 'WhatsApp inquiry flow', 'Next.js App Router with Framer Motion animations'],
      tags: ['Next.js', 'TypeScript', 'Tailwind', 'Framer Motion', 'shadcn/ui', 'Vercel'],
      live: 'https://terrafidoimpex.com'
    },
    {
      title: 'Startup24 Support', short: 'S24', cover: 'c6', cat: ['client', 'fullstack'], meta: 'Client project · 2025',
      desc: 'Production consultancy website with a custom admin dashboard.',
      points: ['SSR/CSR rendering with Next.js', 'PostgreSQL, AWS S3 media storage & PostHog analytics', 'Full Hostinger cPanel deployment incl. domain & DNS'],
      tags: ['Next.js', 'PostgreSQL', 'AWS S3', 'shadcn/ui', 'PostHog'],
      live: 'https://startup24support.com'
    },
    {
      title: 'Adhyay Placement Portal', short: 'AP', cover: 'c5', cat: ['fullstack'], meta: 'Mobile + web · In progress',
      desc: 'Recruitment platform with three user roles and strict per-role data isolation.',
      points: ['Normalized PostgreSQL schema of 7 related tables', 'Supabase Row-Level Security policies per role', 'Role-based authentication with JWT'],
      tags: ['React Native', 'Expo', 'TypeScript', 'Supabase', 'PostgreSQL', 'RLS'],
      live: 'https://adhyayplacement.vercel.app', code: GH + 'adhyay_placement_portal'
    },
    {
      title: 'Warehouse Management System', short: 'WMS', cover: 'c3', cat: ['fullstack'], meta: 'Full-stack · 2026',
      desc: 'Warehouse service & inventory management with real-time tracking.',
      points: ['10+ secure REST endpoints with JWT auth', 'Role-specific data permissions (RBAC) aligned with OWASP Top 10', 'MVC backend: routes, controllers, models'],
      tags: ['Angular', 'React', 'Node.js', 'Express', 'MongoDB', 'RBAC'],
      code: GH + 'Warehouse-Management-System'
    },
    {
      title: 'Adhyaksh — Desktop AI Assistant', short: 'AI', cover: 'c7', cat: ['ai'], meta: 'AI · Local-first',
      desc: 'Private, local-first desktop assistant for Windows supporting English, Hindi, Gujarati, Hinglish and Gujlish.',
      points: ['Offline voice and vision', 'RAG notebooks over your own documents', 'Desktop HUD interface'],
      tags: ['Python', 'LLM', 'RAG', 'Speech', 'Vision'],
      code: GH + 'adhyaksh_claude'
    },
    {
      title: 'Library Management System', short: 'LMS', cover: 'c8', cat: ['fullstack'], meta: 'MERN · 2025',
      desc: 'Library platform for admins and members — books, issue/return, fines and reports.',
      points: ['JWT login with admin/member RBAC', 'Input validation & parameterised queries against SQLi and XSS', 'Admin dashboard with reports'],
      tags: ['MongoDB', 'Express', 'React', 'Node.js', 'JWT'],
      code: GH + 'LibraryManagementSystem'
    },
    {
      title: 'CyberShield', short: 'CS', cover: 'c7', cat: ['fullstack'], meta: 'Security · Full-stack',
      desc: 'Full-stack cybersecurity vulnerability tracker for logging, triaging and following up on findings.',
      points: [], tags: ['JavaScript', 'Node.js', 'Security'],
      code: GH + 'cybershield'
    },
    {
      title: 'Attire', short: 'AT', cover: 'c4', cat: ['ai'], meta: 'AI · App',
      desc: 'AI wardrobe & outfit organiser that helps plan what to wear from your own closet.',
      points: [], tags: ['TypeScript', 'AI'],
      code: GH + 'Attire'
    },
    {
      title: 'Metro Hacks Morning Brief', short: 'MH', cover: 'c6', cat: ['ai', 'fullstack'], meta: 'Hackathon · PS-13',
      desc: 'Upload Metro, BRTS and AMTS daily data and get a one-page brief flagging unusual ridership changes.',
      points: [], tags: ['JavaScript', 'Data', 'Hackathon'],
      code: GH + 'metro-hacks-morning-brief'
    },
    {
      title: 'PasswordShield', short: 'PS', cover: 'c3', cat: ['fullstack'], meta: 'Security tool',
      desc: 'Checks password strength, generates strong passwords and checks for known password leaks.',
      points: [], tags: ['Python', 'Security'],
      code: GH + 'PasswordShield'
    }
  ];

  var termLines = [
    [['t-p', '$ '], ['', 'whoami']],
    [['t-g', 'chintan_hirpara'], ['t-c', '  # full-stack developer']],
    [['t-p', '$ '], ['', 'cat profile.json']],
    [['', '{']],
    [['t-k', '  "location"'], ['', ': '], ['t-s', '"Ahmedabad, IN"'], ['', ',']],
    [['t-k', '  "stack"'], ['', ': ['], ['t-s', '"React"'], ['', ', '], ['t-s', '"Next.js"'], ['', ', '], ['t-s', '"Node"'], ['', ', '], ['t-s', '"PostgreSQL"'], ['', '],']],
    [['t-k', '  "focus"'], ['', ': ['], ['t-s', '"secure APIs"'], ['', ', '], ['t-s', '"AI/LLM"'], ['', ', '], ['t-s', '"great UX"'], ['', '],']],
    [['t-k', '  "security"'], ['', ': ['], ['t-s', '"OWASP Top 10"'], ['', ', '], ['t-s', '"JWT"'], ['', ', '], ['t-s', '"RBAC"'], ['', '],']],
    [['t-k', '  "education"'], ['', ': '], ['t-s', '"M.Sc. IT (2027)"'], ['', ',']],
    [['t-k', '  "available"'], ['', ': '], ['t-g', 'true']],
    [['', '}']],
    [['t-p', '$ '], ['', 'npm run build-something-great'], ['t-c', ' ▋']]
  ];

  /* ---------- Year ---------- */
  var y = $('#year'); if (y) y.textContent = String(new Date().getFullYear());

  /* ---------- Email (assembled at runtime to deter scrapers) ---------- */
  var mail = ['chintan', 'secdev'].join('.') + String.fromCharCode(64) + ['gmail', 'com'].join('.');
  $$('.js-email').forEach(function (a) { a.setAttribute('href', 'mailto:' + mail); });
  var copyBtn = $('#copy-email'), copyStatus = $('#copy-status');
  if (copyBtn) copyBtn.addEventListener('click', function () {
    var done = function () { copyStatus.textContent = '✓ Copied ' + mail; setTimeout(function () { copyStatus.textContent = ''; }, 3000); };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(mail).then(done, function () { copyStatus.textContent = mail; });
    else copyStatus.textContent = mail;
  });

  /* ---------- Theme ---------- */
  var root = document.documentElement;
  function setTheme(t) {
    root.setAttribute('data-theme', t);
    try { localStorage.setItem('theme', t); } catch (e) { /* ignore */ }
    var m = $('meta[name="theme-color"]'); if (m) m.setAttribute('content', t === 'light' ? '#f6f7fb' : '#07090f');
  }
  function toggleTheme() { setTheme(root.getAttribute('data-theme') === 'light' ? 'dark' : 'light'); }
  $('#theme-toggle').addEventListener('click', toggleTheme);

  /* ---------- Mobile menu ---------- */
  var menuBtn = $('#menu-btn'), navLinks = $('#nav-links');
  function closeMenu() { navLinks.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); }
  menuBtn.addEventListener('click', function () {
    var open = navLinks.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  $$('a', navLinks).forEach(function (a) { a.addEventListener('click', closeMenu); });

  /* ---------- Nav on scroll + progress ---------- */
  var nav = $('.nav'), bar = $('.progress'), lastY = 0, ticking = false;
  function onScroll() {
    var sy = window.scrollY, h = document.documentElement.scrollHeight - innerHeight;
    nav.classList.toggle('scrolled', sy > 20);
    nav.classList.toggle('hide', sy > lastY && sy > 400 && !navLinks.classList.contains('open'));
    bar.style.transform = 'scaleX(' + (h > 0 ? sy / h : 0) + ')';
    lastY = sy; ticking = false;
  }
  window.addEventListener('scroll', function () { if (!ticking) { requestAnimationFrame(onScroll); ticking = true; } }, { passive: true });
  onScroll();

  /* Active section highlight */
  var linkMap = {};
  $$('.nav-links a').forEach(function (a) { linkMap[a.getAttribute('href').slice(1)] = a; });
  if ('IntersectionObserver' in window) {
    var secObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          Object.keys(linkMap).forEach(function (k) { linkMap[k].classList.remove('active'); });
          if (linkMap[e.target.id]) linkMap[e.target.id].classList.add('active');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    $$('main section[id]').forEach(function (s) { secObs.observe(s); });
  }

  /* ---------- Typed text ---------- */
  var words = ['secure web applications', 'full-stack products', 'AI-powered platforms', 'REST APIs that scale', 'pixel-perfect UIs'];
  var typed = $('#typed');
  if (typed && !reduceMotion) {
    var wi = 0, ci = words[0].length, del = true;
    (function tick() {
      var w = words[wi];
      ci += del ? -1 : 1;
      typed.textContent = w.slice(0, ci);
      var wait = del ? 35 : 75;
      if (!del && ci === w.length) { del = true; wait = 1800; }
      else if (del && ci === 0) { del = false; wi = (wi + 1) % words.length; wait = 350; }
      setTimeout(tick, wait);
    })();
  }

  /* ---------- Terminal ---------- */
  var code = $('#term code');
  if (code) {
    var lineEls = termLines.map(function (parts) {
      var line = el('span', { class: 'line' });
      parts.forEach(function (p) { line.appendChild(el('span', { class: p[0], text: p[1] })); });
      return line;
    });
    if (reduceMotion) lineEls.forEach(function (l) { code.appendChild(l); code.appendChild(document.createTextNode('\n')); });
    else {
      var li = 0;
      (function nextLine() {
        if (li >= lineEls.length) return;
        var src = lineEls[li], dst = el('span', { class: 'line' });
        code.appendChild(dst); code.appendChild(document.createTextNode('\n'));
        var spans = Array.prototype.slice.call(src.childNodes), si = 0;
        var isCmd = src.firstChild && src.firstChild.textContent === '$ ';
        (function nextSpan() {
          if (si >= spans.length) { li++; setTimeout(nextLine, isCmd ? 280 : 70); return; }
          var s = spans[si], text = s.textContent, out = el('span', { class: s.className }), k = 0;
          dst.appendChild(out);
          (function type() {
            if (k >= text.length) { si++; nextSpan(); return; }
            out.textContent += text[k++];
            setTimeout(type, isCmd ? 45 : 8);
          })();
        })();
      })();
    }
  }

  /* ---------- Skills ---------- */
  var list = $('#skills-list'), marquee = $('#marquee');
  skills.forEach(function (s) {
    var dotEl = el('i'); dotEl.style.background = catColor[s[1]];
    list.appendChild(el('li', { class: 'skill reveal', 'data-cat': s[1] }, [dotEl, el('span', { text: s[0] })]));
  });
  [0, 1].forEach(function () { skills.forEach(function (s) { marquee.appendChild(el('span', { text: s[0] })); }); });
  $$('.skill-tabs button').forEach(function (b) {
    b.addEventListener('click', function () {
      $$('.skill-tabs button').forEach(function (x) { x.setAttribute('aria-selected', 'false'); });
      b.setAttribute('aria-selected', 'true');
      var f = b.getAttribute('data-filter');
      $$('.skill', list).forEach(function (li) { li.classList.toggle('hidden', f !== 'all' && li.getAttribute('data-cat') !== f); });
    });
  });

  /* ---------- Projects ---------- */
  var grid = $('#projects-grid');
  projects.forEach(function (p) {
    var links = el('div', { class: 'p-links' });
    var live = p.live && safeUrl(p.live), codeUrl = p.code && safeUrl(p.code);
    if (live) links.appendChild(el('a', { href: live, target: '_blank', rel: 'noopener noreferrer', text: 'Live site ↗' }));
    if (codeUrl) links.appendChild(el('a', { href: codeUrl, target: '_blank', rel: 'noopener noreferrer', text: 'Source code ↗' }));
    var pts = p.points.length ? el('ul', { class: 'p-points' }, p.points.map(function (t) { return el('li', { text: t }); })) : null;
    var card = el('article', { class: 'project reveal', 'data-cat': p.cat.join(' ') }, [
      el('div', { class: 'p-cover ' + p.cover, 'aria-hidden': 'true' }, [el('b', { text: p.short })]),
      el('div', { class: 'p-body' }, [
        el('p', { class: 'p-meta', text: p.meta }),
        el('h3', { text: p.title }),
        el('p', { text: p.desc }),
        pts,
        el('ul', { class: 'tags', 'aria-label': 'Technologies' }, p.tags.map(function (t) { return el('li', { text: t }); })),
        links.childNodes.length ? links : null
      ])
    ]);
    if (finePointer) card.addEventListener('pointermove', function (e) {
      var r = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      card.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
    grid.appendChild(card);
  });
  $$('.project-filters .chip').forEach(function (c) {
    c.addEventListener('click', function () {
      $$('.project-filters .chip').forEach(function (x) { x.classList.remove('active'); });
      c.classList.add('active');
      var f = c.getAttribute('data-pf');
      $$('.project', grid).forEach(function (p) {
        p.classList.toggle('hidden', f !== 'all' && p.getAttribute('data-cat').split(' ').indexOf(f) === -1);
      });
    });
  });

  /* ---------- Reveal + counters ---------- */
  function countUp(b) {
    var target = parseInt(b.getAttribute('data-count'), 10) || 0, suf = b.getAttribute('data-suffix') || '';
    if (reduceMotion) { b.textContent = target + suf; return; }
    var start = performance.now(), dur = 1400;
    (function step(now) {
      var t = Math.min(1, (now - start) / dur), e = 1 - Math.pow(1 - t, 3);
      b.textContent = Math.round(target * e) + suf;
      if (t < 1) requestAnimationFrame(step);
    })(start);
  }
  if ('IntersectionObserver' in window) {
    var revObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('in');
        var b = e.target.querySelector && e.target.querySelector('[data-count]');
        if (b) countUp(b);
        revObs.unobserve(e.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    $$('.reveal').forEach(function (r, i) {
      r.style.transitionDelay = (i % 4) * 70 + 'ms';
      revObs.observe(r);
    });
  } else {
    $$('.reveal').forEach(function (r) { r.classList.add('in'); });
    $$('[data-count]').forEach(countUp);
  }

  /* ---------- Pointer effects (desktop only) ---------- */
  if (finePointer && !reduceMotion) {
    var glow = $('.cursor-glow');
    window.addEventListener('pointermove', function (e) {
      glow.style.opacity = '1';
      glow.style.transform = 'translate(' + (e.clientX - 260) + 'px,' + (e.clientY - 260) + 'px)';
    }, { passive: true });

    $$('.tilt').forEach(function (t) {
      t.addEventListener('pointermove', function (e) {
        var r = t.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, yv = (e.clientY - r.top) / r.height - 0.5;
        t.style.transform = 'perspective(900px) rotateY(' + (x * 8) + 'deg) rotateX(' + (-yv * 8) + 'deg)';
      });
      t.addEventListener('pointerleave', function () { t.style.transform = ''; });
    });

    $$('.magnetic').forEach(function (m) {
      m.addEventListener('pointermove', function (e) {
        var r = m.getBoundingClientRect();
        m.style.transform = 'translate(' + ((e.clientX - r.left - r.width / 2) * 0.25) + 'px,' + ((e.clientY - r.top - r.height / 2) * 0.35) + 'px)';
      });
      m.addEventListener('pointerleave', function () { m.style.transform = ''; });
    });
  }

  /* ---------- Particle network background ---------- */
  var cv = $('#bg');
  if (cv && cv.getContext && !reduceMotion) {
    var ctx = cv.getContext('2d'), pts = [], W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 2), mouse = { x: -1e4, y: -1e4 };
    var resize = function () {
      W = innerWidth; H = innerHeight;
      cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.min(90, Math.floor(W * H / 18000));
      pts = [];
      for (var i = 0; i < n; i++) pts.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35 });
    };
    resize();
    var rT; window.addEventListener('resize', function () { clearTimeout(rT); rT = setTimeout(resize, 150); });
    window.addEventListener('pointermove', function (e) { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
    var running = true;
    document.addEventListener('visibilitychange', function () { running = !document.hidden; if (running) requestAnimationFrame(draw); });
    var draw = function () {
      if (!running) return;
      var light = root.getAttribute('data-theme') === 'light';
      var rgb = light ? '79,70,229' : '129,140,248';
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < pts.length; i++) {
        var p = pts[i];
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
        var mdx = p.x - mouse.x, mdy = p.y - mouse.y, md = mdx * mdx + mdy * mdy;
        if (md < 14400) { p.x += mdx * 0.012; p.y += mdy * 0.012; }
        ctx.fillStyle = 'rgba(' + rgb + ',.55)';
        ctx.beginPath(); ctx.arc(p.x, p.y, 1.4, 0, 6.283); ctx.fill();
        for (var j = i + 1; j < pts.length; j++) {
          var q = pts[j], dx = p.x - q.x, dy = p.y - q.y, d = dx * dx + dy * dy;
          if (d < 16900) {
            ctx.strokeStyle = 'rgba(' + rgb + ',' + (0.18 * (1 - d / 16900)).toFixed(3) + ')';
            ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
          }
        }
      }
      requestAnimationFrame(draw);
    };
    requestAnimationFrame(draw);
  }

  /* ---------- Command palette ---------- */
  var palette = $('#palette'), pInput = $('#palette-input'), pList = $('#palette-list'), sel = 0, lastFocus = null;
  var go = function (id) { return function () { var t = document.getElementById(id); if (t) t.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' }); }; };
  var open = function (u) { return function () { var s = safeUrl(u); if (s) window.open(s, '_blank', 'noopener,noreferrer'); }; };
  var commands = [
    { label: 'Go to About', hint: 'section', run: go('about') },
    { label: 'Go to Skills', hint: 'section', run: go('skills') },
    { label: 'Go to Projects', hint: 'section', run: go('projects') },
    { label: 'Go to Journey', hint: 'section', run: go('journey') },
    { label: 'Go to Research', hint: 'section', run: go('research') },
    { label: 'Go to Contact', hint: 'section', run: go('contact') },
    { label: 'Toggle light / dark theme', hint: 'action', run: toggleTheme },
    { label: 'Send me an email', hint: 'action', run: function () { location.href = 'mailto:' + mail; } },
    { label: 'Download résumé', hint: 'file', run: function () { var a = el('a', { href: 'assets/Chintan_Hirpara_Resume.pdf', download: '' }); document.body.appendChild(a); a.click(); a.remove(); } },
    { label: 'Open GitHub', hint: 'link', run: open('https://github.com/ChintanHirpara2707') },
    { label: 'Open LinkedIn', hint: 'link', run: open('https://www.linkedin.com/in/chintan-hirpara/') }
  ];
  var filtered = commands;
  function renderPalette() {
    var q = pInput.value.trim().toLowerCase();
    filtered = commands.filter(function (c) { return c.label.toLowerCase().indexOf(q) !== -1; });
    sel = Math.min(sel, Math.max(0, filtered.length - 1));
    pList.textContent = '';
    filtered.forEach(function (c, i) {
      var li = el('li', { role: 'option', id: 'cmd-' + i, 'aria-selected': String(i === sel) }, [el('span', { text: c.label }), el('span', { text: c.hint })]);
      li.addEventListener('click', function () { runCmd(i); });
      li.addEventListener('pointermove', function () { if (sel !== i) { sel = i; renderPalette(); } });
      pList.appendChild(li);
    });
    if (!filtered.length) pList.appendChild(el('li', { text: 'No results' }));
    pInput.setAttribute('aria-activedescendant', filtered.length ? 'cmd-' + sel : '');
  }
  function openPalette() { lastFocus = document.activeElement; palette.hidden = false; pInput.value = ''; sel = 0; renderPalette(); pInput.focus(); }
  function closePalette() { palette.hidden = true; if (lastFocus && lastFocus.focus) lastFocus.focus(); }
  function runCmd(i) { var c = filtered[i]; closePalette(); if (c) c.run(); }
  $('#open-palette').addEventListener('click', openPalette);
  palette.addEventListener('click', function (e) { if (e.target === palette) closePalette(); });
  pInput.addEventListener('input', function () { sel = 0; renderPalette(); });
  pInput.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowDown') { e.preventDefault(); sel = (sel + 1) % Math.max(1, filtered.length); renderPalette(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); sel = (sel - 1 + filtered.length) % Math.max(1, filtered.length); renderPalette(); }
    else if (e.key === 'Enter') { e.preventDefault(); runCmd(sel); }
    else if (e.key === 'Tab') { e.preventDefault(); }
  });
  document.addEventListener('keydown', function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); palette.hidden ? openPalette() : closePalette(); }
    else if (e.key === 'Escape') { if (!palette.hidden) closePalette(); else closeMenu(); }
  });

  /* ---------- Console easter egg ---------- */
  if (window.console && console.log) {
    console.log('%c<CH/> Hey there, fellow developer!', 'font:700 16px monospace;color:#5eead4');
    console.log('%cLike what you see? Let\'s talk → ' + mail, 'font:13px monospace;color:#818cf8');
  }
})();
