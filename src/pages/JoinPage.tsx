import { Mail } from "lucide-react";
import CtaBanner from "@/components/sections/CtaBanner";
import PageHero, { Accent } from "@/components/sections/PageHero";
import { siteConfig } from "@/content/site";

/**
 * /join, kept for old links. Joining now starts with an email: every
 * "Inquire" button on the site opens an inquiry to the contact address.
 */
export default function JoinPage() {
  return (
    <>
      <PageHero
        title={
          <>
            Join <Accent>Us</Accent>
          </>
        }
        subtitle="Become part of a community dedicated to ethical inquiry, moral leadership, and meaningful dialogue."
      />

      <section className="border-t border-border bg-background py-24 animate-fade-in-up">
        <div className="container max-w-2xl text-center">
          <span className="mb-4 block font-serif text-sm italic text-primary">Inquiries</span>
          <h2 className="font-serif text-4xl font-bold text-foreground md:text-5xl">Write to us</h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            Questions about membership, our initiatives, or getting involved? Email us and we'll get
            back to you.
          </p>
          <a
            href={siteConfig.inquiryHref}
            className="mt-10 inline-flex items-center gap-3 font-serif text-2xl text-primary transition-colors hover:text-primary/80 md:text-3xl"
          >
            <Mail className="h-6 w-6 shrink-0" aria-hidden />
            {siteConfig.contactEmail}
          </a>
        </div>
      </section>

      <CtaBanner
        title="Explore What We Do"
        description="From Telos to the Ethics Bowl, see the initiatives our members take part in."
        actions={[{ label: "View Initiatives", href: "/initiatives" }]}
      />
    </>
  );
}
