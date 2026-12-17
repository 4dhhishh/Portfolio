'use strict';
/* =========================================================
   1. YOUR CONTENT  (edit only this section to personalise)
   Every entry marked SAMPLE is a placeholder, NOT a real achievement.
   ========================================================= */

// Skills: [name, level 10-100]. Levels are just starting guesses; click a bar on the site to change them.
let skills = [
  { t: 'Programming Languages', i: 'terminal', s: [['C', 30], ['Python', 35], ['Java', 20], ['JavaScript', 30]] },
  { t: 'Web Development', i: 'globe', s: [['HTML', 60], ['CSS', 50], ['JavaScript', 30]] },
  { t: 'CS Fundamentals', i: 'layers', s: [['DSA', 20], ['OOP', 25], ['DBMS', 20], ['Networks', 15], ['OS', 15]] },
  { t: 'Tools & Platforms', i: 'tool', s: [['Git & GitHub', 35], ['VS Code', 60], ['MySQL', 25], ['Linux', 20]] }
];

// Achievements: category, title, description, date, link (leave '' if none), sample (true = placeholder)
const achievements = [
  { c: 'Academic', t: 'Semester Result / Subject Topper', d: 'Replace with your real academic result, award or department recognition.', y: '2026-27', l: '', sample: true },
  { c: 'Programming', t: 'HackerRank / Coding Challenge', d: 'Replace with problems you solved or a challenge you completed (add your profile link).', y: '2026-27', l: '', sample: true },
  { c: 'Project', t: 'Personal Portfolio Website', d: 'Replace with a project you built, such as a calculator, student system or Python mini project.', y: '2026-27', l: '', sample: true },
  { c: 'Technical Event', t: 'Hackathon / Workshop Participation', d: 'Replace with an event you really attended or a project you presented.', y: '2026-27', l: '', sample: true },
  { c: 'Learning', t: 'Online Course (e.g. NPTEL)', d: 'Replace with a course or certification you actually completed.', y: '2026-27', l: '', sample: true },
  { c: 'Leadership', t: 'Coding Club / Volunteering', d: 'Replace with events you volunteered at, workshops organised or sessions you led.', y: '2026-27', l: '', sample: true }
];
const catIcons = { Academic: 'award', Programming: 'code', Project: 'layers', 'Technical Event': 'zap', Learning: 'book', Leadership: 'users' };

// Projects: [title, description, [tech], GitHub repo URL, live demo URL]  (use '' until you have a link)
const projects = [
  ['Personal Portfolio Website', 'This responsive site, built with plain HTML, CSS and JavaScript.', ['HTML', 'CSS', 'JavaScript'], 'https://github.com/4dhhishh', ''],
  ['Simple Calculator', 'A calculator that handles basic arithmetic in the browser.', ['HTML', 'CSS', 'JavaScript'], '', ''],
  ['Student Record Management', 'Add, search, update and delete student records from the command line.', ['Python'], '', ''],
  ['To-Do List App', 'Add, tick off and delete tasks with a clean interface.', ['JavaScript'], '', ''],
  ['Library Management System', 'Manage books and members using a database.', ['Python', 'MySQL'], '', ''],
  ['Number Guessing Game', 'Guess the secret number with hints and a score.', ['Python'], '', ''],
  ['Tic-Tac-Toe Game', 'Two-player game with win and draw detection.', ['HTML', 'CSS', 'JavaScript'], '', '']
];

// Certificates: [title, issuer, date, icon]  (all samples, replace with real ones)
const certs = [
  ['Programming Fundamentals (SAMPLE)', '[Issuing organisation]', '[Month Year]', 'code'],
  ['Python Course (SAMPLE)', '[Issuing organisation]', '[Month Year]', 'terminal'],
  ['Web Development (SAMPLE)', '[Issuing organisation]', '[Month Year]', 'globe'],
  ['Database / SQL (SAMPLE)', '[Issuing organisation]', '[Month Year]', 'db'],
  ['Technical Workshop (SAMPLE)', '[Organiser]', '[Month Year]', 'zap'],
  ['Online Course Completion (SAMPLE)', '[Platform]', '[Month Year]', 'book']
];

