"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type Props = {
  as?: "div" | "li";
  className?: string;
  variant?: "up" | "right";
  slow?: boolean;
  children: ReactNode;
};

export function Reveal({
  as = "div",
  className,
  variant = "up",
  slow = false,
  children,
}: Props) {
  const ref = useRef<HTMLElement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.18, rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const classNames = [
    "reveal",
    shown ? "is-in" : "",
    slow ? "reveal-slow" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  if (as === "li") {
    return (
      <li
        ref={(node) => {
          ref.current = node;
        }}
        className={classNames}
        data-reveal={variant}
      >
        {children}
      </li>
    );
  }

  return (
    <div
      ref={(node) => {
        ref.current = node;
      }}
      className={classNames}
      data-reveal={variant}
    >
      {children}
    </div>
  );
}
