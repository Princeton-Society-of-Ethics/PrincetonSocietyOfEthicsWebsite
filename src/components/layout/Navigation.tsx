import { useEffect, useState } from "react";
import { ArrowRight, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import Button from "@/components/ui/Button";
import CtaLink from "@/components/ui/CtaLink";
import { ethicsBowlRegistration, isRegistrationOpen } from "@/content/ethicsBowlRegistration";
import { isVolunteerFormOpen } from "@/content/ethicsBowlVolunteer";
import { menuNav, primaryNav, siteConfig, type NavItem } from "@/content/site";
import { cn } from "@/lib/utils";
import Logo from "./Logo";

/** Ethics Bowl forms linked from the menu's bottom corner, while each is open. */
const ethicsBowlLinks = [
  ...(isRegistrationOpen() ? [{ label: "Register a team", href: "/register" }] : []),
  ...(isVolunteerFormOpen() ? [{ label: "Volunteer", href: "/volunteer" }] : []),
];

/**
 * Fixed site header. Transparent over the dark page heroes; gains a solid
 * background and inline links once the user scrolls. The hamburger button
 * opens a full-page menu overlay on every breakpoint.
 */
export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 100);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  const onDark = !isScrolled;

  return (
    <>
      <nav
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-all duration-500",
          isScrolled ? "border-b border-border bg-background shadow-md" : "bg-transparent"
        )}
      >
        <div
          className={cn(
            "container flex items-center justify-between transition-all duration-500",
            isScrolled ? "h-20" : "h-28"
          )}
        >
          <Logo onDark={onDark} />

          {/* Inline links appear only in the compact, scrolled state */}
          <div
            className={cn(
              "ml-auto mr-3 hidden items-center gap-6 transition-opacity duration-500 lg:flex",
              isScrolled ? "opacity-100" : "pointer-events-none opacity-0"
            )}
          >
            {primaryNav.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className="text-sm font-medium text-foreground transition-colors hover:text-primary"
              >
                {item.label}
              </Link>
            ))}
            <a href={siteConfig.inquiryHref}>
              <Button size="sm" className="px-6">
                INQUIRE
              </Button>
            </a>
          </div>

          <button
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
            className="relative z-50 flex h-14 w-14 cursor-pointer flex-col items-center justify-center gap-2"
          >
            {/* Three bars morph into an X when the menu is open */}
            <span
              className={cn(
                "block h-1 w-8 transition-all duration-300",
                onDark && !isMenuOpen ? "bg-white" : "bg-foreground",
                isMenuOpen && "translate-y-3 rotate-45 bg-foreground"
              )}
            />
            <span
              className={cn(
                "block h-1 w-8 transition-all duration-300",
                onDark && !isMenuOpen ? "bg-white" : "bg-foreground",
                isMenuOpen && "opacity-0"
              )}
            />
            <span
              className={cn(
                "block h-1 w-8 transition-all duration-300",
                onDark && !isMenuOpen ? "bg-white" : "bg-foreground",
                isMenuOpen && "-translate-y-3 -rotate-45 bg-foreground"
              )}
            />
          </button>
        </div>
      </nav>

      {isMenuOpen && <MenuOverlay onClose={() => setIsMenuOpen(false)} />}
    </>
  );
}

const menuLinkClass =
  "block font-serif text-2xl font-light text-foreground transition-colors duration-300 hover:text-primary md:text-3xl";

/**
 * A menu item with sub-links (INITIATIVES): an arrow beside the label opens the
 * list on mouse hover, or when clicked or tapped (touch screens, keyboard).
 */