// Activities timeline: [title, description, when, icon]  (all samples)
const activities = [
  ['College Workshop (SAMPLE)', 'Describe a workshop you attended and what you learned.', '[Date]', 'tool'],
  ['Technical Seminar (SAMPLE)', 'Add the topic and speaker.', '[Date]', 'cap'],
  ['Coding Bootcamp (SAMPLE)', 'Add the bootcamp name and skills gained.', '[Date]', 'terminal'],
  ['Hackathon (SAMPLE)', 'Add the event, your team and your role.', '[Date]', 'zap'],
  ['Department Activity (SAMPLE)', 'Add what you took part in.', '[Date]', 'users'],
  ['Tech Fest (SAMPLE)', 'Add the fest name and your participation.', '[Date]', 'trophy'],
  ['Volunteering (SAMPLE)', 'Add how you helped at an event.', '[Date]', 'users'],
  ['Peer-Learning Session (SAMPLE)', 'Add the topic you studied or taught.', '[Date]', 'book']
];

// Words typed in the hero
const roles = ['Aspiring Software Developer', 'Curious Problem Solver', 'Web Development Learner', 'Future Tech Creator'];

/* =========================================================
   2. HELPERS
   ========================================================= */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const rand = (a, b) => Math.random() * (b - a) + a;
const ic = n => `<svg class="ic" aria-hidden="true"><use href="#i-${n}"/></svg>`;

// Makes an orange placeholder image (used when you have no real picture yet)
function ph(label) {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='640' height='400'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#F4A261'/><stop offset='1' stop-color='#D97745'/></linearGradient></defs><rect width='640' height='400' fill='url(#g)'/><text x='320' y='205' font-family='sans-serif' font-size='30' font-weight='700' fill='#17243A' text-anchor='middle'>${label}</text></svg>`;
  return 'data:image/svg+xml,' + encodeURIComponent(svg);
}

// Small pop-up message
let toastTimer;
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2800);
}

// Link helper: empty URL gives a "coming soon" button instead of a broken link
const link = (url, label, icon, cls = 'btn-o') => url
  ? `<a class="btn sm ${cls} pfx" href="${url}" target="_blank" rel="noopener">${ic(icon)}${label}</a>`
  : `<a class="btn sm ${cls} pfx soon" href="#">${ic(icon)}${label}</a>`;

/* =========================================================
   3. SCROLL REVEAL ANIMATION
   ========================================================= */
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    io.unobserve(e.target);
    setTimeout(() => (e.target.style.transitionDelay = ''), 1000);
  });
}, { threshold: 0.12 });

function reveal(root = document) {
  $$('.rv:not(.in)', root).forEach((el, i) => {
    el.style.transitionDelay = (i % 6) * 0.09 + 's';
    io.observe(el);
  });
}

/* =========================================================
   4. BUILD SECTIONS FROM THE DATA ABOVE
   ========================================================= */
// --- Skills (editable: click bar = change level, X = remove, form = add) ---
try { const saved = JSON.parse(localStorage.getItem('skills-v1')); if (saved) skills = saved; } catch (e) { /* storage unavailable, ignore */ }
const saveSkills = () => { try { localStorage.setItem('skills-v1', JSON.stringify(skills)); } catch (e) {} };

