import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import {
  experience,
  filled,
  person,
  projects,
  skills,
} from "@/content/site";

const heroLinks = [
  { label: "Email", href: `mailto:${person.email}` },
  { label: "GitHub", href: person.github },
  { label: "LinkedIn", href: person.linkedin },
  { label: "WhatsApp", href: person.whatsappHref },
  { label: "Resume", href: person.resumeHref },
];

export default function HomePage() {
  return (
    <>
      <SiteHeader home />
      <main className="mx-auto max-w-3xl px-5">
        <section className="flex flex-col gap-5 py-8 sm:flex-row sm:items-start sm:gap-6 sm:py-10">
          {filled(person.headshot) ? (
            <img
              src={person.headshot}
              alt={person.name}
              width={96}
              height={96}
              className="h-[72px] w-[72px] shrink-0 object-cover sm:h-24 sm:w-24"
            />
          ) : null}
          <div>
            <h1 className="text-4xl font-semibold tracking-tight">
              {person.name}
            </h1>
            <p className="mt-1 text-lg">{person.role}</p>
            <p className="mt-4 max-w-xl">{person.seeking}</p>
            <p className="mt-3 max-w-xl text-neutral-800">{person.proof}</p>
            <p className="mt-4 text-sm text-neutral-600">{person.location}</p>
            <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm">
              {heroLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  {...(link.href.startsWith("http")
                    ? { target: "_blank", rel: "noreferrer" }
                    : {})}
                >
                  {link.label}
                </a>
              ))}
            </p>
          </div>
        </section>

        <section id="work" className="scroll-mt-6 border-t border-neutral-200 py-8">
          <h2 className="text-sm font-medium tracking-wide text-neutral-600">
            Selected work
          </h2>
          <ol className="mt-4 divide-y divide-neutral-200 border-y border-neutral-200">
            {projects.map((project) => {
              const stack =
                project.cardStack.length > 0 ? project.cardStack : project.stack;
              return (
                <li key={project.slug}>
                  <Link
                    href={`/work/${project.slug}`}
                    className="block py-4 hover:bg-neutral-50"
                  >
                    <span className="font-semibold">{project.name}</span>
                    <span className="mt-1 block text-neutral-800">
                      {project.outcome}
                    </span>
                    <span className="mt-2 block text-sm text-neutral-600">
                      {stack.join(" · ")}
                    </span>
                    {filled(project.ownership) ? (
                      <span className="mt-1 block text-sm text-neutral-600">
                        {project.ownership}
                      </span>
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ol>
        </section>

        <section
          id="experience"
          className="scroll-mt-6 border-t border-neutral-200 py-8"
        >
          <h2 className="text-sm font-medium tracking-wide text-neutral-600">
            Experience
          </h2>
          <ol className="mt-5 border-l border-neutral-300">
            {experience.map((job) => (
              <li key={`${job.org}-${job.dates}`} className="relative pb-8 pl-5">
                <span
                  aria-hidden
                  className="absolute -left-[5px] top-1.5 h-2 w-2 bg-neutral-900"
                />
                <p className="text-sm text-neutral-600">{job.dates}</p>
                <h3 className="font-semibold">{job.role}</h3>
                <p className="text-neutral-800">
                  {filled(job.companyUrl) ? (
                    <a href={job.companyUrl} target="_blank" rel="noreferrer">
                      {job.org}
                    </a>
                  ) : (
                    job.org
                  )}
                  {filled(job.place) ? ` · ${job.place}` : ""}
                </p>
                {job.logo && filled(job.logo) ? (
                  <img
                    src={job.logo}
                    alt=""
                    className="mt-2 h-6 w-6 object-contain"
                  />
                ) : null}
                {job.bullets.length > 0 ? (
                  <ul className="mt-2 list-disc pl-4 text-neutral-800">
                    {job.bullets.filter(filled).map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                ) : null}
                {job.tech.length > 0 ? (
                  <p className="mt-2 text-sm text-neutral-600">
                    {job.tech.filter(filled).join(" · ")}
                  </p>
                ) : null}
              </li>
            ))}
          </ol>
        </section>

        <section id="skills" className="scroll-mt-6 border-t border-neutral-200 py-8">
          <h2 className="text-sm font-medium tracking-wide text-neutral-600">
            Skills
          </h2>
          <dl className="mt-4">
            {skills.map((row) => (
              <div
                key={row.label}
                className="grid grid-cols-1 gap-1 border-b border-neutral-200 py-2 sm:grid-cols-[8rem_1fr] sm:gap-4"
              >
                <dt className="text-sm text-neutral-600">{row.label}</dt>
                <dd>{row.items}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="border-t border-neutral-200 py-8">
          <h2 className="text-sm font-medium tracking-wide text-neutral-600">
            Education
          </h2>
          <p className="mt-3">{person.education}</p>
        </section>

        <section className="border-t border-neutral-200 py-8">
          <h2 className="text-sm font-medium tracking-wide text-neutral-600">
            Contact
          </h2>
          <ul className="mt-3 space-y-1">
            <li>
              <a href={`mailto:${person.email}`}>{person.email}</a>
            </li>
            <li>
              <a href={person.whatsappHref} target="_blank" rel="noreferrer">
                WhatsApp {person.whatsappDisplay}
              </a>
            </li>
            <li>
              <a href={person.github} target="_blank" rel="noreferrer">
                github.com/AdahJerrie
              </a>
            </li>
            <li>
              <a href={person.linkedin} target="_blank" rel="noreferrer">
                linkedin.com/in/jeremiah-adah-74a03a24a
              </a>
            </li>
            <li>
              <a href={person.resumeHref}>Resume</a>
            </li>
          </ul>
        </section>
      </main>
    </>
  );
}