function SubMenu({ item, onNavigate }: { item: NavItem; onNavigate: () => void }) {
  const [isOpen, setIsOpen] = useState(false);
  const listId = `submenu-${item.label.toLowerCase()}`;

  return (
    <div
      className="group/sub"
      data-open={isOpen || undefined}
      // Hover only for a real mouse: a tap also fires pointer events, and would
      // open the list just before the arrow's click toggled it shut again.
      onPointerEnter={(event) => event.pointerType === "mouse" && setIsOpen(true)}
      onPointerLeave={(event) => event.pointerType === "mouse" && setIsOpen(false)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsOpen(false);
      }}
    >
      <div className="flex items-center gap-3">
        <Link to={item.href} onClick={onNavigate} className={cn(menuLinkClass, "inline-block")}>
          {item.label}
        </Link>
        <button
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          aria-expanded={isOpen}
          aria-controls={listId}
          aria-label={`Show ${item.label.toLowerCase()}`}
          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-foreground/60 transition-colors hover:bg-primary/10 hover:text-primary group-data-[open]/sub:text-primary"
        >
          <ChevronRight
            className="h-5 w-5 transition-transform duration-300 group-data-[open]/sub:rotate-90"
            aria-hidden
          />
        </button>
      </div>

      {/* Grid rows animate the list's height from 0 to its natural size */}
      <div
        id={listId}
        className="grid grid-rows-[0fr] opacity-0 transition-all duration-300 ease-out group-data-[open]/sub:grid-rows-[1fr] group-data-[open]/sub:opacity-100"
      >
        <ul className="min-h-0 space-y-2 overflow-hidden border-l border-primary/40 pl-5 group-data-[open]/sub:mt-3">
          {item.children?.map((child) => (
            <li key={child.href}>
              <Link
                to={child.href}
                onClick={onNavigate}
                tabIndex={isOpen ? undefined : -1}
                className="font-serif text-lg font-light text-foreground/70 transition-colors hover:text-primary md:text-xl"
              >
                {child.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function MenuOverlay({ onClose }: { onClose: () => void }) {
  // Mount in the hidden state, then animate in on the next frame.
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const frame = requestAnimationFrame(() => setIsVisible(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div className="fixed inset-0 z-40" onClick={onClose}>
      <div
        className={cn(
          "absolute inset-0 bg-background transition-opacity duration-500",
          isVisible ? "opacity-100" : "opacity-0"
        )}
      />
      <div
        className={cn(
          "relative flex h-full transition-transform duration-500 ease-out",
          isVisible ? "translate-x-0" : "translate-x-full"
        )}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="relative flex w-full flex-col justify-center px-8 py-20 md:w-1/2 md:px-12">
          <h2 className="mb-12 font-serif text-4xl font-bold text-foreground md:text-5xl">Menu</h2>
          <nav className="space-y-6">
            {menuNav.map((item, index) => (
              <div
                key={item.href}
                className={cn(
                  "transition-all duration-300",
                  isVisible ? "translate-x-0 opacity-100" : "-translate-x-8 opacity-0"
                )}
                style={{ transitionDelay: isVisible ? `${(index + 1) * 80}ms` : "0ms" }}
              >
                {item.children ? (
                  <SubMenu item={item} onNavigate={onClose} />
                ) : (
                  <CtaLink href={item.href} onClick={onClose} className={menuLinkClass}>
                    {item.label}
                  </CtaLink>
                )}
              </div>
            ))}
          </nav>

          {/* Seasonal Ethics Bowl links, grouped under one label, while either form is open */}
          {ethicsBowlLinks.length > 0 && (
            <div
              className={cn(
                "absolute bottom-8 left-8 transition-opacity duration-500 md:left-12",
                isVisible ? "opacity-100" : "opacity-0"
              )}
              style={{ transitionDelay: isVisible ? `${(menuNav.length + 2) * 80}ms` : "0ms" }}
            >
              <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden />
                {ethicsBowlRegistration.season} NJ Ethics Bowl
              </p>
              <ul className="flex flex-wrap items-center gap-y-2 text-sm">
                {ethicsBowlLinks.map((link, index) => (
                  <li
                    key={link.href}
                    className={cn(index > 0 && "ml-5 border-l border-border pl-5")}
                  >
                    <Link
                      to={link.href}
                      onClick={onClose}
                      className="group inline-flex items-center gap-1.5 font-medium text-foreground transition-colors hover:text-primary"
                    >
                      {link.label}
                      <ArrowRight
                        className="h-3.5 w-3.5 text-primary transition-transform group-hover:translate-x-0.5"
                        aria-hidden
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div
          className={cn(
            "hidden w-1/2 flex-col justify-center bg-muted px-12 py-20 transition-opacity duration-700 md:flex",
            isVisible ? "opacity-100" : "opacity-0"
          )}
        >
          <div className="max-w-md">
            <h3 className="mb-4 font-serif text-3xl font-bold text-foreground">Stay Connected</h3>
            <p className="mb-8 text-lg font-light text-foreground/70">
              Questions, ideas, or want to get involved? Send us an inquiry.
            </p>
            <a href={siteConfig.inquiryHref} onClick={onClose}>
              <Button size="lg" className="w-full">
                Inquire
              </Button>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
