// Cenário animado: paralaxe, escurecimento ao rolar, cinzas, morcegos e gota nos botões.
import { state } from './estado.js';
import { prefersReducedMotion } from './util.js';

let ashWind = 0;

// Rajada que empurra as cinzas no sentido da navegação
export function pulseAsh(isForward) {
  ashWind = isForward ? -14 : 14;
}

// Pequena revoada que cruza a tela no sentido da navegação
export function releaseBats(isForward) {
  const flock = document.getElementById('bat-flock');
  if (!flock) return;
  const count = window.innerWidth < 700 ? 4 : 6;
  const rand = (min, max) => min + Math.random() * (max - min);
  for (let i = 0; i < count; i++) {
    const bat = document.createElement('span');
    bat.className = `flock-bat${isForward ? '' : ' to-right'}`;
    bat.style.setProperty('--y', `${14 + ((i + Math.random()) / count) * 58}vh`);
    bat.style.setProperty('--size', `${rand(20, 46)}px`);
    bat.style.setProperty('--time', `${rand(0.9, 1.35)}s`);
    bat.style.setProperty('--wait', `${rand(0, 0.22)}s`);
    bat.style.setProperty('--drift', `${rand(-9, 9)}vh`);
    bat.innerHTML = '<svg viewBox="0 0 64 30"><use href="#bat-shape" /></svg>';
    bat.addEventListener('animationend', () => bat.remove());
    flock.appendChild(bat);
  }
}

export function updateSceneDim() {
  const scene = document.querySelector('.world-backdrop');
  if (!scene) return;
  const progress = Math.min(1, window.scrollY / (window.innerHeight * 0.7));
  scene.style.setProperty('--scene-dim', state.activeTab === 'guide' ? (progress * 0.72).toFixed(2) : '0.72');
}

export function initScene() {
  updateSceneDim();
  window.addEventListener('scroll', updateSceneDim, { passive: true });

  if (prefersReducedMotion()) return;

  const scene = document.querySelector('.world-backdrop');
  window.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    scene.style.setProperty('--px', (e.clientX / window.innerWidth - 0.5).toFixed(3));
    scene.style.setProperty('--py', ((e.clientY / window.innerHeight - 0.5) * 0.4).toFixed(3));
  }, { passive: true });

  document.addEventListener('pointerdown', (e) => {
    const btn = e.target.closest('.btn');
    if (!btn) return;
    const box = btn.getBoundingClientRect();
    const drop = document.createElement('span');
    drop.className = 'click-ripple';
    drop.style.left = `${e.clientX - box.left}px`;
    drop.style.top = `${e.clientY - box.top}px`;
    drop.addEventListener('animationend', () => drop.remove());
    btn.appendChild(drop);
  });
}

export function initAshParticles() {
  const canvas = document.getElementById('ash-canvas');
  if (!canvas || prefersReducedMotion()) return;
  const ctx = canvas.getContext('2d');
  let width = 0;
  let height = 0;
  const particles = [];

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  resize();
  window.addEventListener('resize', resize);

  const count = Math.min(42, Math.floor(window.innerWidth / 34));
  for (let i = 0; i < count; i++) {
    const isEmber = Math.random() < 0.25;
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.5 + 0.6,
      vx: (Math.random() - 0.5) * 0.35,
      vy: -(Math.random() * 0.4 + 0.12),
      alpha: Math.random() * 0.45 + 0.18,
      isEmber,
    });
  }

  function step() {
    ctx.clearRect(0, 0, width, height);
    ashWind *= 0.92;

    for (const p of particles) {
      p.x += p.vx + ashWind * (0.45 + p.r * 0.28);
      p.y += p.vy;

      if (p.y < -12) { p.y = height + 12; p.x = Math.random() * width; }
      if (p.x < -12) p.x = width + 12;
      if (p.x > width + 12) p.x = -12;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.isEmber
        ? `rgba(214, 152, 85, ${p.alpha})`
        : `rgba(220, 210, 196, ${p.alpha * 0.7})`;
      ctx.fill();
    }
    requestAnimationFrame(step);
  }

  step();
}
