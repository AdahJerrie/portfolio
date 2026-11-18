"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { copy, navLinks, person } from "@/content/site";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 900) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const hrefFor = (hash: string) => (pathname === "/" ? hash : `/${hash}`);

  return (
    <header className="nav">
      <a className="skip" href={hrefFor("#top")}>
        {copy.skip}
      </a>
      <a className="logo" href={hrefFor("#top")} onClick={() => setOpen(false)}>
        {person.name}
      </a>
      <nav aria-label="Primary">
        <div className="nav-links">
          {navLinks.map((link) => (
            <a key={link.href} href={hrefFor(link.href)}>
              {link.label}
            </a>
          ))}
        </div>
        <button
          type="button"
          className={open ? "nav-toggle is-open" : "nav-toggle"}
          aria-expanded={open}
          aria-controls="site-menu"
          aria-label={open ? copy.menuClose : copy.menuOpen}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
          <span />
        </button>
        <div
          id="site-menu"
          className={open ? "nav-panel is-open" : "nav-panel"}
          inert={!open}
          aria-hidden={!open}
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={hrefFor(link.href)}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
