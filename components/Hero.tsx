import { ArrowUpRight } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { SocialList } from "@/components/SocialList";
import { copy, filled, hero, person } from "@/content/site";

export function Hero() {
  const hireHref = filled(person.email) ? `mailto:${person.email}` : "#contact";

  return (
    <section className="hero" aria-labelledby="intro">
      <div className="hero-grid">
        <Reveal className="hero-copy" variant="up">
          <h1 id="intro" className="hero-intro">
            {hero.lines.map((line, index) => (
              <span key={line}>
                {index > 0 ? <br /> : null}
                {line}
              </span>
            ))}
          </h1>
          <p className="hero-bio">
            {hero.bio.map((part) =>
              part.strong ? (
                <strong key={part.text}>{part.text}</strong>
              ) : (
                <span key={part.text}>{part.text}</span>
              ),
            )}
          </p>
          <div className="hero-actions">
            {filled(person.resumeHref) ? (
              <a
                className="btn btn-ghost"
                href={person.resumeHref}
                target="_blank"
                rel="noreferrer"
              >
                {hero.resumeLabel} <ArrowUpRight />
              </a>
            ) : null}
            <a className="btn btn-cta" href={hireHref}>
              {hero.hireLabel} <ArrowUpRight />
            </a>
          </div>
        </Reveal>
        <div className="hero-aside">
          <div className="portrait-row">
            <SocialList className="social-col" />
            {filled(person.headshot) ? (
              <img
                className="portrait portrait-photo"
                src={person.headshot}
                alt={person.name}
                width={200}
                height={200}
              />
            ) : (
              /*
                Portrait file: public/images/profile.jpg
                Set person.headshot to "/images/profile.jpg" after the file is added.
              */
              <div
                className="portrait portrait-empty"
                role="img"
                aria-label={copy.portraitAlt}
                data-portrait-path={person.profileImagePath}
              >
                <span>{copy.portraitAlt}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
