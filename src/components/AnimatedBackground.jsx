import { useEffect, useRef } from "react";
import "./AnimatedBackground.css";

/**
 * Monochrome signature visual: a sparse, slow-moving constellation of nodes
 * connected by fine white/gray lines, over a faint grid + grain layer.
 * Same engine as before — only the palette and density changed to fit a
 * minimal black-and-white premium aesthetic.
 */
export default function AnimatedBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let nodes = [];
    let stars = [];
    let rafId = null;
    let mouse = { x: -9999, y: -9999, active: false };

    const NODE_DENSITY = 90; // nodes per 1,000,000 px^2 — sparser than before, on purpose
    const STAR_DENSITY = 45; // faint background dots per 1,000,000 px^2
    const LINK_DIST = 155;
    const MOUSE_DIST = 190;

    function resize() {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const area = width * height;

      const nodeCount = Math.max(
        28,
        Math.min(120, Math.round((area / 1000000) * NODE_DENSITY))
      );
      nodes = Array.from({ length: nodeCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.14,
        vy: (Math.random() - 0.5) * 0.14,
        r: Math.random() * 1.4 + 0.7,
      }));

      const starCount = Math.max(
        20,
        Math.min(80, Math.round((area / 1000000) * STAR_DENSITY))
      );
      stars = Array.from({ length: starCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.1 + 0.3,
        baseAlpha: Math.random() * 0.22 + 0.06,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.008 + 0.004,
      }));
    }

    let t = 0;

    function step() {
      t += 1;
      ctx.clearRect(0, 0, width, height);

      // faint static-ish starfield with gentle twinkle — pure white, low alpha
      for (const s of stars) {
        const twinkle = Math.sin(t * s.speed + s.phase) * 0.35 + 0.65;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${s.baseAlpha * twinkle})`;
        ctx.fill();
      }

      // advance nodes
      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;

        if (n.x < -20) n.x = width + 20;
        if (n.x > width + 20) n.x = -20;
        if (n.y < -20) n.y = height + 20;
        if (n.y > height + 20) n.y = -20;
      }

      // fine gray links between nearby nodes
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < LINK_DIST) {
            const alpha = (1 - dist / LINK_DIST) * 0.14;
            ctx.strokeStyle = `rgba(255, 255, 255, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        // link to cursor + gentle pull — brighter white, still restrained
        if (mouse.active) {
          const dx = nodes[i].x - mouse.x;
          const dy = nodes[i].y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < MOUSE_DIST) {
            const alpha = (1 - dist / MOUSE_DIST) * 0.4;
            ctx.strokeStyle = `rgba(255, 255, 255, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();

            nodes[i].x -= dx * 0.0015;
            nodes[i].y -= dy * 0.0015;
          }
        }
      }

      // draw nodes on top of the lines — soft off-white, not pure glow
      for (const n of nodes) {
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(235, 235, 238, 0.55)";
        ctx.fill();
      }

      rafId = requestAnimationFrame(step);
    }

    function handlePointerMove(e) {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    }

    function handlePointerLeave() {
      mouse.active = false;
    }

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", handlePointerMove);
    window.addEventListener("mouseleave", handlePointerLeave);

    if (!prefersReducedMotion) {
      rafId = requestAnimationFrame(step);
    } else {
      step();
      if (rafId) cancelAnimationFrame(rafId);
      rafId = null;
    }

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handlePointerMove);
      window.removeEventListener("mouseleave", handlePointerLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="bg-root" aria-hidden="true">
      <canvas ref={canvasRef} className="bg-canvas" />
      <div className="bg-grid" />
      <div className="bg-noise" />
      <div className="bg-vignette" />
    </div>
  );
}