function fillSkills(ul, g) {
  ul.innerHTML = '';
  g.s.forEach((sk, idx) => {
    const li = document.createElement('li');
    li.innerHTML = `<span>${sk[0]}</span><div class="bar" title="Click to change level"><i style="--v:${sk[1]}%"></i></div><button class="rm" aria-label="Remove ${sk[0]}">${ic('x')}</button>`;
    $('.bar', li).onclick = () => { sk[1] = sk[1] >= 100 ? 10 : sk[1] + 10; $('i', li).style.setProperty('--v', sk[1] + '%'); saveSkills(); };
    $('.rm', li).onclick = () => { g.s.splice(idx, 1); saveSkills(); fillSkills(ul, g); };
    ul.appendChild(li);
  });
}
skills.forEach(g => {
  const card = document.createElement('article');
  card.className = 'card rv';
  card.innerHTML = `<div class="row"><span class="bdg pfx">${ic(g.i)}</span><h3>${g.t}</h3></div><ul class="sk"></ul>
    <form class="add"><input placeholder="Add a skill" maxlength="24" aria-label="Add skill to ${g.t}"><button class="btn btn-o sm" aria-label="Add skill">${ic('plus')}</button></form>`;
  const ul = $('.sk', card);
  fillSkills(ul, g);
  $('form', card).onsubmit = e => {
    e.preventDefault();
    const inp = $('input', card), name = inp.value.trim();
    if (!name) return;
    g.s.push([name, 30]); inp.value = ''; saveSkills(); fillSkills(ul, g);
  };
  $('#skillGrid').appendChild(card);
});

// --- Achievements with category filter ---
const cats = ['All', ...Object.keys(catIcons)];
function showAch(filter) {
  const grid = $('#achGrid');
  grid.innerHTML = achievements.filter(a => filter === 'All' || a.c === filter).map((a, i) => `
    <article class="card ach rv">
      <div class="row"><span class="bdg pfx">${ic(catIcons[a.c])}</span><span class="tag">${a.c}</span>${a.sample ? '<span class="tag sample">SAMPLE</span>' : ''}</div>
      <h3>${a.t}</h3><p>${a.d}</p>
      <div class="meta"><span>${a.y}</span></div>
      <img data-ph="Proof Image" data-title="${a.t}" data-sub="${a.c} · ${a.y}" alt="Proof image placeholder for ${a.t}">
      <div class="btns" style="margin:.8rem 0 0">${link(a.l, 'View Link', 'ext')}</div>
    </article>`).join('');
  setPlaceholders(grid); reveal(grid);
}
$('#tabs').innerHTML = cats.map((c, i) => `<button class="tab pfx${i ? '' : ' on'}" role="tab">${c}</button>`).join('');
$$('.tab').forEach(b => b.onclick = () => { $$('.tab').forEach(x => x.classList.remove('on')); b.classList.add('on'); showAch(b.textContent); });

// --- Projects ---
$('#projGrid').innerHTML = projects.map(p => `
  <article class="card proj tilt rv">
    <img data-ph="${p[0]}" data-title="${p[0]}" data-sub="Project preview" alt="Preview placeholder for ${p[0]}">
    <h3>${p[0]}</h3><p>${p[1]}</p>
    <div>${p[2].map(t => `<span class="tag">${t}</span>`).join('')}</div>
    <div class="btns">${link(p[3], 'GitHub', 'github')}${link(p[4], 'Live Demo', 'eye', 'btn-p')}</div>
  </article>`).join('');

// --- Certificates ---
$('#certGrid').innerHTML = certs.map((c, i) => `
  <article class="card cert rv">
    <div class="row"><span class="bdg pfx">${ic(c[3])}</span></div>
    <h3>${c[0]}</h3><p>${c[1]}</p><p>${c[2]}</p>
    <div class="btns" style="margin:.8rem 0 0"><button class="btn btn-p sm pfx" data-cert="${i}">${ic('eye')}View Certificate</button></div>
  </article>`).join('');

// --- Activities timeline ---
$('#actList').innerHTML = activities.map(a => `
  <div class="tl-i card rv"><div class="row"><span class="bdg pfx">${ic(a[3])}</span><div><b>${a[0]}</b><br><span class="mu">${a[2]}</span></div></div><p>${a[1]}</p></div>`).join('');

// Fill every <img data-ph="..."> with an orange placeholder picture
function setPlaceholders(root = document) {
  $$('img[data-ph]', root).forEach(img => { img.src = ph(img.dataset.ph); });
}
setPlaceholders();
showAch('All');
reveal();
$('#year').textContent = new Date().getFullYear();

