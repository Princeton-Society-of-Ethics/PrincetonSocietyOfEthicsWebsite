import type { ReactNode } from "react";
import { Link } from "react-router-dom";

interface CtaLinkProps {
  href: string;
  /** Render a plain `<a target="_blank">` instead of a client-side route Link
   * — required for links that aren't app routes (e.g. static files). */
  external?: boolean;
  className?: string;
  onClick?: () => void;
  children: ReactNode;
}

/**
 * Internal route link or external/file link, chosen by `external`. Email
 * (mailto:) links are always plain `<a>`s and open the mail app in place.
 */
export default function CtaLink({ href, external, className, onClick, children }: CtaLinkProps) {
  if (href.startsWith("mailto:")) {
    return (
      <a href={href} className={className} onClick={onClick}>
        {children}
      </a>
    );
  }

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        onClick={onClick}
      >
        {children}
      </a>
    );
  }

  return (
    <Link to={href} className={className} onClick={onClick}>
      {children}
    </Link>
  );
}
