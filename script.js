/* ============================================================
   Ashish Ranjan Portfolio – script.js  (Enhanced)
   Features: particles, typed roles, scroll progress, back-to-top,
             cursor glow, about stat counters, active nav, reveal
============================================================ */

/* ---- 1. Hero Particle Canvas ---- */
const canvas = document.getElementById('hero-canvas');
const ctx    = canvas.getContext('2d');
let particles = [];

function setCanvasSize() {
  canvas.width  = canvas.offsetWidth;
  canvas.height = canvas.offsetHeight;
  particles = initParticles(canvas.width, canvas.height);
}

function initParticles(w, h) {
  return Array.from({ length: 80 }, () => ({
    x:  Math.random() * w,
    y:  Math.random() * h,
    vx: (Math.random() - 0.5) * 0.4,
    vy: (Math.random() - 0.5) * 0.4,
    r:  Math.random() * 2 + 1,
  }));
}

function drawParticles() {
  const w = canvas.width, h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  for (const p of particles) {
    p.x += p.vx; p.y += p.vy;
    if (p.x < 0 || p.x > w) p.vx *= -1;
    if (p.y < 0 || p.y > h) p.vy *= -1;
  }

  // Cyan connections
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const d  = Math.sqrt(dx * dx + dy * dy);
      if (d < 120) {
        ctx.strokeStyle = `rgba(53,209,255,${(1 - d / 120) * 0.3})`;
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.stroke();
      }
    }
  }

  // Purple dots
  for (const p of particles) {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(139,92,246,0.6)';
    ctx.fill();
  }

  requestAnimationFrame(drawParticles);
}

const ro = new ResizeObserver(setCanvasSize);
ro.observe(canvas);
setCanvasSize();
drawParticles();


/* ---- 2. Hero Entry Animation ---- */
setTimeout(() => {
  document.getElementById('hero-content')?.classList.add('visible');
  document.getElementById('hero-badge')?.classList.add('visible');
  document.getElementById('scroll-indicator')?.classList.add('visible');
}, 80);


/* ---- 3. Typed Role Rotator ---- */
const roles = [
  'Data Science & ML Enthusiast',
  'Python Developer',
  'Machine Learning Engineer',
  'Data Analyst',
  'Building Intelligent Solutions',
];
let roleIdx = 0, charIdx = 0, deleting = false;
const typedEl = document.getElementById('typed-role');

function typeRole() {
  if (!typedEl) return;
  const current = roles[roleIdx];
  if (!deleting) {
    typedEl.textContent = current.slice(0, ++charIdx);
    if (charIdx === current.length) {
      deleting = true;
      setTimeout(typeRole, 2200);
      return;
    }
    setTimeout(typeRole, 55);
  } else {
    typedEl.textContent = current.slice(0, --charIdx);
    if (charIdx === 0) {
      deleting = false;
      roleIdx  = (roleIdx + 1) % roles.length;
      setTimeout(typeRole, 350);
      return;
    }
    setTimeout(typeRole, 28);
  }
}

setTimeout(typeRole, 1400);


/* ---- 4. Navbar: scroll glass + mobile ---- */
const navbar    = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('nav-links');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

hamburger?.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks?.classList.toggle('open');
});

document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger?.classList.remove('open');
    navLinks?.classList.remove('open');
  });
});


/* ---- 5. Smooth Scroll ---- */
function scrollToSection(selector) {
  const el = document.querySelector(selector);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - 64;
  window.scrollTo({ top, behavior: 'smooth' });
}

document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    scrollToSection(a.getAttribute('href'));
  });
});

document.querySelectorAll('.footer-link').forEach(link => {
  link.addEventListener('click', e => {
    const href   = link.getAttribute('href');
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    scrollToSection(href);
  });
});

window.scrollTo_section = scrollToSection;


/* ---- 6. Scroll Progress Bar ---- */
const progressBar = document.getElementById('scroll-progress');

function updateProgress() {
  const scrolled = window.scrollY;
  const total    = document.documentElement.scrollHeight - window.innerHeight;
  const pct      = total > 0 ? (scrolled / total) * 100 : 0;
  if (progressBar) progressBar.style.width = pct + '%';
}