/* =========================================================
   5. NAVIGATION: hamburger, smooth scroll, active link
   ========================================================= */
const burger = $('.burger'), menu = $('#menu');
burger.onclick = () => {
  const open = menu.classList.toggle('open');
  burger.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
};
$$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
  const id = a.getAttribute('href');
  if (id.length < 2 || a.classList.contains('soon')) return;
  const target = $(id);
  if (!target) return;
  e.preventDefault();
  target.scrollIntoView({ behavior: 'smooth' });
  menu.classList.remove('open'); burger.classList.remove('open'); burger.setAttribute('aria-expanded', false);
}));

const navLinks = $$('#menu a');
const spy = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id));
  });
}, { rootMargin: '-45% 0px -50% 0px' });
$$('main section[id]').forEach(s => spy.observe(s));

/* =========================================================
   6. THEME TOGGLE + BACK TO TOP
   ========================================================= */
function setTheme(mode) {
  document.documentElement.dataset.theme = mode;
  $('#theme use').setAttribute('href', mode === 'dark' ? '#i-sun' : '#i-moon');
  try { localStorage.setItem('theme', mode); } catch (e) {}
}
let startTheme = 'light';
try { startTheme = localStorage.getItem('theme') || 'light'; } catch (e) {}
setTheme(startTheme);
$('#theme').onclick = () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');

const topBtn = $('#top');
window.addEventListener('scroll', () => topBtn.classList.toggle('show', scrollY > 500));
topBtn.onclick = () => scrollTo({ top: 0, behavior: 'smooth' });

/* =========================================================
   7. HERO: typing animation + floating code symbols
   ========================================================= */
let ri = 0, ci = 0, deleting = false;
function type() {
  const word = roles[ri];
  ci += deleting ? -1 : 1;
  $('#typed').textContent = word.slice(0, ci);
  let delay = deleting ? 40 : 90;
  if (!deleting && ci === word.length) { deleting = true; delay = 1400; }
  else if (deleting && ci === 0) { deleting = false; ri = (ri + 1) % roles.length; delay = 400; }
  setTimeout(type, delay);
}
type();

['</>', '{ }', 'C', 'Py', 'JS', '01', '#', '()', '=>', 'if', '[ ]', 'Java'].forEach(s => {
  const el = document.createElement('span');
  el.className = 'sym';
  el.textContent = s;
  el.style.cssText = `left:${rand(2, 94)}%;top:${rand(8, 80)}%;font-size:${rand(1.1, 2.4)}rem;--t:${rand(5, 10)}s;animation-delay:${rand(-8, 0)}s`;
  $('#symbols').appendChild(el);
});

/* =========================================================
   8. BUBBLES (click to pop!), PARTICLES, CURSOR TRAIL
   ========================================================= */
function makeBubble() {
  const b = document.createElement('span');
  b.className = 'bubble';
  b.style.cssText = `--s:${rand(14, 84)}px;--t:${rand(11, 26)}s;--w:${rand(-70, 70)}px;left:${rand(0, 98)}%;animation-delay:${rand(-22, 0)}s`;
  b.onclick = e => {
    burst(e.clientX, e.clientY, 10);
    b.classList.add('pop');
    setTimeout(() => { b.classList.remove('pop'); }, 350);
  };
  $('#bubbles').appendChild(b);
}
for (let i = 0; i < 30; i++) makeBubble();

