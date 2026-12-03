export const GH = 'https://github.com/ChintanHirpara2707';
export const LINKEDIN = 'https://www.linkedin.com/in/chintan-hirpara/';
export const RESUME = 'Chintan_Hirpara_Resume.pdf';
/** Assembled at runtime so the address never appears as plain text in the bundle. */
export const getEmail = () => ['chintan', 'secdev'].join('.') + String.fromCharCode(64) + ['gmail', 'com'].join('.');

export type Motif = 'orbit' | 'waves' | 'grid' | 'bars' | 'nodes' | 'stack' | 'rings' | 'lines';

export interface Project {
  id: string;
  title: string;
  disc: string;
  year: string;
  tone: string;
  motif: Motif;
  kicker: string[];
  intro: string;
  facts: [string, string][];
  challenge: string;
  approach: string[];
  arch: [string, string][];
  stack: string[];
  live?: string;
  code?: string;
}

export const capabilities = [
  { t: 'Frontend engineering', d: 'Interfaces that feel instant and read like editorial design — server-rendered where it matters, animated where it helps, accessible everywhere.', s: ['React', 'Next.js App Router', 'Angular', 'Astro', 'TypeScript', 'Tailwind', 'Framer Motion', 'GSAP', 'WebGL / GLSL', 'React Native'] },
  { t: 'Backend & API design', d: 'Typed REST APIs with clean MVC boundaries, schema validation at the edge of every handler and predictable error contracts.', s: ['Node.js', 'Express', 'NestJS', 'REST', 'MVC', 'PostgreSQL', 'MongoDB', 'MySQL', 'Supabase'] },
  { t: 'Security engineering', d: 'Security as a design input: authentication, authorisation, Row-Level Security and OWASP Top 10 mitigations designed in — then verified with real tooling.', s: ['OWASP Top 10', 'JWT / OAuth', 'RBAC', 'Row-Level Security', 'Input validation', 'Burp Suite', 'Metasploit', 'Secure SDLC'] },
  { t: 'Applied AI systems', d: 'LLM features that hold up in production — retrieval-augmented generation, embeddings and vector search grounded in your own data.', s: ['Claude API', 'OpenAI', 'Gemini', 'RAG', 'Embeddings', 'Vector search', 'Local models'] },
  { t: 'Cloud, delivery & ops', d: 'From domain and DNS to deploy pipeline and analytics — I own the path to production, not just the code.', s: ['AWS Lightsail & S3', 'Cloudflare R2', 'Vercel', 'cPanel', 'DNS', 'PostHog', 'Git', 'Linux'] },
];

