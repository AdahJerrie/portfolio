"use client";

import { useEffect, useRef } from "react";

const GLYPHS = ["0", "1", "{", "}", "<", ">", "/", "\\", "$", "#"];
const COLORS = ["#E2A34A", "#3DDC97", "#9AA4F5", "#8E97A3"];
const HEIGHT = 620;

type Drop = {
  x: number;
  y: number;
  speed: number;
  glyph: string;
  color: string;
};

function spawn(width: number, y = -20): Drop {
  return {
    x: Math.random() * width,
    y,
    speed: 0.55 + Math.random() * 1.7,
    glyph: GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
  };
}

export function Atmosphere() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let running = !reduce;
    let frame = 0;
    let drops: Drop[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = window.innerWidth;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(HEIGHT * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${HEIGHT}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.max(16, Math.floor(width / 18));
      drops = Array.from({ length: count }, () => spawn(width, Math.random() * HEIGHT));
    };

    const paint = () => {
      const width = window.innerWidth;
      context.globalCompositeOperation = "destination-out";
      context.fillStyle = "rgba(0, 0, 0, 0.18)";
      context.fillRect(0, 0, width, HEIGHT);
      context.globalCompositeOperation = "source-over";
      context.font = "13px ui-monospace, SFMono-Regular, Menlo, monospace";
      context.textBaseline = "top";

      for (const drop of drops) {
        drop.y += drop.speed;
        if (drop.y > HEIGHT + 18) {
          const next = spawn(width, -18 - Math.random() * 90);
          drop.x = next.x;
          drop.y = next.y;
          drop.speed = next.speed;
          drop.glyph = next.glyph;
          drop.color = next.color;
        }
        const y = Math.max(drop.y, 0);
        context.globalAlpha = Math.max(0, 1 - (y / HEIGHT) ** 1.4);
        context.fillStyle = drop.color;
        context.fillText(drop.glyph, drop.x, drop.y);
      }
      context.globalAlpha = 1;
    };

    const loop = () => {
      paint();
      frame = window.requestAnimationFrame(loop);
    };

    const start = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(loop);
    };

    const stop = () => {
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
      context.clearRect(0, 0, window.innerWidth, HEIGHT);
    };

    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "r" && event.key !== "R") return;
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target;
      if (
        target instanceof HTMLElement &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }
      running = !running;
      if (running) start();
      else stop();
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("keydown", onKey);
    if (running) start();

    return () => {
      stop();
      window.removeEventListener("resize", resize);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <div className="atmosphere" aria-hidden="true">
      <div className="atmosphere-dots" />
      <div className="atmosphere-graph" />
      <div className="atmosphere-vignette" />
      <svg className="atmosphere-grain" xmlns="http://www.w3.org/2000/svg">
        <filter id="atmosphere-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.8"
            numOctaves="2"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#atmosphere-grain)" />
      </svg>
      <canvas ref={canvasRef} className="atmosphere-rain" />
    </div>
  );
}
