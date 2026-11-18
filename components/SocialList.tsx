import { visibleSocials } from "@/content/site";
import { SocialIcon } from "@/components/Icons";

export function SocialList({ className }: { className?: string }) {
  if (visibleSocials.length === 0) return null;
  return (
    <ul className={className}>
      {visibleSocials.map((item) => (
        <li key={item.label}>
          <a
            href={item.href}
            target="_blank"
            rel="noreferrer"
            aria-label={item.label}
          >
            <SocialIcon name={item.icon} />
          </a>
        </li>
      ))}
    </ul>
  );
}