export const projects: Project[] = [
  {
    id: 'aetrova', title: 'Aetrova', disc: 'AI platform · Backend', year: '2026', tone: '#1a0f1f', motif: 'orbit',
    kicker: ['AI platform', 'In development', 'Lead engineer'],
    intro: 'An AI-powered brand intelligence platform that gives large language models real, retrievable context about a brand.',
    facts: [['Role', 'Architecture & build'], ['Type', 'Product'], ['Infra', 'AWS Lightsail'], ['Status', 'In development']],
    challenge: "Generic LLM output knows nothing about a specific brand. The platform needed to retrieve the right brand context at query time and feed it to the model — fast, and without leaking one tenant's data into another's answers.",
    approach: ['Claude LLM integration behind a typed Node.js / TypeScript service layer', 'Vector search for brand-context retrieval (retrieval-augmented generation)', 'PostgreSQL for structured data, Cloudflare R2 for object storage', 'Developer CLI for operating and testing the platform', 'Deployed on AWS Lightsail'],
    arch: [['Client', 'Web app · Developer CLI'], ['API', 'Node.js · TypeScript'], ['Retrieval', 'Embeddings · Vector search'], ['Model', 'Claude LLM'], ['Storage', 'PostgreSQL · Cloudflare R2'], ['Infra', 'AWS Lightsail']],
    stack: ['Node.js', 'TypeScript', 'PostgreSQL', 'Vector Search', 'Claude API', 'Cloudflare R2', 'AWS Lightsail'],
  },
  {
    id: 'renol', title: 'Renol Foods', disc: 'Client · Creative dev', year: '2026', tone: '#1d120c', motif: 'waves',
    kicker: ['Client project', 'Live', 'Design & engineering'],
    intro: 'A responsive website for a food-powder manufacturer, built around an interactive WebGL product showcase.',
    facts: [['Role', 'Design & build'], ['Client', 'Renol Foods'], ['Catalogue', '37 products · 6 categories'], ['Hosting', 'Vercel']],
    challenge: 'Make powdered food products feel tactile and premium on screen while keeping a 37-product catalogue fast, filterable and easy to enquire about.',
    approach: ['Scroll- and drag-driven product showcase with GSAP', 'WebGL shader-rendered 3D fruit carousel with particle effects', 'Filterable product listing across 6 categories', 'Licence badges and a WhatsApp-based enquiry flow', 'Static-first Astro build deployed on Vercel'],
    arch: [['Build', 'Astro · TypeScript'], ['Motion', 'GSAP · WebGL (GLSL)'], ['UI', 'Tailwind CSS'], ['Conversion', 'WhatsApp enquiry'], ['Edge', 'Vercel CDN']],
    stack: ['Astro', 'TypeScript', 'Tailwind CSS', 'GSAP', 'WebGL', 'GLSL', 'Vercel'],
    live: 'https://renolfoods.com',
  },
  {
    id: 'terrafido', title: 'Terrafido Impex', disc: 'Client · B2B web', year: '2026', tone: '#0c1524', motif: 'grid',
    kicker: ['Client project', 'Live', 'Full build'],
    intro: 'A B2B corporate website for a PAN-India construction-chemical supplier.',
    facts: [['Role', 'Design & build'], ['Client', 'Terrafido Impex'], ['Catalogue', '9 products'], ['Hosting', 'Vercel']],
    challenge: 'Present technical construction chemicals with enough credibility for B2B buyers — certifications, machinery and products — and turn visits into qualified enquiries.',
    approach: ['Next.js App Router with TypeScript', '9-product catalogue, machinery gallery and ISO certification showcase', 'Framer Motion animations and shadcn/ui components', 'WhatsApp inquiry flow for fast B2B leads'],
    arch: [['Framework', 'Next.js App Router'], ['UI', 'Tailwind · shadcn/ui'], ['Motion', 'Framer Motion'], ['Conversion', 'WhatsApp inquiry'], ['Edge', 'Vercel']],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'shadcn/ui', 'Vercel'],
    live: 'https://terrafidoimpex.com',
  },
  {
    id: 'startup24', title: 'Startup24 Support', disc: 'Client · Full-stack', year: '2025', tone: '#1f1a0c', motif: 'bars',
    kicker: ['Client project', 'Live', 'Full-stack & deployment'],
    intro: 'A production consultancy platform with a custom admin dashboard, media storage and product analytics.',
    facts: [['Role', 'Full-stack & DevOps'], ['Client', 'Startup24 Support'], ['Data', 'PostgreSQL · S3'], ['Hosting', 'Hostinger cPanel']],
    challenge: 'Give a non-technical team full control of their content while keeping the public site fast and measurable — and own the deployment end to end.',
    approach: ['Next.js with mixed SSR / CSR rendering', 'Custom admin dashboard backed by PostgreSQL', 'AWS S3 media storage', 'PostHog analytics', 'Full Hostinger cPanel deployment including domain and DNS configuration'],
    arch: [['Client', 'Next.js SSR / CSR'], ['Admin', 'Custom dashboard'], ['Data', 'PostgreSQL'], ['Media', 'AWS S3'], ['Insight', 'PostHog'], ['Infra', 'cPanel · DNS']],
    stack: ['Next.js', 'PostgreSQL', 'AWS S3', 'shadcn/ui', 'PostHog', 'cPanel'],
    live: 'https://startup24support.com',
  },
  {
    id: 'adhyay', title: 'Adhyay Placement', disc: 'Mobile · Data security', year: '2026', tone: '#0f1a1a', motif: 'nodes',
    kicker: ['Product', 'In progress', 'Mobile + web'],
    intro: 'A recruitment platform with three user roles, where the database itself guarantees each role sees only its own data.',
    facts: [['Role', 'Full-stack'], ['Roles', '3 user roles'], ['Schema', '7 related tables'], ['Security', 'Row-Level Security']],
    challenge: 'Students, recruiters and administrators share one database. A single missed check in application code could expose private data — so isolation had to live in the database too.',
    approach: ['Normalized PostgreSQL schema of 7 related tables', 'Supabase Row-Level Security policies per role', 'Role-based authentication with JWT', 'React Native + Expo client in TypeScript'],
    arch: [['Client', 'React Native · Expo'], ['Auth', 'Supabase Auth · JWT'], ['Policy', 'Row-Level Security'], ['Data', 'PostgreSQL (7 tables)']],
    stack: ['React Native', 'Expo', 'TypeScript', 'Supabase', 'PostgreSQL', 'RLS', 'JWT'],
    live: 'https://adhyayplacement.vercel.app', code: GH + '/adhyay_placement_portal',
  },
  {
    id: 'wms', title: 'Warehouse OS', disc: 'Full-stack · RBAC', year: '2026', tone: '#10180f', motif: 'stack',
    kicker: ['Full-stack system', 'Open source', 'MEAN / MERN'],
    intro: 'A warehouse service and inventory management system with real-time tracking and role-specific permissions.',
    facts: [['Role', 'Architecture & build'], ['API', '10+ secure endpoints'], ['Auth', 'JWT · RBAC'], ['Pattern', 'MVC']],
    challenge: 'Warehouse staff, managers and admins need different views of the same live inventory — without any role reaching data it should not.',
    approach: ['10+ secure REST endpoints with JWT authentication', 'Role-based access control aligned with OWASP Top 10', 'Real-time inventory tracking', 'Backend structured as routes → controllers → models'],
    arch: [['Client', 'Angular / React'], ['API', 'Express REST'], ['Auth', 'JWT · RBAC middleware'], ['Logic', 'Controllers · Models'], ['Data', 'MongoDB']],
    stack: ['Angular', 'React', 'Node.js', 'Express', 'MongoDB', 'JWT', 'RBAC'],
    code: GH + '/Warehouse-Management-System',
  },
  {
    id: 'adhyaksh', title: 'Adhyaksh', disc: 'AI · Local-first desktop', year: '2026', tone: '#200d0d', motif: 'rings',
    kicker: ['AI assistant', 'Open source', 'Local-first'],
    intro: 'A private, local-first desktop assistant for Windows that understands English, Hindi, Gujarati, Hinglish and Gujlish.',
    facts: [['Role', 'Solo build'], ['Platform', 'Windows desktop'], ['Languages', '5 incl. code-mixed'], ['Privacy', 'Offline-first']],
    challenge: "Most assistants send everything to the cloud and only understand English. This one needed to run privately on the user's machine and understand how people in Gujarat actually speak.",
    approach: ['Offline voice and vision', "RAG notebooks over the user's own documents", 'Desktop HUD interface', 'Support for code-mixed Hinglish and Gujlish'],
    arch: [['Input', 'Voice · Vision · Text'], ['Language', 'EN · HI · GU · mixed'], ['Memory', 'RAG notebooks'], ['Output', 'Desktop HUD']],
    stack: ['Python', 'LLM', 'RAG', 'Speech', 'Vision'],
    code: GH + '/adhyaksh_claude',
  },
  {
    id: 'lms', title: 'Library System', disc: 'MERN · Secure APIs', year: '2025', tone: '#121218', motif: 'lines',
    kicker: ['Full-stack system', 'Open source', 'MERN'],
    intro: 'A library platform where admins and members manage books, issues, returns, fines and reports.',
    facts: [['Role', 'Full-stack'], ['Auth', 'JWT · RBAC'], ['Users', 'Admins & members'], ['Focus', 'SQLi / XSS hardening']],
    challenge: 'Two very different user types share one system, and every form is a potential injection point.',
    approach: ['React frontend with Express REST APIs on MongoDB', 'JWT login with admin / member role separation', 'Input validation and parameterised queries to eliminate SQL injection and XSS', 'Admin dashboard with fines and reports'],
    arch: [['Client', 'React'], ['API', 'Express REST'], ['Auth', 'JWT · RBAC'], ['Data', 'MongoDB']],
    stack: ['MongoDB', 'Express', 'React', 'Node.js', 'JWT', 'RBAC'],
    code: GH + '/LibraryManagementSystem',
  },
];

