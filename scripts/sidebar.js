/**
 * Lab guide left-hand navigation (self-contained: includes its own styles).
 * Load from head.html:  <script src="/scripts/sidebar.js" type="module"></script>
 * To add or rename a page, edit the LINKS list below.
 */
const LINKS = [
  { text: 'Overview', href: '/overview' },
  { text: 'Environment Access', href: '/environment-access' },
  { text: 'Section 1: Foundations', href: '/' },
  { text: 'Section 2: Author On-Brand Content', href: '/section-2' },
  { text: 'Section 3: Personalize & Evaluate', href: '/section-3' },
];

const CSS = `
html { scroll-behavior: smooth; }
body.has-sidebar header { display: none; }
.lab-sidebar { background: #fff; border-bottom: 1px solid #e1e1e1; font-family: 'Adobe Clean', 'Source Sans 3', 'Source Sans Pro', roboto, arial, sans-serif; box-sizing: border-box; }
.lab-sidebar *, .lab-sidebar *::before, .lab-sidebar *::after { box-sizing: border-box; }
.lab-sidebar-top { display: flex; align-items: center; gap: 12px; padding: 14px 20px; }
.lab-sidebar .lab-brand, .lab-sidebar .lab-brand:any-link { color: #eb1000; font-weight: 800; font-size: 26px; line-height: 1; text-decoration: none; }
.lab-sidebar .lab-title { color: #6e6e6e; font-size: 13px; font-weight: 600; line-height: 1.2; }
.lab-sidebar .lab-toggle { margin-left: auto; padding: 6px 14px; border: 1px solid #e1e1e1; border-radius: 999px; background: #fff; color: #333; font: 600 13px/1 inherit; cursor: pointer; }
.lab-sidebar .lab-list { display: none; margin: 0; padding: 4px 12px 16px; list-style: none; }
.lab-sidebar.open .lab-list { display: block; }
.lab-sidebar .lab-list li { margin: 2px 0; padding: 0; }
.lab-sidebar .lab-list > li > a:any-link { display: block; padding: 9px 12px; border-radius: 10px; color: #333; font-size: 15px; font-weight: 600; line-height: 1.3; text-decoration: none; }
.lab-sidebar .lab-list > li > a:hover { background: #f6f6f8; color: #000; }
.lab-sidebar .lab-list > li.active > a:any-link { background: #fdecea; color: #c4291c; }
.lab-sidebar .lab-sub { margin: 4px 0 8px 14px; padding: 0 0 0 10px; border-left: 2px solid #e1e1e1; list-style: none; }
.lab-sidebar .lab-sub a:any-link { display: block; padding: 5px 8px; border-radius: 6px; color: #555; font-size: 13px; font-weight: 500; line-height: 1.35; text-decoration: none; }
.lab-sidebar .lab-sub a:hover { background: #f6f6f8; color: #000; }
@media (min-width: 900px) {
  .lab-sidebar { position: fixed; top: 0; bottom: 0; left: 0; z-index: 10; width: 280px; overflow-y: auto; border-right: 1px solid #e1e1e1; border-bottom: 0; }
  .lab-sidebar-top { flex-wrap: wrap; align-items: flex-start; padding: 24px 20px 12px; }
  .lab-sidebar .lab-title { flex-basis: 100%; }
  .lab-sidebar .lab-toggle { display: none; }
  .lab-sidebar .lab-list { display: block; padding-top: 8px; }
  body.has-sidebar main, body.has-sidebar footer { margin-left: 280px; }
}
@media (max-width: 899px) {
  .lab-sidebar { position: sticky; top: 0; z-index: 10; }
  .lab-sidebar .lab-list { max-height: 70vh; overflow-y: auto; }
}
`;

function normalize(path) {
  let clean = path.replace(/\.html$/, '').replace(/\/+$/, '');
  if (clean === '/index') clean = '';
  return clean || '/';
}

function slugify(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function buildPageLinks() {
  const all = [...document.querySelectorAll('main h2')];
  const exercises = all.filter((h) => /^exercise/i.test(h.textContent.trim()));
  const headings = exercises.length ? exercises : all;
  if (!headings.length) return null;
  const sub = document.createElement('ul');
  sub.className = 'lab-sub';
  headings.forEach((h) => {
    if (!h.id) h.id = slugify(h.textContent);
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = `#${h.id}`;
    a.textContent = h.textContent.trim().replace(/^exercise\s*/i, '').replace(':', '');
    li.append(a);
    sub.append(li);
  });
  return sub;
}

function build() {
  if (document.querySelector('.lab-sidebar')) return;

  const style = document.createElement('style');
  style.textContent = CSS;
  document.head.append(style);

  const current = normalize(window.location.pathname);
  const aside = document.createElement('aside');
  aside.className = 'lab-sidebar';
  aside.setAttribute('aria-label', 'Lab pages');

  const top = document.createElement('div');
  top.className = 'lab-sidebar-top';
  const brand = document.createElement('a');
  brand.className = 'lab-brand';
  brand.href = '/overview';
  brand.textContent = 'Adobe';
  const title = document.createElement('span');
  title.className = 'lab-title';
  title.textContent = 'CX Coworker Hands-On Lab';
  top.append(brand, title);

  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'lab-toggle';
  toggle.textContent = 'Menu';
  toggle.setAttribute('aria-expanded', 'false');
  toggle.addEventListener('click', () => {
    const open = aside.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  top.append(toggle);

  const list = document.createElement('ul');
  list.className = 'lab-list';
  LINKS.forEach((link) => {
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = link.href;
    a.textContent = link.text;
    li.append(a);
    if (normalize(link.href) === current) {
      li.classList.add('active');
      a.setAttribute('aria-current', 'page');
      const sub = buildPageLinks();
      if (sub) li.append(sub);
    }
    list.append(li);
  });

  aside.append(top, list);
  document.body.prepend(aside);
  document.body.classList.add('has-sidebar');

  aside.addEventListener('click', (e) => {
    if (e.target.closest('a')) {
      aside.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });
}

// The page body is hidden until the site's scripts reveal it, so wait for <main>.
function start() {
  if (document.querySelector('main')) build();
  else setTimeout(start, 50);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', start);
} else {
  start();
}
