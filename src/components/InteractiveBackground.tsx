import React, { useEffect, useRef } from "react";

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  color: string;
}

interface Wave {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

export const InteractiveBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({
    x: -1000,
    y: -1000,
    targetX: -1000,
    targetY: -1000,
    prevX: -1000,
    prevY: -1000,
    speed: 0,
    radius: 200,
  });
  const sparksRef = useRef<Spark[]>([]);
  const wavesRef = useRef<Wave[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const SPACING = 42; // Grid spacing in px
    const sparkColors = ["#38bdf8", "#818cf8", "#c084fc", "#34d399", "#38bdf8"];

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      const mouse = mouseRef.current;
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;

      // Spawn glowing cursor dust trail on mouse move
      const dist = Math.hypot(e.clientX - mouse.prevX, e.clientY - mouse.prevY);
      if (dist > 6) {
        mouse.prevX = e.clientX;
        mouse.prevY = e.clientY;

        for (let i = 0; i < 2; i++) {
          sparksRef.current.push({
            x: e.clientX + (Math.random() - 0.5) * 16,
            y: e.clientY + (Math.random() - 0.5) * 16,
            vx: (Math.random() - 0.5) * 1.2,
            vy: (Math.random() - 0.5) * 1.2 - 0.4,
            size: Math.random() * 2.2 + 1,
            alpha: 0.85,
            color: sparkColors[Math.floor(Math.random() * sparkColors.length)],
          });
        }
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        mouseRef.current.targetX = e.touches[0].clientX;
        mouseRef.current.targetY = e.touches[0].clientY;
      }
    };

    const handleMouseLeave = () => {
      mouseRef.current.targetX = -1000;
      mouseRef.current.targetY = -1000;
    };