export const archive: [string, string, string][] = [
  ['CyberShield', 'Full-stack vulnerability tracker', GH + '/cybershield'],
  ['PasswordShield', 'Strength, generation & leak checks', GH + '/PasswordShield'],
  ['Attire', 'AI wardrobe & outfit organiser', GH + '/Attire'],
  ['Metro Hacks Brief', 'Transit ridership anomaly brief', GH + '/metro-hacks-morning-brief'],
  ['Document Q&A Chat', 'Chat with your documents', GH + '/document_qa_chat'],
  ['Rustom Car Dealer', 'Django dealership, customer & admin', GH + '/RustomCarDealer'],
  ['Music Player', 'Android · Kotlin', GH + '/MusicPlayer'],
  ['Daily Thought', 'Android · Kotlin', GH + '/DailyThought'],
  ['To-Do', 'Android · Kotlin', GH + '/ToDoApp'],
];

export const toolbox: { h: string; items: string[]; span?: 'wide' | 'tall' }[] = [
  { h: 'Languages', items: ['TypeScript', 'JavaScript', 'SQL', 'Python', 'Kotlin', 'Java', 'HTML / CSS'], span: 'tall' },
  { h: 'Frontend', items: ['React', 'Next.js', 'Angular', 'Astro', 'Redux Toolkit', 'Tailwind', 'GSAP', 'Motion', 'WebGL / GLSL'], span: 'wide' },
  { h: 'Backend', items: ['Node.js', 'Express', 'NestJS', 'REST', 'MVC'] },
  { h: 'Data', items: ['PostgreSQL', 'MongoDB', 'MySQL', 'Supabase', 'Firebase', 'Vector DB'] },
  { h: 'Security', items: ['OWASP Top 10', 'JWT / OAuth', 'RBAC · RLS', 'Burp Suite', 'Metasploit', 'Kali Linux'], span: 'wide' },
  { h: 'AI', items: ['Claude', 'OpenAI', 'Gemini', 'RAG', 'Embeddings'] },
  { h: 'Cloud & tools', items: ['AWS', 'Cloudflare R2', 'Vercel', 'Git', 'Postman', 'PostHog', 'Jira'] },
];