window.addEventListener('scroll', updateProgress, { passive: true });
updateProgress();


/* ---- 7. Back to Top Button ---- */
const bttBtn = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
  bttBtn?.classList.toggle('visible', window.scrollY > 400);
}, { passive: true });


/* ---- 8. Cursor Glow ---- */
const glow = document.getElementById('cursor-glow');

window.addEventListener('mousemove', e => {
  if (!glow) return;
  glow.style.left = e.clientX + 'px';
  glow.style.top  = e.clientY + 'px';
}, { passive: true });


/* ---- 9. Scroll Reveal ---- */
const revealEls = document.querySelectorAll('.reveal');

const revealObs = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObs.unobserve(entry.target);
    }
  }
}, { threshold: 0.08 });

revealEls.forEach(el => revealObs.observe(el));


/* ---- 10. About Stat Counters ---- */
const statEls = document.querySelectorAll('.about-stat-num');

function animateCounter(el) {
  const target  = parseInt(el.dataset.target);
  const isCgpa  = el.dataset.cgpa === 'true';
  const duration = 1400;
  const start    = Date.now();

  function tick() {
    const elapsed = Date.now() - start;
    const progress = Math.min(elapsed / duration, 1);
    const ease     = 1 - Math.pow(1 - progress, 3); // ease-out cubic
    const val      = Math.round(ease * target);
    el.textContent = isCgpa ? (val / 100).toFixed(2) : val + '+';
    if (progress < 1) requestAnimationFrame(tick);
    else el.textContent = isCgpa ? '7.42' : target + '+';
  }

  tick();
}

const statObs = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      statObs.unobserve(entry.target);
    }
  }
}, { threshold: 0.3 });

statEls.forEach(el => statObs.observe(el));


/* ---- 11. Active Nav Highlight ---- */
const sections    = document.querySelectorAll('section[id]');
const allNavLinks = document.querySelectorAll('.nav-link');

function updateActiveLink() {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 90) current = sec.id;
  });
  allNavLinks.forEach(link => {
    const isActive = link.getAttribute('href') === `#${current}`;
    link.style.color      = isActive ? 'oklch(0.82 0.14 210)' : '';
    link.style.background = isActive ? 'oklch(0.82 0.14 210 / 0.1)' : '';
  });
}

window.addEventListener('scroll', updateActiveLink, { passive: true });
updateActiveLink();


/* ---- 12. Collapsible Project Bullets ---- */
const projectExpanded = [false, false];

function toggleProject(idx) {
  projectExpanded[idx] = !projectExpanded[idx];
  const btn     = document.getElementById(`rm-${idx}`);
  const bullets = document.getElementById(`bullets-${idx}`);
  if (!btn || !bullets) return;

  if (projectExpanded[idx]) {
    bullets.classList.add('open');
    btn.classList.add('open');
    btn.innerHTML = `
      <svg class="chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
      Show Less`;
  } else {
    bullets.classList.remove('open');
    btn.classList.remove('open');
    btn.innerHTML = `
      <svg class="chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
      Read More`;
  }
}

window.toggleProject = toggleProject;


/* ---- 13. CV Download Toast ---- */
document.getElementById('download-cv-btn')?.addEventListener('click', e => {
  e.preventDefault();
  showToast('📄 Place Ashish_Ranjan_CV.pdf in the portfolio folder to enable download!');
});

function showToast(msg) {
  const t = document.createElement('div');
  t.textContent = msg;
  Object.assign(t.style, {
    position: 'fixed', bottom: '5rem', left: '50%',
    transform: 'translateX(-50%)',
    background:  'oklch(0.12 0.045 264 / 0.95)',
    border:      '1px solid oklch(0.82 0.14 210 / 0.4)',
    color:       'oklch(0.94 0.02 264)',
    padding:     '0.75rem 1.5rem',
    borderRadius:'0.75rem',
    fontSize:    '0.85rem',
    fontFamily:  'Inter, sans-serif',
    backdropFilter: 'blur(12px)',
    zIndex:      '9999',
    maxWidth:    '90vw',
    textAlign:   'center',
    boxShadow:   '0 8px 32px rgba(0,0,0,0.4)',
    animation:   'fadeInUp 0.3s ease',
  });
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 3800);
}
