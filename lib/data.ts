export const SITE = {
  name: "Jackie Longo",
  shortName: "JL",
  role: "Journalist · Editor · Communications",
  location: "New York / Remote",
  email: "hello@writtenbyjackie.com",
  tagline:
    "Words that move rooms, decisions, and headlines.",
  bio: "Award-winning journalist and communications professional with 15+ years producing high-quality content, managing editorial teams, and shaping the way newsrooms and executives speak to the world.",
  portrait: "/jackie.png",
  socials: [
    { label: "LinkedIn", href: "https://linkedin.com/in/jackie-longo-933255212" },
    { label: "Sporting News", href: "https://www.sportingnews.com/us/author/jackie-longo" },
    { label: "Consumer Affairs", href: "https://www.consumeraffairs.com/about/staff/jackie-longo/" },
  ],
};

export const NAV = [
  { label: "About", href: "#story" },
  { label: "Work", href: "#work" },
  { label: "Writing", href: "#writing" },
  { label: "Services", href: "#services" },
  { label: "Career", href: "#career" },
  { label: "Contact", href: "#contact" },
];

export type Project = {
  id: string;
  title: string;
  outlet: string;
  year: string;
  category: string;
  description: string;
  cover: string;
  href: string;
};

export const PROJECTS: Project[] = [
  {
    id: "p-01",
    title: "The Quiet Power of Slow News",
    outlet: "The Sporting News",
    year: "2025",
    category: "Feature",
    description:
      "An editorial exploring why audiences are abandoning algorithmic feeds for hand-curated newsletters — and what newsrooms can learn from their living rooms.",
    cover:
      "https://images.unsplash.com/photo-1495020689067-958852a7765e?w=1400&q=80&auto=format&fit=crop",
    href: "#",
  },
  {
    id: "p-02",
    title: "Field Notes from a Burning Newsroom",
    outlet: "The U.S. Sun",
    year: "2024",
    category: "Investigation",
    description:
      "A six-month investigation into how five legacy newsrooms reinvented their editorial voice — interviews with 38 editors and the readers who stayed.",
    cover:
      "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1400&q=80&auto=format&fit=crop",
    href: "#",
  },
  {
    id: "p-03",
    title: "Letters to a Younger Editor",
    outlet: "Substack",
    year: "2024",
    category: "Column",
    description:
      "A weekly correspondence with new editors — part memoir, part toolkit. Now read by 12,000+ working writers across 40 countries.",
    cover:
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=1400&q=80&auto=format&fit=crop",
    href: "#",
  },
  {
    id: "p-04",
    title: "The Last Honest Restaurant Critic",
    outlet: "Travel + Leisure",
    year: "2023",
    category: "Profile",
    description:
      "A wandering profile of one of the last working anonymous critics — written across Lisbon, Lyon, Mexico City, and a 24-hour diner in Queens.",
    cover:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1400&q=80&auto=format&fit=crop",
    href: "#",
  },
];

export type WritingPiece = {
  id: string;
  title: string;
  outlet: string;
  date: string;
  kicker: string;
  excerpt: string;
  href: string;
};

export const WRITING: WritingPiece[] = [
  {
    id: "w-01",
    title: "What We Lost When We Stopped Writing Endings",
    outlet: "The Sporting News",
    date: "Mar 2026",
    kicker: "Essay",
    excerpt:
      "On the disappearance of the closing paragraph in the age of the infinite scroll — and why the last line still matters.",
    href: "#",
  },
  {
    id: "w-02",
    title: "Inside the Quiet Renaissance of the Print Magazine",
    outlet: "Consumer Affairs",
    date: "Jan 2026",
    kicker: "Reportage",
    excerpt:
      "Independent publishers are shipping print again — slower, heavier, more expensive, and somehow more loved than ever.",
    href: "#",
  },
  {
    id: "w-03",
    title: "The Athlete Who Wouldn\u2019t Be Interviewed",
    outlet: "Sporting News",
    date: "Nov 2025",
    kicker: "Profile",
    excerpt:
      "Six months of silence, three cancelled flights, and the conversation that finally happened in a parking lot in Cleveland.",
    href: "#",
  },
  {
    id: "w-04",
    title: "Why Newsletters Are the New Newsroom",
    outlet: "MSN Syndicate",
    date: "Sep 2025",
    kicker: "Analysis",
    excerpt:
      "On the inbox as the most intimate distribution channel left in modern media — and the editors quietly rebuilding their careers there.",
    href: "#",
  },
  {
    id: "w-05",
    title: "A Year of Reading One Book a Week",
    outlet: "Personal",
    date: "Jul 2025",
    kicker: "Column",
    excerpt:
      "52 books, 14 cities, three abandoned drafts, and one quiet conclusion about what storytelling is actually for.",
    href: "#",
  },
  {
    id: "w-06",
    title: "Why Long-form Still Wins in 2026",
    outlet: "Independent",
    date: "May 2026",
    kicker: "Essay",
    excerpt:
      "Short-form trained the audience to be impatient. Long-form is quietly building the audience that pays.",
    href: "#",
  },
];