export const layers = [
  { k: 'L0', l: 'Edge & CDN', s: 'Vercel · Cloudflare', h: 'The perimeter', p: 'Requests hit a CDN first. Static assets are cached, TLS is enforced and security headers are applied before any code runs.', b: ['HTTPS only + HSTS', 'Strict Content-Security-Policy', 'Frame, MIME & referrer headers'] },
  { k: 'L1', l: 'Client', s: 'React · Next.js', h: 'Fast, honest UI', p: 'Server-render what search engines and first paint need; hydrate only what must be interactive. The client never holds secrets.', b: ['SSR / static where possible', 'No secrets in bundles', 'Escaped output — no raw HTML'] },
  { k: 'L2', l: 'Auth', s: 'JWT · OAuth', h: 'Who are you?', p: 'Short-lived tokens, verified on every request. Sessions are revocable and credentials never touch logs.', b: ['Signed, expiring tokens', 'Hashed credentials', 'Rate-limited sign-in'] },
  { k: 'L3', l: 'API', s: 'Node · Express · Nest', h: 'What may you do?', p: 'Every handler validates its input against a schema and checks role-based permissions before touching data.', b: ['Schema validation on every route', 'RBAC middleware', 'Uniform error contracts'] },
  { k: 'L4', l: 'Data', s: 'PostgreSQL · Mongo', h: 'The second lock', p: 'Parameterised queries only. Where the platform allows, Row-Level Security makes the database itself refuse cross-role reads.', b: ['Parameterised queries', 'Row-Level Security policies', 'Least-privilege DB roles'] },
  { k: 'L5', l: 'Intelligence', s: 'LLM · RAG · Vectors', h: 'Grounded AI', p: 'Model calls stay server-side, grounded in retrieved context, with tenant boundaries respected at retrieval time.', b: ['Server-side model keys', 'Retrieval scoped per tenant', 'Model output treated as untrusted'] },
];

export const timeline: [string, string, string][] = [
  ['2026', 'Aetrova — AI brand intelligence platform', 'Product · Lead engineer'],
  ['2026', 'Renol Foods & Terrafido Impex', 'Client delivery'],
  ['2026', 'Two papers published, ICAICS-2026', 'Research'],
  ['2026', 'Poster — ICMOTARSS-2026', 'International conference'],
  ['2025—27', 'M.Sc. Information Technology, LJK University', 'Education'],
  ['2025', 'Startup24 Support — production Next.js platform', 'Client delivery'],
  ['2025', 'The Hacker Meetup — hands-on pentesting', 'Security'],
  ['2025', 'Poster — ICRAECA 2025, Industry 4.0', 'International conference'],
  ['2025', 'Technical volunteer, Convocation — 500+ attendees', 'Operations'],
  ['2023—26', 'GDG Ahmedabad community', 'Community'],
  ['2022—25', 'B.Sc. Information Technology, LJK University', 'Education'],
];

export const publications = [
  { t: 'AI-Driven Cybersecurity in Smart Agriculture: Threats, Challenges, and Secure System Architectures.', links: [['Paper', 'https://spujstmr.in/artical.php?vd=34&ad=96'], ['ResearchGate', 'https://www.researchgate.net/publication/410946377']] },
  { t: 'Comparative Study of Leading AI Models: Performance, Capabilities, Accuracy, and Applications.', links: [['Paper', 'https://spujstmr.in/artical.php?vd=34&ad=97']] },
];

export const certifications: [string, string][] = [
  ['Front-End Web Development Professional Certificate', 'Meta'],
  ['OCI 2025 Certified AI Foundations Associate', 'Oracle'],
  ['Generative AI for Software Developers', 'IBM'],
  ['Build Your First Android App', 'CentraleSupélec'],
];

/** Only allow https: / mailto: links to be rendered. */
export function safeUrl(u: string): string | undefined {
  try {
    const p = new URL(u, window.location.href);
    return p.protocol === 'https:' || p.protocol === 'mailto:' ? p.href : undefined;
  } catch {
    return undefined;
  }
}
