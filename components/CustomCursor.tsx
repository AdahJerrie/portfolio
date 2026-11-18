"use client";

import { useEffect, useRef } from "react";

export function CustomCursor() {
  const dot = useRef<HTMLDivElement>(null);
  const halo = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)");
    const wide = window.matchMedia("(min-width: 551px)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const enabled = () => fine.matches && wide.matches;

    let x = -100;
    let y = -100;
    let hx = -100;
    let hy = -100;
    let scale = 1;
    let frame = 0;
    let visible = false;

    const paint = () => {
      if (dot.current) {
        dot.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      }
      if (halo.current) {
        halo.current.style.transform = `translate3d(${hx}px, ${hy}px, 0) translate(-50%, -50%) scale(${scale})`;
      }
    };

    const loop = () => {
      const ease = reduce.matches ? 1 : 0.18;
      hx += (x - hx) * ease;
      hy += (y - hy) * ease;
      paint();
      frame = window.requestAnimationFrame(loop);
    };

    const hotTarget = (target: EventTarget | null) =>
      target instanceof Element && Boolean(target.closest("a, button"));

    const onMove = (event: MouseEvent) => {
      if (!enabled()) return;
      x = event.clientX;
      y = event.clientY;
      if (!visible) {
        visible = true;
        hx = x;
        hy = y;
        dot.current?.classList.add("is-on");
        halo.current?.classList.add("is-on");
      }
      scale = hotTarget(event.target) ? 1.8 : 1;
    };

    const onDown = () => {
      scale = 2.2;
    };

    const onUp = (event: MouseEvent) => {
      scale = hotTarget(event.target) ? 1.8 : 1;
    };

    const sync = () => {
      const on = enabled();
      document.documentElement.classList.toggle("has-cursor", on);
      if (!on) {
        visible = false;
        dot.current?.classList.remove("is-on");
        halo.current?.classList.remove("is-on");
      }
    };

    sync();
    frame = window.requestAnimationFrame(loop);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    fine.addEventListener("change", sync);
    wide.addEventListener("change", sync);

    return () => {
      window.cancelAnimationFrame(frame);
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      fine.removeEventListener("change", sync);
      wide.removeEventListener("change", sync);
    };
  }, []);

  return (
    <>
      <div ref={halo} className="cursor-halo" aria-hidden="true" />
      <div ref={dot} className="cursor-dot" aria-hidden="true" />
    </>
  );
}
