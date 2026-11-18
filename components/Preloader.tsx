"use client";

import { useEffect, useState } from "react";
import { copy } from "@/content/site";

export function Preloader() {
  const [phase, setPhase] = useState<"show" | "out" | "gone">("show");

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fadeAt = reduce ? 0 : 1100;
    const hideAt = reduce ? 0 : 1900;
    const fade = window.setTimeout(() => setPhase("out"), fadeAt);
    const hide = window.setTimeout(() => setPhase("gone"), hideAt);
    return () => {
      window.clearTimeout(fade);
      window.clearTimeout(hide);
    };
  }, []);

  if (phase === "gone") return null;

  return (
    <div
      className={phase === "out" ? "preloader is-out" : "preloader"}
      role="status"
      aria-live="polite"
    >
      <p>{copy.preloader}</p>
    </div>
  );
}
