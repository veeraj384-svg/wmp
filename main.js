/* NEXUS GAMES — Hub JS */

// ── Particle background ────────────────────────────────────────────────────
const canvas = document.getElementById('bgCanvas');
const ctx    = canvas.getContext('2d');
let W, H, particles;

function resize() {
  W = canvas.width  = window.innerWidth;
  H = canvas.height = window.innerHeight;
}

const COLORS = [
  'rgba(139,92,246,',   // purple
  'rgba(6,182,212,',    // cyan
  'rgba(236,72,153,',   // pink
  'rgba(255,255,255,',  // white
];

class Particle {
  constructor() { this.reset(true); }
  reset(initial) {
    this.x  = Math.random() * W;
    this.y  = initial ? Math.random() * H : (Math.random() < 0.5 ? -5 : H + 5);
    this.r  = Math.random() * 1.4 + 0.2;
    this.vx = (Math.random() - 0.5) * 0.35;
    this.vy = (Math.random() - 0.5) * 0.35;
    this.o  = Math.random() * 0.55 + 0.08;
    this.c  = COLORS[Math.floor(Math.random() * COLORS.length)];
  }
  tick() {
    this.x += this.vx;
    this.y += this.vy;
    if (this.x < -10 || this.x > W + 10 || this.y < -10 || this.y > H + 10) this.reset(false);
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fillStyle = this.c + this.o + ')';
    ctx.fill();
  }
}

function initParticles() {
  particles = Array.from({ length: 160 }, () => new Particle());
}

function drawLines() {
  const MAX_DIST = 110;
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const d  = Math.hypot(dx, dy);
      if (d < MAX_DIST) {
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = `rgba(139,92,246,${0.06 * (1 - d / MAX_DIST)})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
    }
  }
}

function loop() {
  ctx.clearRect(0, 0, W, H);
  drawLines();
  particles.forEach(p => { p.tick(); p.draw(); });
  requestAnimationFrame(loop);
}

window.addEventListener('resize', () => { resize(); initParticles(); });
resize();
initParticles();
loop();

// ── Scroll-reveal for game cards ──────────────────────────────────────────
const cards = document.querySelectorAll('.game-card');

const io = new IntersectionObserver(entries => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => {
        e.target.style.opacity = '1';
        e.target.style.transform = 'translateY(0)';
      }, i * 80);
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });

cards.forEach(c => {
  c.style.cssText += 'opacity:0;transform:translateY(32px);transition:opacity .55s ease,transform .55s ease,box-shadow .35s,border-color .35s';
  io.observe(c);
});
