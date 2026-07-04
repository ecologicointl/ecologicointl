/* Ecologico International — shared interaction layer
   All page content is static HTML (good for SEO/crawlers).
   This file only adds progressive-enhancement interactivity. */

/* ---------- scroll progress bar ---------- */
const spbar = document.getElementById('spbar');
if (spbar) {
  window.addEventListener('scroll', () => {
    const sc = document.documentElement.scrollTop;
    const sh = document.documentElement.scrollHeight - window.innerHeight;
    spbar.style.transform = `scaleX(${sh > 0 ? sc / sh : 0})`;
  }, { passive: true });
}

/* ---------- reveal on scroll ---------- */
const revealEls = document.querySelectorAll('.reveal, .reveal-stag');
if (revealEls.length) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    });
  }, { threshold: 0.12 });
  revealEls.forEach((el) => io.observe(el));
}

/* ---------- count-up stats ---------- */
function animateCount(el) {
  const target = parseInt(el.getAttribute('data-target'), 10);
  const dur = 1400;
  const start = performance.now();
  function step(now) {
    const p = Math.min(1, (now - start) / dur);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(eased * target);
    if (p < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}
const counters = document.querySelectorAll('.count');
if (counters.length) {
  const cio = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { animateCount(en.target); cio.unobserve(en.target); } });
  }, { threshold: 0.4 });
  counters.forEach((c) => cio.observe(c));
}

/* ---------- process timeline fill ---------- */
const procWrap = document.getElementById('procGrid');
const procFill = document.getElementById('procFill');
function updateProcFill() {
  if (!procWrap || !procFill) return;
  const rect = procWrap.getBoundingClientRect();
  const vh = window.innerHeight;
  const total = rect.height + vh * 0.5;
  const seen = Math.min(Math.max(vh * 0.85 - rect.top, 0), total);
  const pct = Math.min(100, (seen / total) * 100);
  procFill.style.width = pct + '%';
}
if (procWrap && procFill) {
  window.addEventListener('scroll', updateProcFill, { passive: true });
  window.addEventListener('resize', updateProcFill);
  updateProcFill();
}

/* ---------- decomposition bars ---------- */
const decompSec = document.getElementById('decompSec');
if (decompSec) {
  const dio = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        const eco = document.getElementById('fillEco');
        const plastic = document.getElementById('fillPlastic');
        if (eco) eco.style.width = '7%';
        if (plastic) plastic.style.width = '100%';
        dio.unobserve(en.target);
      }
    });
  }, { threshold: 0.4 });
  dio.observe(decompSec);
}

/* ---------- custom cursor ---------- */
const dot = document.getElementById('cursor-dot');
const cring = document.getElementById('cursor-ring');
if (dot && cring) {
  let mx = window.innerWidth / 2, my = window.innerHeight / 2, rx2 = mx, ry2 = my;
  document.addEventListener('mousemove', (e) => {
    mx = e.clientX; my = e.clientY;
    dot.style.left = mx + 'px'; dot.style.top = my + 'px';
    const sp = document.getElementById('spotlight');
    if (sp) { sp.style.left = mx + 'px'; sp.style.top = my + 'px'; }
  });
  function ringLoop() {
    rx2 += (mx - rx2) * 0.18; ry2 += (my - ry2) * 0.18;
    cring.style.left = rx2 + 'px'; cring.style.top = ry2 + 'px';
    requestAnimationFrame(ringLoop);
  }
  ringLoop();

  document.querySelectorAll('.dark-sec, .advantage, .hero, .marquee-strip, .final-cta-inner').forEach((sec) => {
    sec.addEventListener('mouseenter', () => { const s = document.getElementById('spotlight'); if (s) s.classList.add('show'); });
    sec.addEventListener('mouseleave', () => { const s = document.getElementById('spotlight'); if (s) s.classList.remove('show'); });
  });

  document.querySelectorAll('[data-cursor="grow"]').forEach((el) => {
    el.addEventListener('mouseenter', () => cring.classList.add('grow'));
    el.addEventListener('mouseleave', () => cring.classList.remove('grow'));
  });
}

/* ---------- magnetic buttons ---------- */
document.querySelectorAll('.magnetic').forEach((btn) => {
  btn.addEventListener('mousemove', (e) => {
    const r = btn.getBoundingClientRect();
    const ox = (e.clientX - r.left - r.width / 2) * 0.28;
    const oy = (e.clientY - r.top - r.height / 2) * 0.32;
    btn.style.transform = `translate(${ox}px, ${oy}px)`;
  });
  btn.addEventListener('mouseleave', () => { btn.style.transform = 'translate(0,0)'; });
});

/* ---------- tilt cards ---------- */
document.querySelectorAll('.tilt').forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    const r = card.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform = `perspective(900px) rotateX(${py * -9}deg) rotateY(${px * 11}deg) translateY(-4px)`;
  });
  card.addEventListener('mouseleave', () => { card.style.transform = ''; });
});

/* ---------- hero stage parallax tilt ---------- */
const heroStage = document.getElementById('heroStage');
if (heroStage) {
  document.addEventListener('mousemove', (e) => {
    const w = window.innerWidth, h = window.innerHeight;
    const rx = ((e.clientY / h) - 0.5) * -10;
    const ry = ((e.clientX / w) - 0.5) * 14;
    heroStage.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
  }, { passive: true });
}

/* ---------- contact + product enquiry forms ---------- */
function goTo(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}
function openWA(productName) {
  const msg = productName
    ? `Hi, I'd like pricing and MOQ details for ${productName}.`
    : `Hi, I'd like to know more about your compostable tableware range.`;
  window.open(`https://wa.me/919316882399?text=${encodeURIComponent(msg)}`, '_blank');
}
function submitForm(e) {
  e.preventDefault();
  showToast("Thanks — your enquiry has been received. We'll respond within 24 hours.");
  e.target.reset();
}
function showToast(msg) {
  let t = document.getElementById('toast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'toast';
    document.body.appendChild(t);
  }
  t.innerHTML = `<span class="tseal">✓</span><span>${msg}</span>`;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3800);
}
