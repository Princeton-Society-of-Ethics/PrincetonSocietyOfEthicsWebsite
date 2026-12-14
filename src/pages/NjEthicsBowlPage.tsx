import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import CtaBanner from "@/components/sections/CtaBanner";
import PageHero, { Accent } from "@/components/sections/PageHero";
import { ethicsBowlRegistration, isRegistrationOpen } from "@/content/ethicsBowlRegistration";
import { isVolunteerFormOpen } from "@/content/ethicsBowlVolunteer";
import { siteConfig } from "@/content/site";

const MATCH_FORMAT_URL = "https://nhseb.org/how";
/** The "Why Ethics Bowl?" section of the NHSEB mission page. */
const WHY_ETHICS_BOWL_URL = "https://nhseb.org/mission";

const { event } = ethicsBowlRegistration;

const facts = [
  {
    label: "Next tournament",
    value: event.date.replace(/^\w+, /, ""),
    note: event.dateIsTentative ? "Date tentative" : undefined,
  },
  { label: "Where", value: event.venue, note: event.place },
  { label: "First place", value: "Nationals", note: "Qualifies for the NHSEB" },
];

/** Photos from last year's tournament, in a three-up strip. */
const photos = [
  {
    src: "/images/ethics-bowl-5.png",
    alt: "Teams and judges at the 3rd Annual NJ High School Ethics Bowl",
  },
  { src: "/images/ethics-bowl-1.png", alt: "A team collaborating during a match" },
  { src: "/images/ethics-bowl-6.png", alt: "Students in discussion between rounds" },
];

const matchSteps = [
  {
    title: "The case is read",
    text: "The case and question are read, and the match begins. Neither judges nor teams know in advance which case will be presented or which question will be asked.",
  },
  { title: "Team A presents", text: "Team A presents its position in response to a question." },
  { title: "Team B comments", text: "Team B asks questions about Team A's argument." },
  { title: "Team A responds", text: "Team A gets a chance to reply to the comments." },
  {
    title: "Judges' Q&A",
    text: "The judges begin their ten-minute question-and-answer session with Team A. The process repeats in the second half of the match, with Team B presenting and Team A commenting.",
  },
];

const linkClass =
  "text-primary underline decoration-primary/40 underline-offset-4 transition-colors hover:decoration-primary";

