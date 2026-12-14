import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Fragment, type ReactNode } from "react";
import { Link } from "react-router-dom";
import CtaBanner from "@/components/sections/CtaBanner";
import { siteConfig } from "@/content/site";
import { articleHref, currentIssue, telosAdvisers, telosSubjects } from "@/content/telos";

/** Small uppercase label used for the magazine's section headings and datelines. */
function Kicker({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`text-xs font-semibold uppercase tracking-[0.25em] ${className}`}>{children}</p>
  );
}

/** A magazine section heading: kicker over a serif title, ruled underneath. */
function SectionHead({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div className="mb-10 flex items-end justify-between gap-6 border-b-2 border-foreground pb-4">
      <h2 className="font-serif text-4xl font-bold text-foreground md:text-5xl">{title}</h2>
      <Kicker className="hidden pb-2 text-primary sm:block">{kicker}</Kicker>
    </div>
  );
}

/** /telos: the magazine's front page, styled after the printed issue. */
export default function TelosPage() {
  const issue = currentIssue;

  return (
    <>
      {/* Masthead, in the navy of the printed cover */}
      <section className="relative overflow-hidden bg-[#1c2539] pb-14 pt-36 text-white animate-fade-in">
        <div className="container">
          <Link
            to="/initiatives"
            className="mb-10 inline-flex items-center gap-2 text-white/80 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            Back to initiatives
          </Link>

          <Kicker className="text-center text-white/70">{siteConfig.name}</Kicker>
          <h1 className="mt-4 text-center font-serif text-[5.5rem] font-normal leading-[0.85] tracking-tight text-[#d4d4d4] sm:text-[9rem] lg:text-[13rem] stagger-1">
            TELOS
          </h1>

          {/* Dateline between double rules, as on a newspaper front page */}
          <div className="mt-8 border-y-[3px] border-double border-white/30 py-3 stagger-2">
            <div className="flex flex-col items-center justify-between gap-2 text-center text-sm text-white/70 sm:flex-row">
              <span className="font-serif italic">Est. {siteConfig.founded}</span>
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-white">
                Princeton's Undergraduate Ethics Magazine
              </span>
              <span className="font-serif italic">{issue.edition}</span>
            </div>
          </div>
        </div>
      </section>

      {/* The subjects Telos covers, run like a magazine's list of departments */}
      <div className="border-b border-border bg-background">
        <div className="container flex flex-wrap items-center justify-center gap-x-4 gap-y-2 py-5 font-serif text-base italic text-muted-foreground md:text-lg">
          {telosSubjects.map((subject, index) => (
            <Fragment key={subject}>
              {index > 0 && (
                <span className="text-primary" aria-hidden>
                  ·
                </span>
              )}
              <span>{subject}</span>
            </Fragment>
          ))}
        </div>
      </div>

      {/* Cover story: the current issue */}
      <section className="bg-background py-20 md:py-28 animate-fade-in-up">
        <div className="container grid grid-cols-1 items-center gap-14 lg:grid-cols-[5fr_6fr] lg:gap-20">
          <a
            href={issue.pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group mx-auto block w-full max-w-sm lg:max-w-none"
            aria-label={`Read the ${issue.edition} of Telos (PDF)`}
          >
            <img
              src={issue.coverSrc}
              alt={`Cover of the ${issue.edition} of Telos: Rodin's Thinker before a Princeton shield`}
              className="w-full shadow-[0_30px_60px_-20px_rgba(28,37,57,0.55)] transition-transform duration-500 group-hover:-translate-y-1.5"
            />
          </a>

          <div>
            <Kicker className="text-primary">The current issue</Kicker>
            <p className="mt-6 font-serif text-4xl italic leading-tight text-foreground md:text-5xl">
              &ldquo;{issue.editorsLetterLead}&rdquo;
            </p>
            <p className="mt-3 text-sm text-muted-foreground">From the Letter from the Editor</p>

            <div className="mt-10 space-y-5 text-lg leading-relaxed text-muted-foreground">
              <p className="first-letter:float-left first-letter:mr-1.5 first-letter:mt-1 first-letter:font-serif first-letter:text-7xl first-letter:font-bold first-letter:leading-[0.8] first-letter:text-primary">
                TELOS is Princeton's undergraduate ethics magazine, exploring the most pressing
                ethical issues of our time. Through essays and interviews, we examine moral
                questions in public policy, emerging technologies, culture, personal identity, and
                relationships.
              </p>
              <p>
                We aim to make moral philosophy rigorous yet accessible, encouraging intellectual
                courage, thoughtful disagreement, and reflection on how we ought to live.
              </p>
              <p>
                Our faculty advisers are{" "}
                {telosAdvisers.map((adviser, index) => (
                  <Fragment key={adviser.name}>
                    {index > 0 && (index === telosAdvisers.length - 1 ? ", and " : ", ")}
                    <a
                      href={adviser.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-foreground underline decoration-primary/50 underline-offset-4 transition-colors hover:text-primary"
                    >
                      {adviser.name}
                    </a>
                  </Fragment>
                ))}
                .
              </p>
            </div>

            <a
              href={issue.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-10 inline-flex items-center gap-2 border-b-2 border-primary pb-1 font-serif text-lg font-semibold text-foreground transition-colors hover:text-primary"
            >
              Read the {issue.edition}
              <ArrowUpRight
                className="h-5 w-5 text-primary transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden
              />
            </a>
          </div>
        </div>
      </section>

      {/* Table of contents, linking into the PDF at each article */}
      <section className="border-t border-border bg-background py-20 animate-fade-in-up">
        <div className="container">
          <SectionHead kicker={issue.edition} title="In this issue" />
          <ol className="grid grid-cols-1 gap-x-16 md:grid-cols-2">
            {issue.articles.map((article) => (
              <li key={article.title} className="border-b border-border">
                <a
                  href={articleHref(issue, article)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid grid-cols-[2.5rem_1fr] gap-4 py-5"
                >
                  <span className="pt-1 font-serif text-lg italic text-primary">
                    {String(article.page).padStart(2, "0")}
                  </span>
                  <span>
                    <span className="block font-serif text-xl leading-snug text-foreground transition-colors group-hover:text-primary">
                      {article.title}
                    </span>
                    <span className="mt-1.5 block text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                      {article.author}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBanner
        title="Write for Telos"
        description="Have an essay, or an idea for an interview? We'd love to hear from you."
        actions={[{ label: "Inquire", href: siteConfig.inquiryHref }]}
      />
    </>
  );
}
