import Link from "next/link";
import { person } from "@/content/site";

export function SiteHeader({ home = false }: { home?: boolean }) {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-[#0e1116]/55 backdrop-blur-md">
      <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-4">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <Link href="/" className="font-semibold tracking-tight text-ink">
            {person.name}
          </Link>
          <p className="micro flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-amber">
              <span className="led led-amber" />
              Live
            </span>
            <span className="inline-flex items-center gap-1.5 text-emerald">
              <span className="led led-emerald" />
              Sys ok
            </span>
          </p>
        </div>
        <nav className="flex flex-wrap items-baseline gap-x-4 font-mono text-[12px]">
          {home ? (
            <>
              <a href="#work">Work</a>
              <a href="#experience">Experience</a>
              <a href="#skills">Skills</a>
            </>
          ) : (
            <Link href="/#work">Work</Link>
          )}
          <a href={person.resumeHref}>Resume</a>
          <a href={`mailto:${person.email}`}>Email</a>
        </nav>
      </div>
    </header>
  );
}