    const handleClick = (e: MouseEvent) => {
      wavesRef.current.push({
        x: e.clientX,
        y: e.clientY,
        radius: 10,
        maxRadius: 360,
        alpha: 0.8,
      });

      // Burst of sparks on click
      for (let i = 0; i < 14; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 3 + 1;
        sparksRef.current.push({
          x: e.clientX,
          y: e.clientY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: Math.random() * 2.5 + 1.2,
          alpha: 1,
          color: sparkColors[Math.floor(Math.random() * sparkColors.length)],
        });
      }
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("click", handleClick, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    let time = 0;

    // Main 60fps render loop
    const render = () => {
      time += 0.02;

      // Smooth lerp mouse coordinates
      const mouse = mouseRef.current;
      mouse.x += (mouse.targetX - mouse.x) * 0.12;
      mouse.y += (mouse.targetY - mouse.y) * 0.12;

      ctx.clearRect(0, 0, width, height);

      const isDark = document.documentElement.classList.contains("dark");
      const mouseActive = mouse.x > -400 && mouse.y > -400;

      // 1. Dual Glowing Aurora Nebula around cursor
      if (mouseActive) {
        const mainGlow = ctx.createRadialGradient(
          mouse.x,
          mouse.y,
          0,
          mouse.x,
          mouse.y,
          mouse.radius * 1.6
        );

        if (isDark) {
          mainGlow.addColorStop(0, "rgba(56, 189, 248, 0.14)");
          mainGlow.addColorStop(0.4, "rgba(139, 92, 246, 0.08)");
          mainGlow.addColorStop(0.7, "rgba(99, 102, 241, 0.03)");
          mainGlow.addColorStop(1, "rgba(0, 0, 0, 0)");
        } else {
          mainGlow.addColorStop(0, "rgba(14, 165, 233, 0.15)");
          mainGlow.addColorStop(0.45, "rgba(99, 102, 241, 0.06)");
          mainGlow.addColorStop(1, "rgba(255, 255, 255, 0)");
        }

        ctx.fillStyle = mainGlow;
        ctx.fillRect(0, 0, width, height);
      }

      // 2. Render & Propagate Shockwaves
      for (let w = wavesRef.current.length - 1; w >= 0; w--) {
        const wave = wavesRef.current[w];
        wave.radius += 7;
        wave.alpha *= 0.95;

        ctx.beginPath();
        ctx.arc(wave.x, wave.y, wave.radius, 0, Math.PI * 2);
        ctx.strokeStyle = isDark
          ? `rgba(56, 189, 248, ${wave.alpha * 0.5})`
          : `rgba(2, 132, 199, ${wave.alpha * 0.45})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        if (wave.alpha < 0.02 || wave.radius > wave.maxRadius) {
          wavesRef.current.splice(w, 1);
        }
      }

      // 3. Render Technical Crosshair & Dot Matrix with Gravitational Warp
      const cols = Math.ceil(width / SPACING) + 1;
      const rows = Math.ceil(height / SPACING) + 1;

      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const originX = i * SPACING;
          const originY = j * SPACING;

          let drawX = originX;
          let drawY = originY;
          let isCrosshair = (i + j) % 4 === 0; // Alternating crosshair marks
          let alpha = isDark ? 0.09 : 0.12;
          let scale = 1;
          let isLit = false;

          // Mouse Proximity Gravitational Distortion
          if (mouseActive) {
            const dx = originX - mouse.x;
            const dy = originY - mouse.y;
            const dist = Math.hypot(dx, dy);

            if (dist < mouse.radius) {
              const factor = Math.pow(1 - dist / mouse.radius, 2);
              isLit = true;

              // Magnetic push outward
              const angle = Math.atan2(dy, dx);
              const push = factor * 11;
              drawX += Math.cos(angle) * push;
              drawY += Math.sin(angle) * push;

              // Illumination and size boost
              alpha = isDark ? 0.09 + factor * 0.75 : 0.12 + factor * 0.65;
              scale = 1 + factor * 1.8;
            }
          }

          // Shockwave ripple influence
          for (let w = 0; w < wavesRef.current.length; w++) {
            const wave = wavesRef.current[w];
            const distToWave = Math.hypot(originX - wave.x, originY - wave.y);
            const diff = Math.abs(distToWave - wave.radius);

            if (diff < 35) {
              const waveFactor = (1 - diff / 35) * wave.alpha;
              alpha = Math.min(1, alpha + waveFactor * 0.7);
              scale = Math.max(scale, 1 + waveFactor * 2.2);
              isLit = true;
            }
          }

          // Render Mark (Precision Crosshair `+` or High-tech Dot `•`)
          if (isCrosshair) {
            const crossSize = 3.5 * scale;
            ctx.beginPath();
            ctx.moveTo(drawX - crossSize, drawY);
            ctx.lineTo(drawX + crossSize, drawY);
            ctx.moveTo(drawX, drawY - crossSize);
            ctx.lineTo(drawX, drawY + crossSize);

            ctx.strokeStyle = isLit
              ? (isDark ? `rgba(56, 189, 248, ${alpha})` : `rgba(2, 132, 199, ${alpha})`)
              : (isDark ? `rgba(255, 255, 255, ${alpha})` : `rgba(15, 23, 42, ${alpha})`);
            ctx.lineWidth = isLit ? 1.4 : 0.8;
            ctx.stroke();
          } else {
            const dotSize = (1.1 * scale);
            ctx.beginPath();
            ctx.arc(drawX, drawY, dotSize, 0, Math.PI * 2);

            ctx.fillStyle = isLit
              ? (isDark ? `rgba(129, 140, 248, ${alpha})` : `rgba(79, 70, 229, ${alpha})`)
              : (isDark ? `rgba(255, 255, 255, ${alpha})` : `rgba(15, 23, 42, ${alpha})`);
            ctx.fill();
          }
        }
      }

      // 4. Render & Update Cursor Stardust Trail Sparks
      for (let s = sparksRef.current.length - 1; s >= 0; s--) {
        const spark = sparksRef.current[s];
        spark.x += spark.vx;
        spark.y += spark.vy;
        spark.alpha *= 0.94;
        spark.size *= 0.97;

        ctx.beginPath();
        ctx.arc(spark.x, spark.y, spark.size, 0, Math.PI * 2);
        ctx.fillStyle = spark.color;
        ctx.globalAlpha = Math.max(0, spark.alpha);
        ctx.fill();
        ctx.globalAlpha = 1;

        if (spark.alpha < 0.02 || spark.size < 0.3) {
          sparksRef.current.splice(s, 1);
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("click", handleClick);
      document.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden w-full h-full"
      style={{ opacity: 1 }}
      aria-hidden="true"
    />
  );
};

export default InteractiveBackground;
