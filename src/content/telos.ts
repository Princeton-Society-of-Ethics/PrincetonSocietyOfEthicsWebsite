/**
 * Telos magazine (/telos): the current issue, its table of contents, and the
 * subjects the magazine covers. When a new issue comes out, add its PDF under
 * /public/documents, its cover under /public/images/telos, and update `currentIssue`.
 */

export interface TelosArticle {
  title: string;
  author: string;
  /** Page number as printed in the issue's table of contents. */
  page: number;
}

export interface TelosIssue {
  edition: string;
  pdfUrl: string;
  coverSrc: string;
  /**
   * Printed page numbers are one less than the PDF's own page numbers (the
   * cover is PDF page 1, printed page 1 is PDF page 2).
   */
  pdfPageOffset: number;
  /** Opening line of the Letter from the Editor, used as the page's pull quote. */
  editorsLetterLead: string;
  articles: TelosArticle[];
}

export const currentIssue: TelosIssue = {
  edition: "2025–26 Edition",
  pdfUrl: "/documents/telos-issue-1.pdf",
  coverSrc: "/images/telos/issue-1-cover.jpg",
  pdfPageOffset: 1,
  editorsLetterLead: "We are missing an important conversation.",
  articles: [
    {
      title: "Patriotism: A Collective Affinity and Responsibility",
      author: "Eunice Chon",
      page: 4,
    },
    {
      title: "Why Death Is Bad, Expanding the Deprivation Account",
      author: "Cristian Diaz",
      page: 8,
    },
    {
      title: "The Rhythm of Responsibility: The Ethics of Feeling",
      author: "Pierre du Plessis",
      page: 11,
    },
    { title: "On the Case for a Service Career", author: "Joel Ibabao", page: 13 },
    { title: "Shaping Society, or Shaped by Society?", author: "Grace Im", page: 18 },
    { title: "Political Absurdity in Our Times", author: "Noah James Kubiak", page: 21 },
    { title: "The Genocide of the Backyard Rats", author: "Abraham Lafaye-Torres", page: 24 },
    {
      title: "The Price of Aspiration: On Selling My Soul (Or Saving It) in Finance",
      author: "Adam Moussa",
      page: 27,
    },
    { title: "Is Moral Thinking Enough?", author: "Hanna Partovi", page: 30 },
    { title: "Am I an Industrial Machine?", author: "Riptiva Roy", page: 32 },
    {
      title: "We Built Machines to Speak. Now We Must Teach Them to Speak Responsibly.",
      author: "Melissa Sartain",
      page: 35,
    },
    { title: "Are Children People?", author: "Maximilian Settembre", page: 38 },
  ],
};

/** Link that opens the issue's PDF at an article's first page. */
export function articleHref(issue: TelosIssue, article: TelosArticle): string {
  return `${issue.pdfUrl}#page=${article.page + issue.pdfPageOffset}`;
}

/** The subjects Telos covers, shown as the magazine's "departments". */
export const telosSubjects = [
  "Public Policy",
  "Emerging Technologies",
  "Culture",
  "Personal Identity",
  "Relationships",
];

/** Faculty advisers, each linked to their own page. */
export const telosAdvisers = [
  { name: "Peter Singer", href: "https://www.petersinger.info/" },
  { name: "Gideon Rosen", href: "https://grosen.scholar.princeton.edu/" },
  { name: "Lara Buchak", href: "https://philosophy.princeton.edu/people/lara-buchak" },
  { name: "Sarah McGrath", href: "https://philosophy.princeton.edu/people/sarah-mcgrath" },
];
