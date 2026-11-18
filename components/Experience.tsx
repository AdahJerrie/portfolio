import { Reveal } from "@/components/Reveal";
import { copy, experience, filled, type Experience as Job } from "@/content/site";

function mark(org: string): string {
  const words = org
    .replace(/[^A-Za-z0-9 ]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
  if (words.length === 0) return "";
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return `${words[0][0]}${words[1][0]}`.toUpperCase();
}

function isCurrent(job: Job): boolean {
  return job.dates.toLowerCase().includes("present");
}

export function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <Reveal className="section-head" variant="right" slow>
        <h2 id="experience-title" className="section-title">
          {copy.experienceTitle}
        </h2>
        <p className="section-sub">{copy.experienceSubtitle}</p>
      </Reveal>
      <ol className="timeline">
        {experience.map((job, index) => {
          const tech = job.tech.filter(filled);
          const bullets = job.bullets.filter(filled);
          const side = index % 2 === 0 ? "left" : "right";
          return (
            <Reveal
              as="li"
              key={`${job.org}-${job.dates}`}
              className={`item ${side}`}
              variant="up"
            >
              <div
                className={isCurrent(job) ? "badge is-current" : "badge"}
                aria-hidden="true"
              >
                {filled(job.logo) ? (
                  <img src={job.logo} alt="" />
                ) : (
                  <span>{mark(job.org)}</span>
                )}
              </div>
              <article className="card">
                <h3 className="role">{job.role}</h3>
                <p className="company">
                  {filled(job.companyUrl) ? (
                    <a href={job.companyUrl} target="_blank" rel="noreferrer">
                      <strong>{job.org}</strong>
                    </a>
                  ) : (
                    <strong>{job.org}</strong>
                  )}
                  {filled(job.place) ? (
                    <>
                      {" "}
                      <span className="tagline">{job.place}</span>
                    </>
                  ) : null}
                </p>
                {bullets.map((bullet) => (
                  <p className="achievement" key={bullet}>
                    {bullet}
                  </p>
                ))}
                {tech.length > 0 ? (
                  <p className="tech-line">
                    <strong>{copy.techStackLabel}</strong> {tech.join(", ")}
                  </p>
                ) : null}
                <p className="when">
                  {job.dates}
                  {isCurrent(job) ? (
                    <span className="sr-only"> {copy.currentRole}</span>
                  ) : null}
                </p>
              </article>
            </Reveal>
          );
        })}
      </ol>
    </section>
  );
}
