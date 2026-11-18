"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "@/components/Icons";
import { copy } from "@/content/site";

export function BackToTop() {
  const [on, setOn] = useState(false);

  useEffect(() => {
    const onScroll = () => setOn(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a className={on ? "to-top is-on" : "to-top"} href="#top" aria-label={copy.backToTop}>
      <ArrowUp />
    </a>
  );
}
