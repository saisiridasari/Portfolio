// build a small svg flower so we don't ship a dozen image files
function makePetal(cx, cy, r, angle, color) {
  const rad = angle * Math.PI / 180;
  const px = cx + Math.cos(rad) * r * 1.6;
  const py = cy + Math.sin(rad) * r * 1.6;
  return `<ellipse cx="${px}" cy="${py}" rx="${r}" ry="${r * 0.55}" fill="${color}" opacity="0.85" transform="rotate(${angle} ${px} ${py})"/>`;
}

function makeFlower(size, petalColor, centerColor, petalCount) {
  const cx = size / 2, cy = size / 2;
  const r = size * 0.22;

  let petals = '';
  for (let i = 0; i < petalCount; i++) {
    const angle = (i / petalCount) * 360;
    petals += makePetal(cx, cy, r, angle, petalColor);
  }

  const stemH = size * 0.45;
  return `
    <svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size + stemH}" viewBox="0 0 ${size} ${size + stemH}">
      <line x1="${cx}" y1="${cy}" x2="${cx}" y2="${size + stemH}" stroke="#8a9e6a" stroke-width="${Math.max(1.2, size * 0.045)}" stroke-linecap="round"/>
      <ellipse cx="${cx - size * 0.18}" cy="${cy + size * 0.28}" rx="${size * 0.16}" ry="${size * 0.09}" fill="#9aad78" opacity="0.7" transform="rotate(-40 ${cx - size * 0.18} ${cy + size * 0.28})"/>
      ${petals}
      <circle cx="${cx}" cy="${cy}" r="${r * 0.55}" fill="${centerColor}" opacity="0.95"/>
    </svg>`;
}

// a few flower "presets" to mix things up
const flowerConfigs = [
  { size: 44, petal: '#e2c0b0', center: '#c9a96e', count: 5 },
  { size: 36, petal: '#cdd4b8', center: '#a89e7a', count: 6 },
  { size: 50, petal: '#dfc4b8', center: '#b87060', count: 5 },
  { size: 30, petal: '#c8d8b8', center: '#8a9e6a', count: 7 },
  { size: 42, petal: '#e8d8c0', center: '#c09060', count: 6 },
  { size: 38, petal: '#d4c0b0', center: '#a07860', count: 5 },
  { size: 28, petal: '#b8c8a8', center: '#7a8c5e', count: 8 },
  { size: 46, petal: '#e0ccc0', center: '#c0907a', count: 5 },
];

const field = document.getElementById('flowerField');

// roughly hug the left/right edges so the middle stays clear for content
const positions = [
  [2, 85], [5, 70], [8, 90], [12, 75], [88, 80], [92, 88],
  [95, 65], [97, 78], [15, 60], [85, 55], [3, 45], [96, 40],
  [10, 30], [90, 25], [6, 15], [93, 18], [18, 92], [80, 92],
  [25, 88], [75, 85], [1, 55], [99, 50]
];

positions.forEach(([x, y], i) => {
  const cfg = flowerConfigs[i % flowerConfigs.length];
  const div = document.createElement('div');
  div.className = 'bloom';
  div.style.left = x + '%';
  div.style.top = y + '%';
  div.style.animationDelay = (Math.random() * -8) + 's';
  div.innerHTML = makeFlower(cfg.size, cfg.petal, cfg.center, cfg.count);
  field.appendChild(div);
});

// drop a shadow under the nav once you scroll
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

// reveal sections as they come into view
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

// count the hero stats up when they first appear
function animateCounter(el, target, suffix = '') {
  let start = 0;
  const isFloat = String(target).includes('.');
  const step = target / (1600 / 16);
  const t = setInterval(() => {
    start += step;
    if (start >= target) { start = target; clearInterval(t); }
    el.textContent = (isFloat ? start.toFixed(2) : Math.floor(start)) + suffix;
  }, 16);
}

const heroStats = document.querySelectorAll('.stat-num');
const heroObs = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting) {
    animateCounter(heroStats[0], 9.43);
    animateCounter(heroStats[1], 5, '+');
    animateCounter(heroStats[2], 2);
    animateCounter(heroStats[3], 2027);
    heroObs.disconnect();
  }
}, { threshold: 0.5 });
if (heroStats[0]) heroObs.observe(heroStats[0]);

// highlight the nav link for whatever section you're on
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => { if (window.scrollY >= sec.offsetTop - 120) current = sec.id; });
  navLinks.forEach(link => { link.style.color = link.getAttribute('href') === '#' + current ? 'var(--ink)' : ''; });
});