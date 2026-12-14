import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import CtaBanner from "@/components/sections/CtaBanner";
import PageHero, { Accent } from "@/components/sections/PageHero";
import ProseSection from "@/components/sections/ProseSection";
import { siteConfig } from "@/content/site";

/** The Princeton Ethics Bowl team (Intercollegiate Ethics Bowl). */
export default function EthicsBowlPage() {
  return (
    <>
      <PageHero
        backLink={{ label: "Back to initiatives", href: "/initiatives" }}
        title={
          <>
            Princeton <Accent>Ethics Bowl</Accent>
          </>
        }
        subtitle="Representing Princeton University in the Intercollegiate Ethics Bowl."
      />

      <ProseSection eyebrow="The team" title="Reasoning in dialogue">
        <p>
          The Princeton Ethics Bowl team represents Princeton University in the Intercollegiate
          Ethics Bowl, a national undergraduate competition in which teams analyze complex ethical
          cases, present their reasoning, and respond to questions from opposing teams and judges.
          Students are evaluated on the clarity and depth of their ethical reasoning and their
          engagement with competing perspectives.
        </p>
        <p>The team holds regular practices and organizes scrimmages with other universities.</p>
        <p className="border-l-4 border-primary pl-6 font-serif text-2xl leading-snug text-foreground">
          In November 2026, Princeton qualified for the Intercollegiate Ethics Bowl National
          Championship, organized by the Association for Practical and Professional Ethics (APPE).
        </p>
        <p>
          <Link
            to="/team"
            className="group inline-flex items-center gap-2 font-serif text-sm font-semibold uppercase tracking-wider text-primary transition-colors hover:text-primary/80"
          >
            Meet the team
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
              aria-hidden
            />
          </Link>
        </p>
      </ProseSection>

      <CtaBanner
        title="Interested in joining the team?"
        description="Email us to learn more about the team."
        actions={[{ label: "Inquire", href: siteConfig.inquiryHref }]}
      />
    </>
  );
}
