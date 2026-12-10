/**
 * Lab guide left-hand navigation.
 * Lists the lab sections, highlights the current one and, under it, lists that page's
 * exercises. Self-starting: load this file from head.html. No changes to scripts.js needed.
 *
 * To add or rename a section, edit the LINKS list below.
 */
const LINKS = [
  { text: 'Overview', href: '/overview' },
  { text: 'Environment Access', href: '/environment-access' },
  { text: 'Section 1: Foundations', href: '/' },
  { text: 'Section 2: Author On-Brand Content', href: '/section-2' },
  { text: 'Section 3: Personalize & Evaluate', href: '/section-3' },
];

function normalize(path) {
  const clean = path.replace(/\.html$/, '').replace(/\/+$/, '');
  return clean || '/';
}

function slugify(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function buildExerciseLinks() {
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
    // "Exercise 1.1: Set up and orient" -> "1.1 Set up and orient"
    a.textContent = h.textContent.trim().replace(/^exercise\s*/i, '').replace(':', '');
    li.append(a);
    sub.append(li);
  });
  return sub;
}

function build() {
  if (document.querySelector('.lab-sidebar')) return;
  const current = normalize(window.location.pathname);

  const aside = document.createElement('aside');
  aside.className = 'lab-sidebar';
  aside.setAttribute('aria-label', 'Lab sections');

  const top = document.createElement('div');
  top.className = 'lab-sidebar-top';
  top.innerHTML = '<a class="lab-brand" href="/">Adobe</a><span class="lab-title">CX Coworker Hands-On Lab</span>';

  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'lab-toggle';
  toggle.textContent = 'Sections';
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
      const sub = buildExerciseLinks();
      if (sub) li.append(sub);
    }
    list.append(li);
  });

  aside.append(top, list);
  document.body.prepend(aside);
  document.body.classList.add('has-sidebar');

  // close the mobile menu after choosing a link
  aside.addEventListener('click', (e) => {
    if (e.target.closest('a')) {
      aside.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', build);
} else {
  build();
}