/** The New Jersey Regional High School Ethics Bowl, hosted by the society (/njhseb). */
export default function NjEthicsBowlPage() {
  const actions = [
    ...(isRegistrationOpen() ? [{ label: "Register a team", href: "/register" }] : []),
    ...(isVolunteerFormOpen() ? [{ label: "Volunteer", href: "/volunteer" }] : []),
    { label: "Inquire", href: siteConfig.inquiryHref },
  ];

  return (
    <>
      <PageHero
        backLink={{ label: "Back to initiatives", href: "/initiatives" }}
        title={
          <>
            NJ High School <Accent>Ethics Bowl</Accent>
          </>
        }
        subtitle="New Jersey's regional tournament of the National High School Ethics Bowl."
      />

      {/* 1. The tournament, with its key facts beside it */}
      <section className="bg-background py-24 animate-fade-in-up">
        <div className="container grid grid-cols-1 gap-14 lg:grid-cols-[3fr_2fr] lg:gap-20">
          <div>
            <span className="mb-4 block font-serif text-sm italic text-primary">
              The tournament
            </span>
            <p className="font-serif text-3xl leading-snug text-foreground md:text-4xl">
              The New Jersey Regional High School Ethics Bowl is hosted by the{" "}
              <span className="text-primary">Princeton Undergraduate Society of Ethics</span>.
            </p>
            <p className="mt-8 text-lg leading-relaxed text-muted-foreground">
              This tournament brings teams from across the state together to discuss ethical cases.
              1st place qualifies for the National High School Ethics Bowl.
            </p>
          </div>

          <dl className="divide-y divide-border self-center border-y border-border">
            {facts.map((fact) => (
              <div key={fact.label} className="grid grid-cols-[8rem_1fr] items-baseline gap-4 py-5">
                <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                  {fact.label}
                </dt>
                <dd>
                  <span className="block font-serif text-2xl text-foreground">{fact.value}</span>
                  {fact.note && (
                    <span className="mt-0.5 block text-sm italic text-muted-foreground">
                      {fact.note}
                    </span>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 2. What it looks like */}
      <section className="bg-background pb-24 animate-fade-in-up">
        <div className="container">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {photos.map((photo, index) => (
              <div
                key={photo.src}
                className={`h-64 overflow-hidden rounded-sm md:h-80 ${index === 1 ? "sm:translate-y-8" : ""}`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-105"
                />
              </div>
            ))}
          </div>
          <Link
            to="/initiatives/moments"
            className="group mt-14 inline-flex items-center gap-2 font-serif text-sm font-semibold uppercase tracking-wider text-primary transition-colors hover:text-primary/80"
          >
            More photos from last year's tournament
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
              aria-hidden
            />
          </Link>
        </div>
      </section>

      {/* 3. What Ethics Bowl is, and why it matters */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-24 text-white animate-fade-in-up">
        <div className="container">
          <span className="mb-4 block font-serif text-sm italic text-primary">
            About Ethics Bowl
          </span>
          <h2 className="max-w-3xl font-serif text-4xl font-bold leading-tight md:text-5xl">
            A conversation, <span className="text-primary">not a debate</span>
          </h2>

          <div className="mt-14 grid grid-cols-1 gap-12 text-lg leading-relaxed text-white/80 md:grid-cols-2 md:gap-16">
            <div className="space-y-6">
              <p>
                The National High School Ethics Bowl (NHSEB) is a nationally renowned moral and
                civic education program that promotes respectful, supportive, in-depth ethical
                discussion among high school students nationwide through friendly collaboration and
                competition.
              </p>
              <p>
                The Ethics Bowl format is based on conversational dialogue. In a match, teams take
                turns analyzing cases about complex ethical dilemmas and responding to questions and
                comments from the other team and a panel of judges.
              </p>
            </div>
            <div className="md:border-l md:border-white/15 md:pl-16">
              <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-white">
                What students gain
              </h3>
              <p>
                The NHSEB develops students' awareness of the ethical dimensions of their decisions,
                emphasizes constructive dialogue even in the face of disagreement, and furthers the
                next generation's ability to reflect on their values, decisions, and lives as
                members of moral and political communities.
              </p>
              <a
                href={WHY_ETHICS_BOWL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-8 inline-flex items-center gap-2 font-serif font-semibold text-primary transition-colors hover:text-primary/80"
              >
                Learn more: Why Ethics Bowl?
                <ArrowUpRight
                  className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden
                />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4. How a match runs: heading and a note on scoring on the left, steps on the right */}
      <section className="bg-background py-24 animate-fade-in-up">
        <div className="container grid grid-cols-1 gap-14 lg:grid-cols-[2fr_3fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <span className="mb-4 block font-serif text-sm italic text-primary">The format</span>
            <h2 className="font-serif text-4xl font-extrabold leading-tight text-foreground md:text-5xl">
              What happens in a match
            </h2>
            <p className="mt-8 text-lg leading-relaxed text-muted-foreground">
              While teams often defend or expand on their initial argument, they may also revise
              their view. If they genuinely change their minds in response to comments, that is a
              virtue of the process and should not be penalized in scoring. See the{" "}
              <a
                href={MATCH_FORMAT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                official match format
              </a>
              .
            </p>
          </div>

          <ol className="divide-y divide-border border-y border-border">
            {matchSteps.map((step, index) => (
              <li key={step.title} className="grid grid-cols-[3.5rem_1fr] gap-4 py-8 md:gap-6">
                <span className="font-serif text-3xl italic leading-none text-primary">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-serif text-2xl leading-tight text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-lg leading-relaxed text-muted-foreground">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBanner
        title="Get involved"
        description="Coach a team, volunteer on tournament day, or ask us a question."
        actions={actions}
      />
    </>
  );
}
