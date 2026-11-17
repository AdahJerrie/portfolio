import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/SiteHeader";
import { filled, projectBySlug, projects, type Project } from "@/content/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projectBySlug(slug);
  if (!project) return {};
  return { title: project.name, description: project.outcome };
}

function Figure({
  image,
}: {
  image: Project["images"][number];
}) {
  return (
    <figure className="mt-6">
      <img
        src={image.src}
        alt={image.alt}
        className="w-full border border-neutral-200"
      />
      {filled(image.caption) ? (
        <figcaption className="mt-2 text-sm text-neutral-600">
          {image.caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projectBySlug(slug);
  if (!project) notFound();

  const heroImages = project.images.filter((image) => image.placement === "hero");
  const bodyImages = project.images.filter((image) => image.placement === "body");
  const links = [
    filled(project.repo) ? { label: "Repository", href: project.repo } : null,
    filled(project.demo) ? { label: "Live demo", href: project.demo } : null,
  ].filter((link): link is { label: string; href: string } => link !== null);

  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-5 py-8 sm:py-10">
        <h1 className="text-3xl font-semibold tracking-tight">{project.name}</h1>
        <p className="mt-3 max-w-xl">{project.outcome}</p>
        {project.stack.length > 0 ? (
          <p className="mt-3 text-sm text-neutral-600">{project.stack.join(" · ")}</p>
        ) : null}
        {filled(project.stackNote) ? (
          <p className="mt-1 text-sm text-neutral-600">{project.stackNote}</p>
        ) : null}
        {links.length > 0 ? (
          <p className="mt-3 flex flex-wrap gap-x-4 text-sm">
            {links.map((link) => (
              <a key={link.label} href={link.href} target="_blank" rel="noreferrer">
                {link.label}
              </a>
            ))}
          </p>
        ) : null}
        {filled(project.ownership) ? (
          <p className="mt-3">{project.ownership}</p>
        ) : null}

        {heroImages.map((image) => (
          <Figure key={image.src} image={image} />
        ))}

        {project.whatItDoes.length > 0 ? (
          <section className="mt-10">
            <h2 className="text-sm font-medium tracking-wide text-neutral-600">
              What it does
            </h2>
            <ul className="mt-3 list-disc space-y-1 pl-4">
              {project.whatItDoes.filter(filled).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            {bodyImages.map((image) => (
              <Figure key={image.src} image={image} />
            ))}
          </section>
        ) : null}

        {filled(project.howItsBuilt) ? (
          <section className="mt-10">
            <h2 className="text-sm font-medium tracking-wide text-neutral-600">
              How it&apos;s built
            </h2>
            <p className="mt-3">{project.howItsBuilt}</p>
          </section>
        ) : null}

        {filled(project.howItsTested) ? (
          <section className="mt-10">
            <h2 className="text-sm font-medium tracking-wide text-neutral-600">
              How it&apos;s tested
            </h2>
            <p className="mt-3">{project.howItsTested}</p>
          </section>
        ) : null}

        {filled(project.impact) ? (
          <p className="mt-10">{project.impact}</p>
        ) : null}
        {filled(project.next) ? (
          <p className="mt-4">{project.next}</p>
        ) : null}
      </main>
    </>
  );
}
