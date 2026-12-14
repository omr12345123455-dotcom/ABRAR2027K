const canvas = document.getElementById("celebration-canvas");
const context = canvas.getContext("2d");
const fireworksButton = document.getElementById("fireworks-button");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let particles = [];

function resizeCanvas() {
  const scale = window.devicePixelRatio || 1;
  canvas.width = canvas.clientWidth * scale;
  canvas.height = canvas.clientHeight * scale;
  context.setTransform(scale, 0, 0, scale, 0, 0);
}

function launchFirework() {
  const x = 60 + Math.random() * (canvas.clientWidth - 120);
  const y = 40 + Math.random() * (canvas.clientHeight * 0.55);
  const palette = ["#e7cf9d", "#ffffff", "#c96b7e", "#873648", "#efb87b"];
  const color = palette[Math.floor(Math.random() * palette.length)];
  for (let index = 0; index < 64; index += 1) {
    const angle = (Math.PI * 2 * index) / 64 + Math.random() * 0.08;
    const speed = 1.8 + Math.random() * 4.8;
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 70 + Math.random() * 30,
      size: 1 + Math.random() * 2.2,
      color
    });
  }
}

function animate() {
  context.fillStyle = "rgba(16, 13, 11, 0.16)";
  context.fillRect(0, 0, canvas.clientWidth, canvas.clientHeight);
  particles = particles.filter((particle) => particle.life > 0);
  particles.forEach((particle) => {
    particle.x += particle.vx;
    particle.y += particle.vy;
    particle.vy += 0.018;
    particle.vx *= 0.992;
    particle.life -= 1;
    context.globalAlpha = Math.min(1, particle.life / 35);
    context.fillStyle = particle.color;
    context.beginPath();
    context.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
    context.fill();
  });
  context.globalAlpha = 1;
  requestAnimationFrame(animate);
}

fireworksButton.addEventListener("click", () => {
  for (let index = 0; index < 5; index += 1) {
    window.setTimeout(launchFirework, index * 220);
  }
  fireworksButton.innerHTML = 'كل عام وإنتِ حبيبي <span>🤍</span>';
});

window.addEventListener("resize", resizeCanvas);
resizeCanvas();
animate();
if (!prefersReducedMotion) {
  for (let index = 0; index < 4; index += 1) {
    window.setTimeout(launchFirework, 500 + index * 700);
  }
}
