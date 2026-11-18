import { BackToTop } from "@/components/BackToTop";
import { SocialList } from "@/components/SocialList";
import { copy, filled, person } from "@/content/site";

export function Footer() {
  return (
    <footer className="footer">
      <SocialList className="social-col is-row" />
      <p>{copy.copyright}</p>
      {filled(person.location) ? <p>{person.location}</p> : null}
      <BackToTop />
    </footer>
  );
}
