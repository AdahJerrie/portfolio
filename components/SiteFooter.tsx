import { extraProfiles, filled, person } from "@/content/site";

const links = [
  { label: "Email", href: `mailto:${person.email}` },
  { label: "WhatsApp", href: person.whatsappHref },
  { label: "GitHub", href: person.github },
  { label: "LinkedIn", href: person.linkedin },
  ...extraProfiles.filter((profile) => filled(profile.href)),
];

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-line bg-[#0e1116]/45 backdrop-blur-md">
      <div className="mx-auto flex max-w-3xl flex-wrap gap-x-4 gap-y-2 px-5 py-6 font-mono text-[12px] text-muted">
        {links.map((link) => (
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
        <span>{person.location}</span>
      </div>
    </footer>
  );
}
