// Animated night road / starfield for hero section
const canvas = document.getElementById('road-canvas');
const ctx = canvas.getContext('2d');

let W, H, stars = [], lines = [];

function resize() {
  W = canvas.width = window.innerWidth;
  H = canvas.height = window.innerHeight;
  initStars();
  initLines();
}

function initStars() {
  stars = [];
  const count = Math.floor((W * H) / 6000);
  for (let i = 0; i < count; i++) {
    stars.push({
      x: Math.random() * W,
      y: Math.random() * H * 0.75,
      r: Math.random() * 1.2 + 0.2,
      o: Math.random() * 0.6 + 0.1,
      pulse: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.008 + 0.003
    });
  }
}

function initLines() {
  lines = [];
  // Road perspective lines from center-bottom vanishing point
  const vx = W / 2, vy = H * 0.58;
  const roadHalfBase = W * 0.38;
  for (let i = 0; i < 6; i++) {
    lines.push({
      progress: i / 6,
      speed: 0.0018 + Math.random() * 0.001
    });
  }
}

function drawRoad() {
  const vx = W / 2, vy = H * 0.52;
  const roadHalfBase = W * 0.42;

  // Road surface gradient
  const roadGrad = ctx.createLinearGradient(0, vy, 0, H);
  roadGrad.addColorStop(0, 'rgba(15,10,5,0)');
  roadGrad.addColorStop(0.3, 'rgba(18,12,6,0.6)');
  roadGrad.addColorStop(1, 'rgba(22,14,6,0.95)');

  ctx.beginPath();
  ctx.moveTo(vx, vy);
  ctx.lineTo(vx - roadHalfBase, H);
  ctx.lineTo(vx + roadHalfBase, H);
  ctx.closePath();
  ctx.fillStyle = roadGrad;
  ctx.fill();

  // Road edge glow lines
  const glowL = ctx.createLinearGradient(vx, vy, vx - roadHalfBase, H);
  glowL.addColorStop(0, 'rgba(180,90,30,0)');
  glowL.addColorStop(0.5, 'rgba(180,90,30,0.35)');
  glowL.addColorStop(1, 'rgba(180,90,30,0.08)');

  ctx.beginPath();
  ctx.moveTo(vx - 1, vy);
  ctx.lineTo(vx - roadHalfBase, H);
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = glowL;
  ctx.stroke();

  const glowR = ctx.createLinearGradient(vx, vy, vx + roadHalfBase, H);
  glowR.addColorStop(0, 'rgba(180,90,30,0)');
  glowR.addColorStop(0.5, 'rgba(180,90,30,0.35)');
  glowR.addColorStop(1, 'rgba(180,90,30,0.08)');

  ctx.beginPath();
  ctx.moveTo(vx + 1, vy);
  ctx.lineTo(vx + roadHalfBase, H);
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = glowR;
  ctx.stroke();

  // Centre dashes (animated)
  lines.forEach(line => {
    const t = line.progress;
    if (t < 0.05 || t > 0.95) return;

    const dashH = vy + (H - vy) * t;
    const dashHNext = vy + (H - vy) * Math.min(t + 0.06, 1);
    const xT = vx + (vx - vx) * t; // centre

    const alpha = Math.min(t * 3, 1) * 0.55;
    const width = t * 2.5 + 0.3;

    ctx.beginPath();
    ctx.moveTo(xT, dashH);
    ctx.lineTo(xT, dashHNext);
    ctx.lineWidth = width;
    ctx.strokeStyle = `rgba(210,160,80,${alpha})`;
    ctx.stroke();
  });
}

function drawStars(ts) {
  stars.forEach(s => {
    s.pulse += s.speed;
    const alpha = s.o + Math.sin(s.pulse) * 0.15;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(220,210,195,${Math.max(0, alpha)})`;
    ctx.fill();
  });
}

function drawHorizonGlow() {
  const vy = H * 0.52;
  const glow = ctx.createRadialGradient(W / 2, vy, 0, W / 2, vy, W * 0.5);
  glow.addColorStop(0, 'rgba(160, 70, 20, 0.18)');
  glow.addColorStop(0.4, 'rgba(100, 40, 10, 0.08)');
  glow.addColorStop(1, 'rgba(0,0,0,0)');

  ctx.beginPath();
  ctx.ellipse(W / 2, vy, W * 0.5, H * 0.15, 0, 0, Math.PI * 2);
  ctx.fillStyle = glow;
  ctx.fill();
}

let last = 0;
function animate(ts) {
  ctx.clearRect(0, 0, W, H);

  // Sky gradient
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, '#050305');
  sky.addColorStop(0.45, '#0d0806');
  sky.addColorStop(0.7, '#160e07');
  sky.addColorStop(1, '#1c1008');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  drawStars(ts);
  drawHorizonGlow();
  drawRoad();

  // Animate dashes
  lines.forEach(line => {
    line.progress += line.speed;
    if (line.progress > 1) line.progress = 0;
  });

  requestAnimationFrame(animate);
}

window.addEventListener('resize', resize);
resize();
requestAnimationFrame(animate);
