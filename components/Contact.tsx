import { ArrowUpRight } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { copy, filled, person } from "@/content/site";

export function Contact() {
  const emailHref = filled(person.email) ? `mailto:${person.email}` : "";
  const showPhone = filled(person.whatsappDisplay) && filled(person.whatsappHref);

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <Reveal className="contact-body" slow>
        <h2 id="contact-title" className="section-title">
          {copy.contactTitle}
        </h2>
        <p className="section-sub">{copy.contactSubtitle}</p>
        <div className="contact-links">
          {filled(emailHref) ? <a href={emailHref}>{person.email}</a> : null}
          {showPhone ? (
            <a href={person.whatsappHref} target="_blank" rel="noreferrer">
              {copy.phoneLabel} {person.whatsappDisplay}
            </a>
          ) : null}
        </div>
        {filled(emailHref) ? (
          <a className="btn btn-cta" href={emailHref}>
            {copy.emailCta} <ArrowUpRight />
          </a>
        ) : null}
        {filled(person.education) ? (
          <p className="education">
            <strong>{copy.educationLabel}</strong>
            {person.education}
          </p>
        ) : null}
      </Reveal>
    </section>
  );
}
