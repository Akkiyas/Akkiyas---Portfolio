'use strict';
/* ===== EDIT THESE ===== */
const CONFIG = {
  github: 'https://github.com/your-username',
  linkedin: 'https://www.linkedin.com/in/mohamed-akkiyas',
  repos: { foodOrdering: '', busTracking: '' } // project GitHub repo URLs
};
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];

/* Loader */
addEventListener('load', () => setTimeout(() => $('#loader').classList.add('done'), REDUCED ? 0 : 700));

/* Editable links: disabled until a URL is provided */
function setLink(a, url, label) {
  if (url) { a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer'; a.removeAttribute('aria-disabled'); a.removeAttribute('title'); }
  else { a.removeAttribute('href'); a.setAttribute('aria-disabled', 'true'); a.title = label + ' link not added yet (edit CONFIG in script.js)'; a.addEventListener('click', e => e.preventDefault()); }
}
$$('[data-social]').forEach(a => setLink(a, CONFIG[a.dataset.social], a.textContent));
$$('[data-repo-link]').forEach(a => setLink(a, CONFIG.repos[a.dataset.repoLink], 'GitHub'));

/* Skill icon fallback: show the first letter if an icon fails to load */
document.addEventListener('error', e => { const i = e.target; if (i.classList && i.classList.contains('ico')) { const s = document.createElement('span'); s.className = 'fb'; s.textContent = i.closest('li').textContent.trim()[0]; i.replaceWith(s); } }, true);

/* Profile photo fallback */
const img = $('#profileImg'); img.addEventListener('error', () => img.classList.add('missing'));
if (img.complete && !img.naturalWidth) img.classList.add('missing');

/* Mobile menu */
const burger = $('#burger'), menu = $('#menu');
const closeMenu = () => { menu.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); burger.setAttribute('aria-label', 'Open menu'); };
burger.addEventListener('click', () => { const o = menu.classList.toggle('open'); burger.setAttribute('aria-expanded', o); burger.setAttribute('aria-label', o ? 'Close menu' : 'Open menu'); });
$$('#menu a').forEach(a => a.addEventListener('click', closeMenu));
addEventListener('keydown', e => { if (e.key === 'Escape') { closeMenu(); burger.focus(); } });

/* Nav state + active link */
const nav = $('#nav'); addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 30), { passive: true });
const links = $$('#menu a');
const spy = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(l => { const on = l.getAttribute('href') === '#' + e.target.id; l.classList.toggle('active', on); on ? l.setAttribute('aria-current', 'true') : l.removeAttribute('aria-current'); }); }), { rootMargin: '-45% 0px -50% 0px' });
$$('main section[id]').forEach(s => spy.observe(s));

/* Scroll progress bar */
const bar = $('#progress');
const prog = () => { const m = document.documentElement.scrollHeight - innerHeight; bar.style.transform = `scaleX(${m > 0 ? scrollY / m : 0})`; };
addEventListener('scroll', prog, { passive: true }); addEventListener('resize', prog); prog();

/* Typing: the full line is typed letter by letter, once (also with reduced motion) */
const titles = ['BICT Undergraduate', 'Aspiring Cloud & DevOps Engineer', 'Software Development Enthusiast'];
const typed = $('#typed'), line = titles.join(' | ');
$('.role').setAttribute('aria-label', line);
let n = 0;
(function tick() { typed.textContent = line.slice(0, n); if (n++ < line.length) setTimeout(tick, 55); })();

/* Scroll reveal */
const rev = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); rev.unobserve(e.target); } }), { threshold: .12 });
$$('.reveal').forEach(el => REDUCED ? el.classList.add('in') : rev.observe(el));

