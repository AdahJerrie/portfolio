import { SkillIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { copy, skillGroups } from "@/content/site";

export function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <Reveal className="section-head" slow>
        <h2 id="skills-title" className="section-title">
          {copy.skillsTitle}
        </h2>
        <p className="section-sub">{copy.skillsSubtitle}</p>
      </Reveal>
      {skillGroups.map((group) => (
        <Reveal key={group.label} className="skill-group">
          <h3>{group.label}</h3>
          <ul className="skill-grid">
            {group.items.map((item) => (
              <li key={item.name}>
                <div className="skill-tile">
                  <SkillIcon name={item.icon} />
                </div>
                <span className="skill-name">{item.name}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      ))}
    </section>
  );
}
