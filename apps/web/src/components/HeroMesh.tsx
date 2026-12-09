"use client";

import { useEffect, useRef } from "react";

export default function HeroMesh() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let animation = 0;
    let width = 0;
    let height = 0;
    let points: { x: number; z: number }[] = [];
    const spacing = window.innerWidth < 700 ? 25 : 19;
    const rows = window.innerWidth < 700 ? 26 : 34;
    const cols = window.innerWidth < 700 ? 34 : 66;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      points = [];
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          points.push({ x: (col - (cols - 1) / 2) * spacing, z: row * spacing });
        }
      }
    };

    const draw = () => {
      context.clearRect(0, 0, width, height);
      const horizon = height * 0.43;
      const perspective = width < 700 ? 440 : 560;
      const time = frame * 0.012;
      const project = (x: number, z: number) => {
        const wave = Math.sin(x * 0.012 + time) * 24 + Math.cos(z * 0.018 - time * 0.7) * 16;
        const depth = z + 190;
        const scale = perspective / (perspective + depth);
        return {
          x: width / 2 + x * scale,
          y: horizon + (z * 0.62 + wave + 115) * scale,
          scale,
        };
      };

      for (let row = 0; row < rows; row++) {
        context.beginPath();
        for (let col = 0; col < cols; col++) {
          const point = points[row * cols + col];
          const p = project(point.x, point.z);
          if (col === 0) context.moveTo(p.x, p.y);
          else context.lineTo(p.x, p.y);
        }
        context.strokeStyle = "rgba(192,199,209,0.12)";
        context.lineWidth = 0.65;
        context.stroke();
      }

      for (let col = 0; col < cols; col += 1) {
        context.beginPath();
        for (let row = 0; row < rows; row++) {
          const point = points[row * cols + col];
          const p = project(point.x, point.z);
          if (row === 0) context.moveTo(p.x, p.y);
          else context.lineTo(p.x, p.y);
        }
        context.strokeStyle = "rgba(192,199,209,0.075)";
        context.lineWidth = 0.55;
        context.stroke();
      }

      for (const point of points) {
        const p = project(point.x, point.z);
        const alpha = Math.max(0.08, Math.min(0.62, 0.5 - point.z / (rows * spacing * 1.8)));
        context.beginPath();
        context.arc(p.x, p.y, Math.max(0.55, 1.15 * p.scale), 0, Math.PI * 2);
        context.fillStyle = `rgba(220,226,235,${alpha})`;
        context.fill();
      }

      const glow = context.createRadialGradient(width * 0.5, height * 0.28, 0, width * 0.5, height * 0.28, width * 0.20);
      glow.addColorStop(0, "rgba(220,228,240,0.07)");
      glow.addColorStop(1, "rgba(220,228,240,0)");
      context.fillStyle = glow;
      context.fillRect(0, 0, width, height * 0.65);
      if (!reducedMotion) frame += 1;
      if (!reducedMotion) animation = window.requestAnimationFrame(draw);
    };

    resize();
    draw();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    if (reducedMotion) return () => observer.disconnect();
    return () => {
      window.cancelAnimationFrame(animation);
      observer.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className="hero-mesh" aria-hidden="true" />;
}
