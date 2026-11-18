import { ArrowUpRight } from "@/components/Icons";
import { MinorCarousel } from "@/components/MinorCarousel";
import { Reveal } from "@/components/Reveal";
import {
  copy,
  filled,
  heroImage,
  minorProjects,
  projects,
} from "@/content/site";

export function Projects() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <Reveal className="section-head" slow>
        <h2 id="projects-title" className="section-title">
          {copy.projectsTitle}
        </h2>
        <p className="section-sub">{copy.projectsSubtitle}</p>
      </Reveal>
      {projects.map((project, index) => {
        const image = heroImage(project);
        const tags = (project.cardStack.length > 0 ? project.cardStack : project.stack).filter(
          filled,
        );
        return (
          <Reveal
            key={project.slug}
            className={index % 2 === 1 ? "project-row is-flip" : "project-row"}
          >
            <div className="project-copy">
              <h3 className="project-title">{project.name}</h3>
              {filled(project.subheading) ? (
                <p className="project-sub">{project.subheading}</p>
              ) : null}
              <p className="project-desc">{project.summary}</p>
              {tags.length > 0 ? (
                <ul className="tags" aria-label={`${project.name} stack`}>
                  {tags.map((tag) => (
                    <li className="tag" key={tag}>
                      {tag}
                    </li>
                  ))}
                </ul>
              ) : null}
              <div className="project-links">
                <a className="view-link" href={`/work/${project.slug}`}>
                  {copy.viewProject} <ArrowUpRight />
                </a>
                {filled(project.demo) ? (
                  <a
                    className="text-link"
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {copy.live}
                  </a>
                ) : null}
                {filled(project.repo) ? (
                  <a
                    className="text-link"
                    href={project.repo}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {copy.repo}
                  </a>
                ) : null}
              </div>
            </div>
            <div className="project-media-col">
              {image ? (
                <a className="project-media" href={`/work/${project.slug}`}>
                  <img
                    src={image.src}
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                  />
                </a>
              ) : (
                <div className="project-fallback" role="img" aria-label={copy.imagePlaceholder}>
                  {copy.imagePlaceholder}
                </div>
              )}
            </div>
          </Reveal>
        );
      })}
      {minorProjects.length > 0 ? <MinorCarousel items={minorProjects} /> : null}
    </section>
  );
}
