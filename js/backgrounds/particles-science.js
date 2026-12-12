/*
  What this controls: the glowing neural-network particle animation behind the Science page.
  Edit this when: you want more/fewer dots, faster movement, or a different link distance.
  It reads colors from the theme (--color-accent, --color-accent-2), so recoloring the theme recolors this.
*/

export function startParticles(canvas) {
    const ctx = canvas.getContext("2d");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const css = getComputedStyle(document.documentElement);
    const colorA = css.getPropertyValue("--color-accent").trim() || "#00d4ff";
    const colorB = css.getPropertyValue("--color-accent-2").trim() || "#7b61ff";
  
    const mouse = { x: -9999, y: -9999 };
    let width = 0;
    let height = 0;
    let linkDistance = 130;
    let particles = [];
    let frameId = null;
    let resizeTimer = null;
  
    function createParticle(_, index) {
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        r: 1 + Math.random() * 1.6,
        color: index % 5 === 0 ? colorB : colorA,
      };
    }
  
    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  
      const small = width < 700;
      linkDistance = small ? 95 : 130;
      const count = Math.min(small ? 45 : 100, Math.floor((width * height) / (small ? 14000 : 17000)));
      particles = Array.from({ length: count }, createParticle);
      if (reduceMotion) draw();
    }
  
    function step() {
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;
  
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 0 && dist < 120) {
          const force = (120 - dist) / 120;
          p.x += (dx / dist) * force * 1.6;
          p.y += (dy / dist) * force * 1.6;
        }
      }
    }
  
    function draw() {
      ctx.clearRect(0, 0, width, height);
      ctx.lineWidth = 1;
  
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < linkDistance) {
            ctx.globalAlpha = (1 - dist / linkDistance) * 0.35;
            ctx.strokeStyle = colorA;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
  
        const mouseDist = Math.hypot(a.x - mouse.x, a.y - mouse.y);
        if (mouseDist < 160) {
          ctx.globalAlpha = (1 - mouseDist / 160) * 0.6;
          ctx.strokeStyle = colorB;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }
  
      ctx.globalAlpha = 0.9;
      for (const p of particles) {
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
  
    function tick() {
      step();
      draw();
      frameId = requestAnimationFrame(tick);
    }
  
    function start() {
      if (reduceMotion || frameId) return;
      frameId = requestAnimationFrame(tick);
    }
  
    function stop() {
      if (frameId) cancelAnimationFrame(frameId);
      frameId = null;
    }
  
    function onPointerMove(event) {
      mouse.x = event.clientX;
      mouse.y = event.clientY;
    }
  
    function onPointerLeave() {
      mouse.x = -9999;
      mouse.y = -9999;
    }
  
    function onResize() {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 150);
    }
  
    function onVisibility() {
      if (document.hidden) stop();
      else start();
    }
  
    resize();
    start();
    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave);
    document.addEventListener("visibilitychange", onVisibility);
  
    return function destroy() {
      stop();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }