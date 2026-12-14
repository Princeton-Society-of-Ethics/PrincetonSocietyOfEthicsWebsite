import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ProseSectionProps {
  /** Small italic serif line above the title. */
  eyebrow?: string;
  title: ReactNode;
  children: ReactNode;
  className?: string;
}

/** Narrow reading column: eyebrow, serif title, then paragraphs. */
export default function ProseSection({ eyebrow, title, children, className }: ProseSectionProps) {
  return (
    <section className={cn("bg-background py-20 animate-fade-in-up", className)}>
      <div className="container max-w-3xl">
        {eyebrow && (
          <span className="mb-4 block font-serif text-sm italic text-primary">{eyebrow}</span>
        )}
        <h2 className="mb-8 font-serif text-4xl font-bold text-foreground md:text-5xl">{title}</h2>
        <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">{children}</div>
      </div>
    </section>
  );
}
