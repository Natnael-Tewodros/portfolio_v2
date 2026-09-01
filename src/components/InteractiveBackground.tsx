import React, { useEffect, useRef } from "react";

interface Neuron {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseRadius: number;
  radius: number;
  activation: number; // 0 to 1
  bias: boolean;
  pulsePhase: number;
  pulseSpeed: number;
  z: number;
}

interface SynapseSignal {
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  progress: number;
  speed: number;
  color: string;
  size: number;
}

interface AmbientParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  color: string;
  twinklePhase: number;
  twinkleSpeed: number;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  decay: number;
}

interface NeuralWave {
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
    isHovering: false,
    hoverOpacity: 0,
    lastMoveTime: 0,
    radius: 200,
  });

  const neuronsRef = useRef<Neuron[]>([]);
  const signalsRef = useRef<SynapseSignal[]>([]);
  const ambientParticlesRef = useRef<AmbientParticle[]>([]);
  const sparksRef = useRef<Spark[]>([]);
  const wavesRef = useRef<NeuralWave[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const SIGNAL_COLORS = ["#38bdf8", "#818cf8", "#c084fc", "#34d399", "#67e8f9"];
    const PARTICLE_COLORS = ["#38bdf8", "#818cf8", "#c084fc", "#34d399", "#ffffff"];

    const initNetwork = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;

      // 1. Initialize Neural Network Nodes (1 neuron per ~16,000 sq px)
      const NODE_COUNT = Math.min(Math.floor((width * height) / 16000), 65);
      neuronsRef.current = [];

      for (let i = 0; i < NODE_COUNT; i++) {
        const isBias = Math.random() > 0.85;
        const z = Math.random() * 1.5 + 0.6;
        const baseRadius = (isBias ? Math.random() * 2 + 3 : Math.random() * 1.8 + 1.8) * z;

        neuronsRef.current.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.4 * (1 / z),
          vy: (Math.random() - 0.5) * 0.4 * (1 / z),
          baseRadius,
          radius: baseRadius,
          activation: Math.random() * 0.35,
          bias: isBias,
          pulsePhase: Math.random() * Math.PI * 2,
          pulseSpeed: Math.random() * 0.03 + 0.01,
          z,
        });
      }

      // 2. Initialize Subtle Ambient Floating Stardust Particles
      const AMBIENT_COUNT = 40;
      ambientParticlesRef.current = [];

      for (let i = 0; i < AMBIENT_COUNT; i++) {
        ambientParticlesRef.current.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.25,
          vy: (Math.random() - 0.5) * 0.25 - 0.05,
          size: Math.random() * 2 + 0.8,
          alpha: Math.random() * 0.4 + 0.15,
          color: PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)],
          twinklePhase: Math.random() * Math.PI * 2,
          twinkleSpeed: Math.random() * 0.03 + 0.01,
        });
      }

      signalsRef.current = [];
    };

    initNetwork();

    const handleResize = () => {
      initNetwork();
    };

    const handleMouseMove = (e: MouseEvent) => {
      const mouse = mouseRef.current;
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
      mouse.isHovering = true;
      mouse.lastMoveTime = Date.now();

      // Spawn subtle sparkles & synaptic signal on mouse movement
      const dist = Math.hypot(e.clientX - mouse.prevX, e.clientY - mouse.prevY);
      if (dist > 12) {
        mouse.prevX = e.clientX;
        mouse.prevY = e.clientY;

        // Micro sparkle trail
        for (let i = 0; i < 2; i++) {
          const color = SIGNAL_COLORS[Math.floor(Math.random() * SIGNAL_COLORS.length)];
          sparksRef.current.push({
            x: e.clientX + (Math.random() - 0.5) * 16,
            y: e.clientY + (Math.random() - 0.5) * 16,
            vx: (Math.random() - 0.5) * 1.0,
            vy: (Math.random() - 0.5) * 1.0 - 0.2,
            size: Math.random() * 2.2 + 1,
            color,
            alpha: 0.85,
            decay: Math.random() * 0.03 + 0.02,
          });
        }

        // Fire signal to nearest neuron
        if (dist > 25 && neuronsRef.current.length > 0 && signalsRef.current.length < 28) {
          let nearest: Neuron | null = null;
          let minDist = 220;

          for (const n of neuronsRef.current) {
            const d = Math.hypot(n.x - e.clientX, n.y - e.clientY);
            if (d < minDist) {
              minDist = d;
              nearest = n;
            }
          }

          if (nearest) {
            signalsRef.current.push({
              fromX: e.clientX,
              fromY: e.clientY,
              toX: nearest.x,
              toY: nearest.y,
              progress: 0,
              speed: Math.random() * 0.04 + 0.03,
              color: SIGNAL_COLORS[Math.floor(Math.random() * SIGNAL_COLORS.length)],
              size: Math.random() * 2 + 1.8,
            });
          }
        }
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const mouse = mouseRef.current;
        mouse.targetX = e.touches[0].clientX;
        mouse.targetY = e.touches[0].clientY;
        mouse.isHovering = true;
        mouse.lastMoveTime = Date.now();
      }
    };

    const handleMouseLeave = () => {
      const mouse = mouseRef.current;
      mouse.isHovering = false;
      mouse.targetX = -1000;
      mouse.targetY = -1000;
    };

    const handleClick = (e: MouseEvent) => {
      mouseRef.current.isHovering = true;
      mouseRef.current.lastMoveTime = Date.now();

      // Neural Backpropagation Shockwave
      wavesRef.current.push({
        x: e.clientX,
        y: e.clientY,
        radius: 10,
        maxRadius: 360,
        alpha: 0.9,
      });

      // Scatter subtle particles
      for (let i = 0; i < 14; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 3.5 + 1.2;
        const color = SIGNAL_COLORS[Math.floor(Math.random() * SIGNAL_COLORS.length)];

        sparksRef.current.push({
          x: e.clientX,
          y: e.clientY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: Math.random() * 2.8 + 1.2,
          color,
          alpha: 1,
          decay: Math.random() * 0.03 + 0.015,
        });
      }

      // Spike neurons touched by click
      for (const n of neuronsRef.current) {
        const d = Math.hypot(n.x - e.clientX, n.y - e.clientY);
        if (d < 260) {
          n.activation = 1.0;
          signalsRef.current.push({
            fromX: e.clientX,
            fromY: e.clientY,
            toX: n.x,
            toY: n.y,
            progress: 0,
            speed: Math.random() * 0.05 + 0.03,
            color: SIGNAL_COLORS[Math.floor(Math.random() * SIGNAL_COLORS.length)],
            size: Math.random() * 2.5 + 2,
          });
        }
      }
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("click", handleClick, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    let lastAutoSignal = Date.now();

    // Main 60fps Futuristic Neural Render Loop
    const render = () => {
      const mouse = mouseRef.current;
      mouse.x += (mouse.targetX - mouse.x) * 0.1;
      mouse.y += (mouse.targetY - mouse.y) * 0.1;

      // Smooth fade-in on hover, resting at subtle ambient level
      const isRecentlyActive = mouse.isHovering && Date.now() - mouse.lastMoveTime < 2500;
      const targetOpacity = isRecentlyActive && mouse.x > -200 ? 1 : 0.4;
      mouse.hoverOpacity += (targetOpacity - mouse.hoverOpacity) * 0.08;

      ctx.clearRect(0, 0, width, height);

      const isDark = document.documentElement.classList.contains("dark");
      const hoverOpacity = mouse.hoverOpacity;
      const mouseActive = mouse.x > -200 && mouse.y > -200;
      const neurons = neuronsRef.current;
      const MAX_SYNAPSE_DIST = 130;

      // 1. Futuristic Cyber Ambient Glow around cursor
      if (mouseActive && hoverOpacity > 0.01) {
        const spot = ctx.createRadialGradient(
          mouse.x,
          mouse.y,
          0,
          mouse.x,
          mouse.y,
          mouse.radius * 1.5
        );
        if (isDark) {
          spot.addColorStop(0, `rgba(56, 189, 248, ${0.12 * hoverOpacity})`);
          spot.addColorStop(0.45, `rgba(168, 85, 247, ${0.05 * hoverOpacity})`);
          spot.addColorStop(1, "rgba(0, 0, 0, 0)");
        } else {
          spot.addColorStop(0, `rgba(14, 165, 233, ${0.14 * hoverOpacity})`);
          spot.addColorStop(0.45, `rgba(129, 140, 248, ${0.05 * hoverOpacity})`);
          spot.addColorStop(1, "rgba(255, 255, 255, 0)");
        }
        ctx.fillStyle = spot;
        ctx.fillRect(0, 0, width, height);
      }

      // 2. Render & Update Neural Backpropagation Waves
      for (let w = wavesRef.current.length - 1; w >= 0; w--) {
        const wave = wavesRef.current[w];
        wave.radius += 7;
        wave.alpha *= 0.95;

        ctx.beginPath();
        ctx.arc(wave.x, wave.y, wave.radius, 0, Math.PI * 2);
        ctx.strokeStyle = isDark
          ? `rgba(56, 189, 248, ${wave.alpha * 0.5 * hoverOpacity})`
          : `rgba(2, 132, 199, ${wave.alpha * 0.45 * hoverOpacity})`;
        ctx.lineWidth = 1.8;
        ctx.stroke();

        // Stimulate intersected neurons
        for (const n of neurons) {
          const distToWave = Math.hypot(n.x - wave.x, n.y - wave.y);
          if (Math.abs(distToWave - wave.radius) < 25) {
            n.activation = Math.min(1, n.activation + 0.3 * wave.alpha);
          }
        }

        if (wave.alpha < 0.02 || wave.radius > wave.maxRadius) {
          wavesRef.current.splice(w, 1);
        }
      }

      // 3. Spontaneous Autonomic Synaptic Signals (Continuous AI Inference)
      const now = Date.now();
      if (now - lastAutoSignal > 200 && neurons.length > 2) {
        lastAutoSignal = now;
        const i = Math.floor(Math.random() * neurons.length);
        const source = neurons[i];

        for (let j = 0; j < neurons.length; j++) {
          if (i === j) continue;
          const target = neurons[j];
          const dist = Math.hypot(source.x - target.x, source.y - target.y);

          if (dist < MAX_SYNAPSE_DIST && signalsRef.current.length < 24) {
            signalsRef.current.push({
              fromX: source.x,
              fromY: source.y,
              toX: target.x,
              toY: target.y,
              progress: 0,
              speed: Math.random() * 0.025 + 0.015,
              color: SIGNAL_COLORS[Math.floor(Math.random() * SIGNAL_COLORS.length)],
              size: Math.random() * 2 + 1.4,
            });
            break;
          }
        }
      }

      // 4. Update Subtle Ambient Stardust Particles
      const ambient = ambientParticlesRef.current;
      for (let i = 0; i < ambient.length; i++) {
        const pt = ambient[i];
        pt.x += pt.vx;
        pt.y += pt.vy;
        pt.twinklePhase += pt.twinkleSpeed;

        if (pt.x < 0) pt.x = width;
        if (pt.x > width) pt.x = 0;
        if (pt.y < 0) pt.y = height;
        if (pt.y > height) pt.y = 0;

        const twinkle = Math.max(0.1, pt.alpha * (0.7 + Math.sin(pt.twinklePhase) * 0.3));

        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
        ctx.fillStyle = pt.color;
        ctx.globalAlpha = isDark ? twinkle : twinkle * 0.8;
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      // 5. Update Neurons Physics
      for (let i = 0; i < neurons.length; i++) {
        const n = neurons[i];
        n.x += n.vx;
        n.y += n.vy;
        n.pulsePhase += n.pulseSpeed;
        n.activation = Math.max(0.1, n.activation * 0.985);

        // Wrap boundaries
        if (n.x < 0) n.x = width;
        if (n.x > width) n.x = 0;
        if (n.y < 0) n.y = height;
        if (n.y > height) n.y = 0;

        // Proximity to mouse increases neural activation & magnetic pull
        if (mouseActive) {
          const dx = mouse.x - n.x;
          const dy = mouse.y - n.y;
          const dist = Math.hypot(dx, dy);

          if (dist < mouse.radius && dist > 0) {
            const factor = Math.pow(1 - dist / mouse.radius, 1.8);
            n.activation = Math.min(1, n.activation + factor * 0.65);

            // Subtle magnetic pull toward cursor
            n.x += (dx / dist) * factor * 0.7;
            n.y += (dy / dist) * factor * 0.7;
          }
        }
      }

      // 6. Draw Synaptic Connections (Axons / Weights)
      for (let i = 0; i < neurons.length; i++) {
        const n1 = neurons[i];

        for (let j = i + 1; j < neurons.length; j++) {
          const n2 = neurons[j];
          const dist = Math.hypot(n1.x - n2.x, n1.y - n2.y);

          if (dist < MAX_SYNAPSE_DIST) {
            const proximityFactor = 1 - dist / MAX_SYNAPSE_DIST;
            const jointActivation = (n1.activation + n2.activation) / 2;
            const lineAlpha = (proximityFactor * 0.15 + jointActivation * 0.35) * hoverOpacity;

            ctx.beginPath();
            ctx.moveTo(n1.x, n1.y);
            ctx.lineTo(n2.x, n2.y);

            if (jointActivation > 0.45) {
              ctx.strokeStyle = isDark
                ? `rgba(56, 189, 248, ${lineAlpha})`
                : `rgba(2, 132, 199, ${lineAlpha * 0.9})`;
              ctx.lineWidth = 1.1;
            } else {
              ctx.strokeStyle = isDark
                ? `rgba(148, 163, 184, ${lineAlpha * 0.8})`
                : `rgba(71, 85, 105, ${lineAlpha * 0.7})`;
              ctx.lineWidth = 0.75;
            }

            ctx.stroke();
          }
        }

        // Direct synaptic link to Cursor when hovering near
        if (mouseActive) {
          const distToMouse = Math.hypot(n1.x - mouse.x, n1.y - mouse.y);
          if (distToMouse < mouse.radius) {
            const cursorFactor = (1 - distToMouse / mouse.radius) * hoverOpacity;
            ctx.beginPath();
            ctx.moveTo(n1.x, n1.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = isDark
              ? `rgba(168, 85, 247, ${cursorFactor * 0.38})`
              : `rgba(129, 140, 248, ${cursorFactor * 0.35})`;
            ctx.lineWidth = 1.0;
            ctx.stroke();
          }
        }
      }

      // 7. Draw Traveling Synaptic Signal Pulses (Action Potentials)
      for (let p = signalsRef.current.length - 1; p >= 0; p--) {
        const sig = signalsRef.current[p];
        sig.progress += sig.speed;

        const curX = sig.fromX + (sig.toX - sig.fromX) * sig.progress;
        const curY = sig.fromY + (sig.toY - sig.fromY) * sig.progress;

        ctx.beginPath();
        ctx.arc(curX, curY, sig.size, 0, Math.PI * 2);
        ctx.fillStyle = sig.color;
        ctx.shadowColor = sig.color;
        ctx.shadowBlur = 8;
        ctx.globalAlpha = hoverOpacity;
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.globalAlpha = 1;

        if (sig.progress >= 1) {
          signalsRef.current.splice(p, 1);
        }
      }

      // 8. Render Neurons (Soma & Nucleus)
      for (let i = 0; i < neurons.length; i++) {
        const n = neurons[i];
        const pulseScale = 1 + Math.sin(n.pulsePhase) * 0.15;
        const activeRadius = n.baseRadius * pulseScale * (1 + n.activation * 0.6);
        const nodeAlpha = (0.45 + n.activation * 0.55) * hoverOpacity;

        // Outer Activation Halo Ring on high energy
        if (n.activation > 0.35) {
          ctx.beginPath();
          ctx.arc(n.x, n.y, activeRadius * 2.2, 0, Math.PI * 2);
          ctx.strokeStyle = isDark
            ? `rgba(56, 189, 248, ${n.activation * 0.35 * hoverOpacity})`
            : `rgba(2, 132, 199, ${n.activation * 0.35 * hoverOpacity})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        // Bias Neuron concentric ring
        if (n.bias) {
          ctx.beginPath();
          ctx.arc(n.x, n.y, activeRadius * 1.5, 0, Math.PI * 2);
          ctx.strokeStyle = isDark
            ? `rgba(168, 85, 247, ${0.4 * hoverOpacity})`
            : `rgba(129, 140, 248, ${0.4 * hoverOpacity})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }

        // Neuron Core Body
        ctx.beginPath();
        ctx.arc(n.x, n.y, activeRadius, 0, Math.PI * 2);

        if (n.activation > 0.4) {
          ctx.fillStyle = isDark ? "#38bdf8" : "#0284c7";
          ctx.shadowColor = isDark ? "#38bdf8" : "#0284c7";
          ctx.shadowBlur = 9;
          ctx.globalAlpha = hoverOpacity;
          ctx.fill();
          ctx.shadowBlur = 0;
          ctx.globalAlpha = 1;
        } else {
          ctx.fillStyle = isDark
            ? `rgba(148, 163, 184, ${nodeAlpha})`
            : `rgba(71, 85, 105, ${nodeAlpha})`;
          ctx.fill();
        }

        // Nucleus light center
        ctx.beginPath();
        ctx.arc(n.x, n.y, Math.max(0.6, activeRadius * 0.4), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${nodeAlpha * 0.9})`;
        ctx.fill();
      }

      // 9. Update & Render Cursor Stardust Sparkles ✨
      for (let s = sparksRef.current.length - 1; s >= 0; s--) {
        const spark = sparksRef.current[s];
        spark.x += spark.vx;
        spark.y += spark.vy;
        spark.alpha -= spark.decay;
        spark.size *= 0.97;

        ctx.beginPath();
        ctx.arc(spark.x, spark.y, Math.max(0.5, spark.size), 0, Math.PI * 2);
        ctx.fillStyle = spark.color;
        ctx.globalAlpha = Math.max(0, spark.alpha * hoverOpacity);
        ctx.shadowColor = spark.color;
        ctx.shadowBlur = 7;
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.globalAlpha = 1;

        if (spark.alpha <= 0 || spark.size < 0.3) {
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
