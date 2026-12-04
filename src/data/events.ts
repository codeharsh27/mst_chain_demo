export interface EventOutcome {
  heading: string;
  body: string;
}

export interface MstEvent {
  slug: string;
  track: "college" | "corporate";
  category: string;
  status: "Past" | "Upcoming";
  date: string;
  location: string;
  title: string;
  summary: string;
  about: string;
  outcomes: EventOutcome[];
  externalUrl: string;
  externalCtaLabel: string;
  accent: "crimson" | "obsidian" | "slate" | "amber";
}

export const MST_EVENTS: MstEvent[] = [
  {
    slug: "campusverse-ddu",
    track: "college",
    category: "Colleges & Universities",
    status: "Past",
    date: "Dec 1, 2025",
    location: "Nadiad, Gujarat",
    title:
      "CampusVerse (DDU Edition): Dharmsinh Desai University, Nadiad, Gujarat",
    summary:
      "Held on 12th December, the DDU Edition of CampusVerse brought blockchain concepts off the slides and onto the blackboard at Dharmsinh Desai University in Nadiad, Gujarat — a session built around curiosity, discussion, and hands-on learning rather than a straight lecture format.",
    about:
      "Held on 12th December, the DDU Edition of CampusVerse brought blockchain concepts off the slides and onto the blackboard at Dharmsinh Desai University in Nadiad, Gujarat — a session built around curiosity, discussion, and hands-on learning rather than a straight lecture format.",
    outcomes: [
      {
        heading: "HANDS-ON BLACKBOARD LEARNING",
        body: "Students explored core Layer-1 blockchain mechanics, EVM smart contracts, and real-world decentralized applications through interactive blackboard problem solving.",
      },
      {
        heading: "CURIOSITY-DRIVEN BUILDER ONBOARDING",
        body: "Built around open Q&A and live technical discussions, empowering university developers to experiment with MST Testnet tools and developer grants.",
      },
    ],
    externalUrl: "https://mstblockchain.com/college-events/ddu",
    externalCtaLabel: "Explore More College Events",
    accent: "crimson",
  },
  {
    slug: "token2049-singapore",
    track: "corporate",
    category: "TOKEN2049 Singapore",
    status: "Past",
    date: "Oct 7, 2026",
    location: "Marina Bay Sands, Singapore",
    title:
      "TOKEN2049 Singapore: Web3 Innovation, Global Collaboration & Industry Connect",
    summary:
      "TOKEN2049 Singapore 2026, held on 7–8 October at Marina Bay Sands, ranked among the biggest crypto and Web3 gatherings globally.",
    about:
      "TOKEN2049 Singapore 2026, held on 7–8 October at Marina Bay Sands, ranked among the biggest crypto and Web3 conferences globally — connecting MST Blockchain with founders, institutional infrastructure partners, and ecosystem builders from around the world.",
    outcomes: [
      {
        heading: "GLOBAL ECOSYSTEM COLLABORATION",
        body: "Connected MST Layer-1 infrastructure with international Web3 founders, institutional partners, and developer tooling teams across Asia and beyond.",
      },
      {
        heading: "ENTERPRISE & LAYER-1 SHOWCASE",
        body: "Highlighted MST Blockchain's high-throughput EVM architecture, ChainPay, and ProofEasy enterprise adoption on one of Web3's largest global stages.",
      },
    ],
    externalUrl: "https://mstblockchain.com/corporate-events/token2049-singapore",
    externalCtaLabel: "Explore More Corporate Events",
    accent: "crimson",
  },
  {
    slug: "unchain-2026",
    track: "corporate",
    category: "Developer Conference",
    status: "Past",
    date: "Sunday, March 1, 2026",
    location: "Bangalore, Karnataka",
    title: "Unchained Summit: Connecting Web3 Builders",
    summary:
      "Unchained Summit brought together visionary builders, protocol leaders, investors, and ecosystem partners to explore the future of blockchain technology.",
    about:
      "Unchained Summit brought together visionary builders, protocol leaders, investors, and ecosystem partners to explore the future of blockchain technology. The summit served as a melting pot of ideas, technical keynotes, and strategic panels, pushing the boundaries of decentralization.",
    outcomes: [
      {
        heading: "INNOVATION SHOWCASE & ECOSYSTEM COLLABORATION",
        body: "The Unchained Summit served as a dynamic platform for showcasing cutting-edge blockchain innovations, breakthrough Web3 solutions, and emerging decentralized technologies. Industry-leading projects, startups, and ecosystem partners demonstrated real-world applications while fostering strategic collaborations among developers, enterprises, investors, and community leaders. These interactions accelerated knowledge sharing, partnership opportunities, and the collective growth of the decentralized ecosystem.",
      },
      {
        heading: "VISIONARY TALKS & FUTURE PERSPECTIVES",
        body: "Industry experts, founders, and thought leaders shared insights on emerging trends in Web3, decentralized governance, digital assets, and blockchain adoption. Discussions focused on the future of scalable infrastructure, interoperability, and the role of decentralized technologies in driving global transformation.",
      },
    ],
    externalUrl: "https://mstblockchain.com/corporate-events/unchain-2026",
    externalCtaLabel: "Explore More Corporate Events",
    accent: "obsidian",
  },
  {
    slug: "ignite-2026",
    track: "corporate",
    category: "Ecosystem Summit",
    status: "Past",
    date: "Jan 1, 2026",
    location: "Mahabaleshwar, Maharashtra",
    title: "Ignite 2026: Mahabaleshwar Summit",
    summary:
      "Ignite 2026 served as a pivotal strategic gathering focused on the technical evolution and operational scale of MST Blockchain.",
    about:
      "Ignite 2026 served as a pivotal strategic gathering in Mahabaleshwar, Maharashtra focused on the technical evolution, validator operations, and ecosystem roadmap of MST Blockchain for real-world scale.",
    outcomes: [
      {
        heading: "PROTOCOL EVOLUTION & ROADMAP ALIGNMENT",
        body: "Core engineering and leadership teams aligned on 2026 Layer-1 throughput, developer tooling, and institutional deployment milestones.",
      },
      {
        heading: "ECOSYSTEM & VALIDATOR COORDINATION",
        body: "Strengthened operational readiness across ecosystem products, community initiatives, and validator partners.",
      },
    ],
    externalUrl: "https://mstblockchain.com/corporate-events/ignite-2026",
    externalCtaLabel: "Explore More Corporate Events",
    accent: "slate",
  },
  {
    slug: "smart-tech-asia",
    track: "corporate",
    category: "Tech Exhibition",
    status: "Past",
    date: "Oct 1, 2025",
    location: "Mumbai, India",
    title: "Smart Tech Asia: TECHNOLOGY, INNOVATION & INDUSTRY CONNECT",
    summary:
      "Smart Tech Asia brought together technology innovators, industry leaders, solution providers, and enterprise decision-makers to explore the latest advancements in smart technologies, digital transformation, and emerging innovations.",
    about:
      "Smart Tech Asia brought together technology innovators, industry leaders, solution providers, and enterprise decision-makers to explore the latest advancements in smart technologies, digital transformation, and emerging innovations. The event provided a collaborative platform for networking, knowledge exchange, and discovering solutions driving the future of intelligent industries.",
    outcomes: [
      {
        heading: "TECHNOLOGY, INNOVATION & INDUSTRY CONNECT",
        body: "Enterprise architects and solution providers explored practical Layer-1 blockchain adoption for payments, verifiable credentials, and digital transformation.",
      },
      {
        heading: "COLLABORATIVE ENTERPRISE NETWORKING",
        body: "Fostered direct partnerships between technology innovators and industry decision-makers building intelligent industrial systems.",
      },
    ],
    externalUrl: "https://mstblockchain.com/corporate-events/smart-tech-asia",
    externalCtaLabel: "Explore More Corporate Events",
    accent: "amber",
  },
];

export const COLLEGE_EVENTS = MST_EVENTS.filter((e) => e.track === "college");
export const CORPORATE_EVENTS = MST_EVENTS.filter(
  (e) => e.track === "corporate",
);

export function getEventBySlug(slug: string): MstEvent | undefined {
  return MST_EVENTS.find((e) => e.slug === slug);
}
