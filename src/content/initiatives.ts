import { Award, BookOpen, GraduationCap, Mic, type LucideIcon } from "lucide-react";
import { isRegistrationOpen } from "./ethicsBowlRegistration";

export interface GalleryImage {
  src: string;
  alt: string;
  /** Tailwind grid classes controlling this tile's span in the gallery layout. */
  span?: string;
}

export interface Initiative {
  title: string;
  /** Short blurb for cards on the home page. */
  summary: string;
  /** Longer paragraph for the initiatives page. */
  details: string;
  icon: LucideIcon;
  /** Photo shown in the decorative panel on the initiatives page. */
  image: GalleryImage;
  cta: { label: string; href: string; external?: boolean };
}

/**
 * Each initiative's card on the home page and Initiatives page. Every one also
 * has its own page (linked from the menu; see initiativeNav in site.ts).
 */
export const initiatives: Initiative[] = [
  {
    title: "Princeton Ethics Bowl",
    summary:
      "Princeton's team in the Intercollegiate Ethics Bowl, a national competition where undergraduates analyze complex ethical cases and defend their reasoning before opposing teams and judges.",
    details:
      "The Princeton Ethics Bowl team represents Princeton University in the Intercollegiate Ethics Bowl. Students are evaluated on the clarity and depth of their ethical reasoning and their engagement with competing perspectives. In November 2026, Princeton qualified for the Intercollegiate Ethics Bowl National Championship.",
    icon: Award,
    image: {
      src: "/images/initiatives/ethics-bowl.jpg",
      alt: "Students debating during an Ethics Bowl round",
    },
    cta: { label: "About the team", href: "/ethics-bowl" },
  },
  {
    title: "Telos",
    summary:
      "Princeton's undergraduate ethics magazine, exploring the most pressing ethical issues of our time through essays and interviews.",
    details:
      "We examine moral questions in public policy, emerging technologies, culture, personal identity, and relationships, aiming to make moral philosophy rigorous yet accessible and to encourage intellectual courage, thoughtful disagreement, and reflection on how we ought to live.",
    icon: BookOpen,
    image: {
      src: "/images/initiatives/telos.jpg",
      alt: "Close-up of handwritten notes and analysis",
    },
    cta: { label: "Explore Telos", href: "/telos" },
  },
  {
    title: "NJ Regional High School Ethics Bowl",
    summary:
      "Hosted by the Princeton Undergraduate Society of Ethics, the tournament brings teams from across New Jersey together to discuss ethical cases.",
    details:
      "The New Jersey Regional High School Ethics Bowl is part of the National High School Ethics Bowl, a moral and civic education program built on respectful, in-depth discussion. The first-place team qualifies for the National High School Ethics Bowl.",
    icon: GraduationCap,
    image: {
      src: "/images/initiatives/njhseb.jpg",
      alt: "Team at the table during the NJ Regional High School Ethics Bowl",
    },
    cta: isRegistrationOpen()
      ? { label: "Register your team", href: "/register" }
      : { label: "About the tournament", href: "/njhseb" },
  },
  {
    title: "Interview Series",
    summary:
      "Telos's conversations with philosophers, ethicists, and public intellectuals on major questions in moral philosophy and public life.",
    details:
      "Through these interviews, we explore the ideas that define who we are, how we ought to live, and what we owe one another, bringing philosophical inquiry to a broader audience.",
    icon: Mic,
    image: {
      src: "/images/initiatives/interview-series.jpg",
      alt: "Speaker presenting at a podium",
    },
    cta: { label: "Watch the interviews", href: "/initiatives/interview-series" },
  },
];

export const ethicsBowlGallery: GalleryImage[] = [
  {
    src: "/images/ethics-bowl-5.png",
    alt: "3rd Annual NJ High School Ethics Bowl",
    span: "md:col-span-2",
  },
  { src: "/images/ethics-bowl-2.png", alt: "Ethics Bowl presentation" },
  { src: "/images/ethics-bowl-4.png", alt: "Team strategy session" },
  { src: "/images/ethics-bowl-3.png", alt: "Team discussion" },
  {
    src: "/images/ethics-bowl-1.png",
    alt: "Team collaboration at Ethics Bowl",
    span: "lg:col-span-2 lg:row-span-2",
  },
  { src: "/images/ethics-bowl-6.png", alt: "Students in discussion" },
  { src: "/images/ethics-bowl-7.png", alt: "Team at work with supervisor" },
  {
    src: "/images/ethics-bowl-8.png",
    alt: "Community gathering at Ethics Bowl",
    span: "md:col-span-2",
  },
];
