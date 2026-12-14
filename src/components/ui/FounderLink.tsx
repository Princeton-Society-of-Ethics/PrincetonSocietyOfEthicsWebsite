import { siteConfig } from "@/content/site";

/** The founder's name, linked to their personal site. Inherits the surrounding text color. */
export default function FounderLink() {
  return (
    <a
      href={siteConfig.founderUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="underline decoration-primary/60 underline-offset-4 transition-colors hover:text-primary"
    >
      {siteConfig.founder}
    </a>
  );
}