/* 3D tilt (mouse/pen only) */
if (!REDUCED) $$('[data-tilt]').forEach(el => {
  el.addEventListener('pointermove', e => { if (e.pointerType === 'touch') return; const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; el.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`; });
  el.addEventListener('pointerleave', () => el.style.transform = '');
});


/* DevOps roadmap */
const road = [
  ['Linux', 'Current interest', 'Learning the command line, file system, permissions and shell basics that underpin servers and cloud systems.'],
  ['Git & GitHub', 'Current interest', 'Learning version control, branching and collaboration workflows.'],
  ['Docker', 'Learning goal', 'Goal: package applications into containers for consistent environments.'],
  ['CI/CD Pipelines', 'Learning goal', 'Goal: automate building, testing and deploying code.'],
  ['AWS Cloud Computing', 'Learning goal', 'Goal: understand core cloud services and how to host applications.'],
  ['Kubernetes', 'Learning goal', 'Goal: learn container orchestration for scalable deployments.'],
  ['Automation', 'Learning goal', 'Goal: reduce manual work through scripting and automated workflows.'],
  ['Cloud Infrastructure', 'Learning goal', 'Goal: design reliable, scalable infrastructure for software solutions.']
];
const list = $('#roadmap'), info = $('#roadInfo');
const show = i => { $$('.stop').forEach((b, j) => b.setAttribute('aria-pressed', i === j)); info.innerHTML = `<h3></h3><p></p>`; $('h3', info).textContent = road[i][0]; $('p', info).textContent = road[i][2]; };
road.forEach((r, i) => { const li = document.createElement('li'), b = document.createElement('button'); b.className = 'stop'; b.type = 'button'; b.setAttribute('aria-pressed', 'false');
  b.innerHTML = '<small></small><strong></strong>'; $('small', b).textContent = r[1]; $('strong', b).textContent = r[0]; b.addEventListener('click', () => show(i)); li.append(b); list.append(li); });
show(0);

/* Spotlight glow follows the pointer on cards */
document.addEventListener('pointermove', e => {
  const t = e.target.closest('.card'); if (!t) return;
  const r = t.getBoundingClientRect(); t.style.setProperty('--mx', e.clientX - r.left + 'px'); t.style.setProperty('--my', e.clientY - r.top + 'px');
}, { passive: true });

/* On pointer leave, the element rises a little and settles back */
if (!REDUCED) document.addEventListener('pointerout', e => {
  if (e.pointerType === 'touch') return;
  const t = e.target.closest('.card,.skill-list li,.badges li,.chips li,.feat li,.stop,.photo');
  if (!t || t.contains(e.relatedTarget) || t.matches('[aria-disabled=true]')) return;
  t.classList.remove('rise'); void t.offsetWidth; t.classList.add('rise');
  t.addEventListener('animationend', () => t.classList.remove('rise'), { once: true });
});

/* If a logo fails to load (offline), show the tool's initial instead */
$$('.ico img').forEach(i => i.addEventListener('error', () => { const s = i.parentElement; s.classList.add('txt'); s.textContent = s.nextElementSibling.textContent.trim()[0]; }));

/* Contact form: Formspree if configured, otherwise opens email app */
const form = $('#form'), msg = $('#formMsg');
form.addEventListener('submit', async e => {
  e.preventDefault(); let ok = true;
  $$('input[required],textarea[required]', form).forEach(f => { const bad = !f.value.trim() || (f.type === 'email' && !/^\S+@\S+\.\S+$/.test(f.value)); f.setAttribute('aria-invalid', bad); if (bad) ok = false; });
  if (!ok) { msg.textContent = 'Please fill in your name, a valid email and a message.'; return; }
  const d = new FormData(form);
  if (form.action.includes('YOUR_FORM_ID')) { location.href = `mailto:Akkiyasakkiyas03@gmail.com?subject=${encodeURIComponent('Portfolio message from ' + d.get('name'))}&body=${encodeURIComponent(d.get('message') + '\n\n' + d.get('email'))}`; msg.textContent = 'Opening your email app…'; return; }
  msg.textContent = 'Sending…';
  try { const r = await fetch(form.action, { method: 'POST', body: d, headers: { Accept: 'application/json' } }); if (!r.ok) throw 0; form.reset(); msg.textContent = 'Message sent. Thank you!'; }
  catch { msg.textContent = 'Could not send. Please email Akkiyasakkiyas03@gmail.com directly.'; }
});

$('#year').textContent = new Date().getFullYear();

/* Particles (light, paused when tab hidden) */
if (!REDUCED) { const cv = $('#particles'), cx = cv.getContext('2d'); let W, H, ps = [], raf;
  const size = () => { W = cv.width = innerWidth; H = cv.height = innerHeight; ps = Array.from({ length: Math.min(55, Math.floor(W / 28)) }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .3, vy: (Math.random() - .5) * .3 })); };
  const draw = () => { cx.clearRect(0, 0, W, H); ps.forEach((p, i) => { p.x = (p.x + p.vx + W) % W; p.y = (p.y + p.vy + H) % H; cx.fillStyle = 'rgba(0,191,255,.6)'; cx.fillRect(p.x, p.y, 1.8, 1.8);
    for (let j = i + 1; j < ps.length; j++) { const q = ps[j], d = Math.hypot(p.x - q.x, p.y - q.y); if (d < 120) { cx.strokeStyle = `rgba(0,102,255,${.18 * (1 - d / 120)})`; cx.beginPath(); cx.moveTo(p.x, p.y); cx.lineTo(q.x, q.y); cx.stroke(); } } }); raf = requestAnimationFrame(draw); };
  size(); draw(); addEventListener('resize', size);
  document.addEventListener('visibilitychange', () => { cancelAnimationFrame(raf); if (!document.hidden) draw(); }); }

/* Back to top button */
(() => { const t = document.getElementById('toTop'); if (t) t.addEventListener('click', () => scrollTo({ top: 0, behavior: REDUCED ? 'auto' : 'smooth' })); })();
