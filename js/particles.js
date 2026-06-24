// particles.js - Canvas background with glittering stars and giant ring
const ParticlesBackground = {
  canvas: null,
  ctx: null,
  width: 0,
  height: 0,
  particles: [],
  ringAngle: 0,
  PARTICLE_COUNT: 150,
  animationId: null,

  init(canvasElement) {
    this.canvas = canvasElement;
    if (!this.canvas) return;
    
    this.ctx = this.canvas.getContext('2d');
    this.resize();
    this.createParticles();
    this.animate();
  },

  resize() {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = this.width;
    this.canvas.height = this.height;
    this.createParticles();
  },

  createParticles() {
    this.particles = [];
    for (let i = 0; i < this.PARTICLE_COUNT; i++) {
      this.particles.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        radius: Math.random() * 2.2 + 0.8,
        speedX: (Math.random() - 0.5) * 0.25,
        speedY: (Math.random() - 0.5) * 0.25,
        alpha: Math.random() * 0.7 + 0.3,
        pulse: Math.random() * 0.03 + 0.01
      });
    }
  },

  drawRing() {
    if (!this.ctx) return;
    
    const centerX = this.width * 0.5;
    const centerY = this.height * 0.45;
    const ringRadius = Math.min(this.width, this.height) * 0.38;
    
    this.ctx.save();
    this.ctx.translate(centerX, centerY);
    this.ctx.rotate(this.ringAngle);
    
    // Outer ring
    this.ctx.beginPath();
    this.ctx.ellipse(0, 0, ringRadius, ringRadius * 0.45, 0, 0, Math.PI * 2);
    this.ctx.strokeStyle = 'rgba(255, 123, 92, 0.2)';
    this.ctx.lineWidth = 2.5;
    this.ctx.stroke();
    
    // Inner ring
    this.ctx.beginPath();
    this.ctx.ellipse(0, 0, ringRadius * 0.85, ringRadius * 0.38, 0, 0, Math.PI * 2);
    this.ctx.strokeStyle = 'rgba(91, 141, 239, 0.25)';
    this.ctx.lineWidth = 1.8;
    this.ctx.stroke();
    
    // Glowing dots along ring
    for (let i = 0; i < 16; i++) {
      const angle = (i / 16) * Math.PI * 2;
      const dotX = Math.cos(angle) * ringRadius;
      const dotY = Math.sin(angle) * ringRadius * 0.45;
      
      this.ctx.beginPath();
      this.ctx.arc(dotX, dotY, 2.2, 0, 2 * Math.PI);
      this.ctx.fillStyle = '#ffffff';
      this.ctx.shadowColor = '#ff7b5c';
      this.ctx.shadowBlur = 8;
      this.ctx.fill();
    }
    
    this.ctx.restore();
  },

  drawParticles() {
    if (!this.ctx) return;
    
    this.ctx.clearRect(0, 0, this.width, this.height);
    this.drawRing();
    
    this.particles.forEach(p => {
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      
      const gradient = this.ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 2);
      gradient.addColorStop(0, `rgba(255, 255, 255, ${p.alpha})`);
      gradient.addColorStop(0.8, 'rgba(255, 200, 150, 0)');
      
      this.ctx.fillStyle = gradient;
      this.ctx.shadowColor = '#ffffff';
      this.ctx.shadowBlur = 6;
      this.ctx.fill();
      
      // Update position
      p.x += p.speedX;
      p.y += p.speedY;
      
      // Wrap around edges
      if (p.x < -10) p.x = this.width + 10;
      if (p.x > this.width + 10) p.x = -10;
      if (p.y < -10) p.y = this.height + 10;
      if (p.y > this.height + 10) p.y = -10;
      
      // Twinkling effect
      p.alpha += p.pulse;
      if (p.alpha > 0.9 || p.alpha < 0.25) p.pulse *= -1;
    });
    
    this.ringAngle += 0.002;
  },

  animate() {
    this.drawParticles();
    this.animationId = requestAnimationFrame(() => this.animate());
  },

  destroy() {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
    }
  }
};