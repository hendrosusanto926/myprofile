"use client";

import { useEffect, useRef } from "react";

export function AuroraBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let time = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const draw = () => {
      time += 0.002;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const gradient = ctx.createRadialGradient(
        canvas.width * (0.5 + 0.3 * Math.sin(time)),
        canvas.height * (0.3 + 0.2 * Math.cos(time * 0.7)),
        0,
        canvas.width * (0.5 + 0.3 * Math.sin(time)),
        canvas.height * (0.3 + 0.2 * Math.cos(time * 0.7)),
        canvas.width * 0.6
      );

      gradient.addColorStop(0, "rgba(6, 182, 212, 0.03)");
      gradient.addColorStop(0.3, "rgba(59, 130, 246, 0.02)");
      gradient.addColorStop(0.6, "rgba(6, 182, 212, 0.01)");
      gradient.addColorStop(1, "rgba(0, 0, 0, 0)");

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const gradient2 = ctx.createRadialGradient(
        canvas.width * (0.3 + 0.2 * Math.sin(time * 0.5 + 2)),
        canvas.height * (0.7 + 0.2 * Math.cos(time * 0.8)),
        0,
        canvas.width * (0.3 + 0.2 * Math.sin(time * 0.5 + 2)),
        canvas.height * (0.7 + 0.2 * Math.cos(time * 0.8)),
        canvas.width * 0.4
      );

      gradient2.addColorStop(0, "rgba(168, 85, 247, 0.02)");
      gradient2.addColorStop(0.5, "rgba(59, 130, 246, 0.01)");
      gradient2.addColorStop(1, "rgba(0, 0, 0, 0)");

      ctx.fillStyle = gradient2;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      animationId = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    draw();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      aria-hidden="true"
    />
  );
}