export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  role: string;
  org: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t-01",
    quote:
      "Jackie writes the way the best editors think — with restraint, taste, and a quiet refusal to be ordinary.",
    name: "M. Avila",
    role: "Editor-in-Chief",
    org: "Sporting News",
  },
  {
    id: "t-02",
    quote:
      "She turned a 400-word brief into a piece our CEO now opens every keynote with. That is rare. That is craft.",
    name: "D. Park",
    role: "Head of Communications",
    org: "Fortune 100",
  },
  {
    id: "t-03",
    quote:
      "Working with Jackie feels less like hiring a writer and more like commissioning a portrait — of you, of the company, of the moment.",
    name: "S. Hollis",
    role: "Founder",
    org: "Independent Magazine",
  },
];

export type Service = {
  id: string;
  number: string;
  title: string;
  blurb: string;
  deliverables: string[];
};

export const SERVICES: Service[] = [
  {
    id: "s-01",
    number: "01",
    title: "Long-form & Feature Writing",
    blurb:
      "Essays, profiles, and reportage that earn the reader's attention paragraph by paragraph.",
    deliverables: ["Magazine features", "Profiles", "Investigations"],
  },
  {
    id: "s-02",
    number: "02",
    title: "Editorial Strategy",
    blurb:
      "Voice, structure, and calendar. The unglamorous architecture behind publications that actually publish.",
    deliverables: ["Brand voice", "Style guides", "Content roadmaps"],
  },
  {
    id: "s-03",
    number: "03",
    title: "Executive Communications",
    blurb:
      "Keynotes, op-eds, shareholder letters, and the quiet emails that decide quarters.",
    deliverables: ["Ghostwriting", "Keynote scripting", "Statements"],
  },
  {
    id: "s-04",
    number: "04",
    title: "Newsroom Consulting",
    blurb:
      "Workflows, audience strategy, and editorial culture for teams that want to ship better, not just more.",
    deliverables: ["Audits", "Workshops", "Coaching"],
  },
];

export type CareerEntry = {
  id: string;
  year: string;
  role: string;
  org: string;
  location: string;
  copy: string;
};

export const CAREER: CareerEntry[] = [
  {
    id: "c-01",
    year: "2024 — Now",
    role: "Sports & Lifestyle Editor",
    org: "The Sporting News",
    location: "New York",
    copy:
      "Defining editorial voice across original reporting, entertainment-driven features, and a 14-person writing team.",
  },
  {
    id: "c-02",
    year: "2021 — 2024",
    role: "Senior Writer / Editor",
    org: "The U.S. Sun",
    location: "Remote",
    copy:
      "Led breaking news and entertainment desks. Built workflows that doubled time-on-page across a portfolio of 30+ writers.",
  },
  {
    id: "c-03",
    year: "2018 — 2021",
    role: "Lifestyle Correspondent",
    org: "Travel + Leisure",
    location: "Global",
    copy:
      "Filed reportage and profiles from 17 countries. Twice nominated for the Lowell Thomas Travel Journalism Award.",
  },
  {
    id: "c-04",
    year: "2014 — 2018",
    role: "Staff Writer",
    org: "Consumer Affairs",
    location: "New York",
    copy:
      "Consumer investigations and explainers; syndicated across Yahoo News, Apple News, MSN, and Stacker.",
  },
  {
    id: "c-05",
    year: "2010 — 2014",
    role: "Reporter & Communications Lead",
    org: "Regional Press",
    location: "East Coast",
    copy:
      "Began on a city desk. Learned to listen first, write second, and to file before the coffee cooled.",
  },
];

export const STATS = [
  { value: "15", suffix: "+", label: "Years writing" },
  { value: "1.2K", suffix: "+", label: "Bylines published" },
  { value: "40", suffix: "M", label: "Readers reached" },
  { value: "9", suffix: "", label: "Industry awards" },
];

export const PRESS_LOGOS = [
  "The Sporting News",
  "Consumer Affairs",
  "Travel + Leisure",
  "The U.S. Sun",
  "Yahoo News",
  "MSN",
  "Apple News",
  "Stacker",
];