// Particle burst from a point on screen
function burst(x, y, n = 10) {
  const colors = ['#D97745', '#F4A261', '#E8A477', '#FFFFFF'];
  for (let i = 0; i < n; i++) {
    const p = document.createElement('i'), a = rand(0, 6.28), d = rand(30, 80), z = rand(4, 9);
    p.className = 'pt';
    p.style.cssText = `left:${x}px;top:${y}px;--dx:${Math.cos(a) * d}px;--dy:${Math.sin(a) * d}px;--z:${z}px;--c:${colors[i % 4]}`;
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 800);
  }
}
// Particles when hovering any icon (.pfx) ...
document.addEventListener('pointerover', e => {
  const t = e.target.closest('.pfx');
  if (t && !t.contains(e.relatedTarget)) {
    const r = t.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + r.height / 2, 12);
  }
});
// ... plus a click burst anywhere
document.addEventListener('click', e => burst(e.clientX, e.clientY, 7));
// ... plus icons twinkle by themselves every second
setInterval(() => {
  if (document.hidden) return;
  const visible = $$('.pfx').filter(el => { const r = el.getBoundingClientRect(); return r.top > 60 && r.bottom < innerHeight && r.width; });
  if (!visible.length) return;
  const r = visible[Math.floor(Math.random() * visible.length)].getBoundingClientRect();
  burst(r.left + r.width / 2, r.top + r.height / 2, 5);
}, 1000);

// Bubble trail behind the mouse
let lastTrail = 0;
document.addEventListener('pointermove', e => {
  if (e.pointerType !== 'mouse' || Date.now() - lastTrail < 70) return;
  lastTrail = Date.now();
  const t = document.createElement('i');
  t.className = 'trail';
  t.style.left = e.clientX + 'px'; t.style.top = e.clientY + 'px';
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 900);
});

/* =========================================================
   9. INTERACTIVE CARDS, PLACEHOLDER LINKS, MODAL
   ========================================================= */
// 3D tilt on project cards
document.addEventListener('pointermove', e => {
  const card = e.target.closest('.tilt');
  $$('.tilt').forEach(c => { if (c !== card) c.style.transform = ''; });
  if (!card) return;
  const r = card.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
  card.style.transform = `perspective(700px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateY(-8px)`;
});

// Placeholder buttons with no link yet
document.addEventListener('click', e => {
  const a = e.target.closest('a.soon');
  if (a) { e.preventDefault(); toast('Add your real link in js/script.js to activate this button'); }
});

// Popup preview for certificates and proof images
const modal = $('#modal');
function openModal(title, sub, label) {
  $('#mImg').src = ph(label);
  $('#mTitle').textContent = title;
  $('#mSub').textContent = sub;
  modal.classList.add('open');
}
document.addEventListener('click', e => {
  const cert = e.target.closest('[data-cert]');
  if (cert) { const c = certs[cert.dataset.cert]; openModal(c[0], c[1] + ' · ' + c[2], 'Certificate Preview'); return; }
  const img = e.target.closest('img[data-title]');
  if (img) openModal(img.dataset.title, img.dataset.sub, img.dataset.ph);
  if (e.target === modal || e.target.closest('.mclose')) modal.classList.remove('open');
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') modal.classList.remove('open'); });

/* =========================================================
   10. CONTACT FORM VALIDATION
   ========================================================= */
$('#form').addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target, v = n => f.elements[n].value.trim();
  const rules = {
    name: [v('name').length >= 2, 'Please enter your name'],
    email: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v('email')), 'Please enter a valid email'],
    subject: [v('subject').length >= 3, 'Subject needs at least 3 characters'],
    message: [v('message').length >= 10, 'Message needs at least 10 characters']
  };
  let ok = true;
  Object.keys(rules).forEach(n => {
    const err = f.elements[n].parentElement.querySelector('.err');
    err.textContent = rules[n][0] ? '' : rules[n][1];
    if (!rules[n][0]) ok = false;
  });
  if (!ok) { toast('Please fix the highlighted fields'); return; }
  // No backend: open the visitor's email app with the message filled in
  const body = `${v('message')}\n\nFrom: ${v('name')} (${v('email')})`;
  location.href = `mailto:your.email@example.com?subject=${encodeURIComponent(v('subject'))}&body=${encodeURIComponent(body)}`;
  toast('Looks good! Opening your email app…');
  f.reset();
});
