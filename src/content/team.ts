export interface TeamMember {
  name: string;
  role: string;
  /** Optional line under the role, e.g. "PhD student in Philosophy at Princeton". */
  affiliation?: string;
  /** Public LinkedIn profile URL. Omit or set null when unknown. */
  linkedinUrl?: string | null;
  /** University faculty profile URL (e.g. a department people page). */
  facultyPageUrl?: string;
  /** Personal website URL. */
  websiteUrl?: string;
  /** CV URL, e.g. a PDF under /public/documents. */
  cvUrl?: string;
  /** Path under /public, e.g. /images/team/jane-doe.png. Falls back to initials. */
  imageSrc?: string;
  imageAlt?: string;
}

/** A labeled row of members within a group, e.g. "Leadership" vs. "Members". */
export interface TeamTier {
  label: string;
  members: TeamMember[];
}

interface TeamGroupBase {
  eyebrow: string;
  title: string;
  description?: string;
}

/** A Team page section: either a single row of members, or several labeled tiers. */
export type TeamGroup = TeamGroupBase & ({ members: TeamMember[] } | { tiers: TeamTier[] });

/** Builds a member whose photo lives at /images/team/<slug>.jpg, plus any extra fields. */
function member(
  name: string,
  role: string,
  slug: string,
  extras: Partial<TeamMember> = {}
): TeamMember {
  return {
    name,
    role,
    imageSrc: `/images/team/${slug}.jpg`,
    imageAlt: `Portrait of ${name}`,
    ...extras,
  };
}

/** Tenzin's CV, shared from Google Drive. */
const TENZIN_CV_URL =
  "https://drive.google.com/file/d/1H2UOnN0FOgqaR_Vy4hyUG4C96ylSJ3rA/view?usp=sharing";

export const advisors: TeamMember[] = [
  {
    name: "Peter Singer",
    role: "Advisor",
    imageSrc: "/images/advisors/peter-singer.jpg",
    imageAlt: "Portrait of Peter Singer",
    facultyPageUrl: "https://uchv.princeton.edu/people/peter-singer",
  },
  {
    name: "Gideon A. Rosen",
    role: "Advisor",
    imageSrc: "/images/advisors/gideon-rosen.jpg",
    imageAlt: "Portrait of Gideon A. Rosen",
    facultyPageUrl: "https://grosen.scholar.princeton.edu/",
  },
  {
    name: "Lara Buchak",
    role: "Advisor",
    imageSrc: "/images/advisors/lara-buchak.jpg",
    imageAlt: "Portrait of Lara Buchak",
    facultyPageUrl: "https://philosophy.princeton.edu/people/lara-buchak",
  },
  {
    name: "Sarah McGrath",
    role: "Advisor",
    imageSrc: "/images/advisors/sarah-mcgrath.jpg",
    imageAlt: "Portrait of Sarah McGrath",
    facultyPageUrl: "https://philosophy.princeton.edu/people/sarah-mcgrath",
  },
];

export const teamGroups: TeamGroup[] = [
  {
    eyebrow: "Leadership",
    title: "Executive board",
    members: [
      member("Joel Ibabao", "President", "joel-ibabao", {
        websiteUrl: "https://joelibabao.com",
      }),
      {
        name: "Maribel Crespo",
        role: "Technology Director",
        linkedinUrl: "https://www.linkedin.com/in/maribel-crespo-134a33284/",
        imageSrc: "/images/team/maribel-crespo.png",
        imageAlt: "Portrait of Maribel Crespo",
      },
      member("Sol Braver", "Treasurer", "sol-braver", {
        linkedinUrl: "https://www.linkedin.com/in/sol-braver-a1b2b13a6",
      }),
    ],
  },
  {
    eyebrow: "Competition",
    title: "Ethics Bowl",
    tiers: [
      {
        label: "Leadership",
        members: [
          member("Navneeth Gurachar", "Coach", "navneeth-gurachar", {
            linkedinUrl: "https://www.linkedin.com/in/navneeth-gurachar-6ba777189/",
          }),
          {
            name: "David North",
            role: "Coach",
            affiliation: "PhD student in Philosophy at Princeton",
          },
          member("Tenzin Namgyal", "Consultant", "tenzin-namgyal", {
            cvUrl: TENZIN_CV_URL,
          }),
        ],
      },
      {
        label: "Members",
        // Alphabetical by last name.
        members: [
          member("Naia Albert", "Member", "naia-albert", {
            linkedinUrl: "https://www.linkedin.com/in/naia-albert/",
          }),
          member("Annika Bartucz", "Member", "annika-bartucz", {
            linkedinUrl: "https://www.linkedin.com/in/annika-bartucz/",
          }),
          member("Alexandra DaSilva", "Member", "alexandra-dasilva"),
          member("Jae-hyeok Moon", "Member", "jae-hyeok-moon"),
          member("Jack Thompson", "Member", "jack-thompson", {
            linkedinUrl: "https://www.linkedin.com/in/jacktlab/",
          }),
        ],
      },
    ],
  },
  {
    eyebrow: "Regional competition",
    title: "NJ High School Ethics Bowl",
    description: "The organizers of the New Jersey Regional High School Ethics Bowl at Princeton.",
    members: [
      member("Raye Ploeger", "Co-director", "raye-ploeger", {
        affiliation: "PhD student in Philosophy at UNC Chapel Hill; Visiting Scholar at Princeton",
      }),
      member("Michael Iofin", "Co-director", "michael-iofin"),
    ],
  },
  {
    eyebrow: "Competition",
    title: "Ethics Olympiad",
    members: [
      member("Tenzin Namgyal", "Coach", "tenzin-namgyal", {
        cvUrl: TENZIN_CV_URL,
      }),
      member("Alexandra Oprea", "Consultant", "alexandra-oprea", {
        facultyPageUrl:
          "https://www.buffalo.edu/cas/philosophy/faculty/faculty_directory/oprea.html",
      }),
    ],
  },
  {
    eyebrow: "Publication",
    title: "Telos Magazine",
    members: [
      member("Oliver Yukica", "Chief Interview Editor", "oliver-yukica", {
        linkedinUrl: "https://www.linkedin.com/in/oliver-yukica-98a7852a1/",
      }),
      member("Sabrina Wang", "Print Manager", "sabrina-wang", {
        linkedinUrl: "https://www.linkedin.com/in/sabrina-wang",
      }),
    ],
  },
];
