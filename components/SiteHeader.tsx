import Link from "next/link";
import { person } from "@/content/site";

export function SiteHeader({ home = false }: { home?: boolean }) {
  return (
    <header className="border-b border-neutral-200">
      <div className="mx-auto flex max-w-3xl flex-wrap items-baseline justify-between gap-x-6 gap-y-2 px-5 py-4">
        <Link href="/" className="font-semibold tracking-tight">
          {person.name}
        </Link>
        <nav className="flex flex-wrap items-baseline gap-x-4 text-sm">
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
