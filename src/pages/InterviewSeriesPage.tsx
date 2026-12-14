import PageHero, { Accent } from "@/components/sections/PageHero";
import EpisodeRow from "@/components/sections/EpisodeRow";
import PodcastKicker from "@/components/sections/PodcastKicker";
import { episodes } from "@/content/episodes";

export default function InterviewSeriesPage() {
  return (
    <>
      <PageHero
        backLink={{ label: "Back to initiatives", href: "/initiatives" }}
        kicker={<PodcastKicker />}
        title={
          <>
            Interview <Accent>Series</Accent>
          </>
        }
        subtitle="Conversations from Telos, Princeton's undergraduate ethics magazine."
      />

      <section className="border-b border-border py-16 animate-fade-in-up">
        <div className="container max-w-3xl">
          <p className="text-lg leading-relaxed text-muted-foreground">
            Telos's Interview Series features conversations with philosophers, ethicists, and public
            intellectuals on major questions in moral philosophy and public life. Through these
            interviews, we explore the ideas that define who we are, how we ought to live, and what
            we owe one another. The series brings philosophical inquiry to a broader audience and
            invites thoughtful engagement with the ethical questions of our time.
          </p>
        </div>
      </section>

      <section className="py-20 animate-fade-in-up">
        <div className="container">
          {episodes.length === 0 ? (
            <p className="text-center text-muted-foreground">
              New conversations are being recorded now. Check back soon.
            </p>
          ) : (
            <ul className="divide-y divide-border border-y border-border">
              {episodes.map((episode) => (
                <li key={episode.id}>
                  <EpisodeRow episode={episode} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </>
  );
}
