"use client";

import { useEffect, useRef } from "react";

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  pulsePhase: number;
}

interface Edge {
  from: number;
  to: number;
}

export default function MolecularBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let nodes: Node[] = [];
    let edges: Edge[] = [];

    const isDark = () =>
      document.documentElement.classList.contains("dark");

    const colors = {
      dark: {
        nodes: ["rgba(34,211,238,0.7)", "rgba(129,140,248,0.6)", "rgba(167,139,250,0.5)"],
        edge: "rgba(34,211,238,0.08)",
        glow: "rgba(34,211,238,0.15)",
      },
      light: {
        nodes: ["rgba(8,145,178,0.4)", "rgba(99,102,241,0.3)", "rgba(139,92,246,0.3)"],
        edge: "rgba(8,145,178,0.06)",
        glow: "rgba(8,145,178,0.08)",
      },
    };

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const init = () => {
      resize();
      nodes = [];
      edges = [];

      const nodeCount = Math.min(22, Math.floor((canvas.width * canvas.height) / 45000));
      const palette = isDark() ? colors.dark.nodes : colors.light.nodes;

      for (let i = 0; i < nodeCount; i++) {
        nodes.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.4,
          vy: (Math.random() - 0.5) * 0.4,
          radius: Math.random() * 3 + 2,
          color: palette[Math.floor(Math.random() * palette.length)],
          pulsePhase: Math.random() * Math.PI * 2,
        });
      }

      // Create edges for nearby nodes
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 200) {
            edges.push({ from: i, to: j });
          }
        }
      }
    };

    let t = 0;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      t += 0.005;

      const dark = isDark();
      const edgeColor = dark ? colors.dark.edge : colors.light.edge;
      const glowColor = dark ? colors.dark.glow : colors.light.glow;
      const palette = dark ? colors.dark.nodes : colors.light.nodes;

      // Update positions
      nodes.forEach((node) => {
        node.x += node.vx;
        node.y += node.vy;
        if (node.x < 0 || node.x > canvas.width) node.vx *= -1;
        if (node.y < 0 || node.y > canvas.height) node.vy *= -1;
      });

      // Recompute edges dynamically
      edges = [];
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 200) {
            edges.push({ from: i, to: j });
          }
        }
      }

      // Draw edges
      edges.forEach((edge) => {
        const a = nodes[edge.from];
        const b = nodes[edge.to];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const alpha = 1 - dist / 200;

        ctx.save();
        ctx.globalAlpha = alpha * 0.6;
        ctx.strokeStyle = edgeColor;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
        ctx.restore();
      });

      // Draw nodes
      nodes.forEach((node, i) => {
        const pulse = Math.sin(t * 2 + node.pulsePhase) * 0.4 + 1;
        const r = node.radius * pulse;

        // Glow
        const gradient = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, r * 4);
        gradient.addColorStop(0, glowColor);
        gradient.addColorStop(1, "transparent");
        ctx.beginPath();
        ctx.arc(node.x, node.y, r * 4, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();

        // Core
        ctx.beginPath();
        ctx.arc(node.x, node.y, r, 0, Math.PI * 2);
        ctx.fillStyle = palette[i % palette.length];
        ctx.fill();
      });

      animationId = requestAnimationFrame(draw);
    };

    init();
    draw();

    window.addEventListener("resize", init);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", init);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: 0.6 }}
    />
  );
}
