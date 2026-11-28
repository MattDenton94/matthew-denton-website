'use strict';

const hero = document.querySelector('.hero');
const canvas = document.querySelector('.hero-art');
const context = canvas.getContext('2d');
const motionControl = document.querySelector('.motion-control');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let width = 0;
let height = 0;
let frame;
let visible = true;
let paused = false;
let lastFrame = 0;
let shift = 0;
let target = 0;

function draw(time) {
  if (!context || !width || !height) return;
  const phase = reducedMotion.matches ? 0 : time / 2200;
  const centerX = width * 0.8;
  const centerY = height * 0.51;
  const scale = Math.min(width * 0.49, height * 0.85);
  shift += (target - shift) * 0.06;
  context.clearRect(0, 0, width, height);

  for (let band = 0; band < 43; band++) {
    const offset = (band - 21) / 24;
    context.beginPath();
    for (let step = 0; step <= 160; step++) {
      const angle = (step / 160) * Math.PI * 2;
      const ripple = Math.sin(angle * 3 + phase + offset * 2) * 0.13;
      const radius = 0.72 + offset * 0.2 + ripple;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * (radius * 0.58) + offset * 0.28;
      const tilt = -0.56 + shift * 0.12;
      const px = centerX + scale * (x * Math.cos(tilt) - y * Math.sin(tilt));
      const py = centerY + scale * (x * Math.sin(tilt) + y * Math.cos(tilt));
      if (step === 0) context.moveTo(px, py);
      else context.lineTo(px, py);
    }
    const opacity = 0.14 + 0.24 * Math.sin((band / 43) * Math.PI);
    context.strokeStyle = 'rgba(79,209,184,' + opacity + ')';
    context.lineWidth = band % 7 === 0 ? 1.35 : 0.65;
    context.stroke();
  }
}

function animate(time) {
  lastFrame = time;
  draw(time);
  frame = requestAnimationFrame(animate);
}

function updateAnimation() {
  cancelAnimationFrame(frame);
  motionControl.hidden = reducedMotion.matches;
  if (visible && !paused && !reducedMotion.matches && !document.hidden) {
    frame = requestAnimationFrame(animate);
  } else {
    draw(reducedMotion.matches ? 0 : lastFrame);
  }
}

function resize() {
  if (!context) return;
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  width = canvas.clientWidth;
  height = canvas.clientHeight;
  canvas.width = width * ratio;
  canvas.height = height * ratio;
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  draw(reducedMotion.matches ? 0 : lastFrame);
}

if (context) {
  new ResizeObserver(resize).observe(hero);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    updateAnimation();
  }).observe(hero);
  hero.addEventListener('pointermove', event => {
    if (!reducedMotion.matches) target = (event.clientX / width - 0.5) * 2;
  });
  hero.addEventListener('pointerleave', () => { target = 0; });
  motionControl.addEventListener('click', () => {
    paused = !paused;
    motionControl.textContent = paused ? 'Resume motion' : 'Pause motion';
    updateAnimation();
  });
  reducedMotion.addEventListener('change', updateAnimation);
  document.addEventListener('visibilitychange', updateAnimation);
  resize();
  updateAnimation();
}
