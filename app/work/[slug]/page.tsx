import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import {
  copy,
  filled,
  projectBySlug,
  projects,
  youtubeId,
  type Project,
} from "@/content/site";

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
  const description = project.story?.find(filled) ?? project.outcome;
  return { title: project.name, description };
}

function Figure({ image }: { image: Project["images"][number] }) {
  return (
    <figure>
      <img
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
      />
      {filled(image.caption) ? <figcaption>{image.caption}</figcaption> : null}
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
    filled(project.demo) ? { label: copy.live, href: project.demo } : null,
    filled(project.repo) ? { label: copy.repo, href: project.repo } : null,
  ].filter((link): link is { label: string; href: string } => link !== null);

  return (
    <>
      <Navbar />
      <main id="top" className="case">
        <a className="case-back" href="/#projects">
          {copy.backToProjects}
        </a>
        <h1 className="case-title">{project.name}</h1>
        {project.story && project.story.filter(filled).length > 0 ? (
          <section className="case-block">
            {filled(project.storyTitle ?? "") ? <h2>{project.storyTitle}</h2> : null}
            {project.story.filter(filled).map((paragraph) => (
              <p className="case-lede" key={paragraph}>
                {paragraph}
              </p>
            ))}
          </section>
        ) : (
          <p className="case-lede">{project.outcome}</p>
        )}
        {youtubeId(project.video ?? "") ? (
          <div className="case-video">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${youtubeId(project.video ?? "")}`}
              title={`${project.name} in use`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        ) : null}
        {project.stack.length > 0 ? (
          <ul className="tags">
            {project.stack.filter(filled).map((tag) => (
              <li className="tag" key={tag}>
                {tag}
              </li>
            ))}
          </ul>
        ) : null}
        {filled(project.stackNote) ? (
          <p className="case-note">{project.stackNote}</p>
        ) : null}
        {links.length > 0 ? (
          <p className="project-links">
            {links.map((link) => (
              <a
                key={link.label}
                className="text-link"
                href={link.href}
                target="_blank"
                rel="noreferrer"
              >
                {link.label}
              </a>
            ))}
          </p>
        ) : null}
        {filled(project.ownership) ? (
          <p className="case-meta">{project.ownership}</p>
        ) : null}

        {heroImages.map((image) => (
          <Figure key={image.src} image={image} />
        ))}

        {project.whatItDoes.filter(filled).length > 0 ? (
          <section className="case-block">
            <h2>{copy.whatItDoes}</h2>
            <ul className="case-list">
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
          <section className="case-block">
            <h2>{copy.howItsBuilt}</h2>
            <p className="case-meta">{project.howItsBuilt}</p>
          </section>
        ) : null}

        {filled(project.howItsTested) ? (
          <section className="case-block">
            <h2>{copy.howItsTested}</h2>
            <p className="case-meta">{project.howItsTested}</p>
          </section>
        ) : null}

        {filled(project.impact) ? <p className="case-meta">{project.impact}</p> : null}
        {filled(project.next) ? <p className="case-meta">{project.next}</p> : null}
      </main>
      <Footer />
    </>
  );
}
