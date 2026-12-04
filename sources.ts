export type Region = "IT" | "EU" | "GLOBAL";

export interface Source {
  id: string;
  name: string;
  slug: string;
  rssUrl: string;
  trustScore: number;
  region: Region;
  category: string[];
  color: string;
}

export const SOURCES: Source[] = [
  // Italian
  {
    id: "hwupgrade",
    name: "HWUpgrade",
    slug: "hwupgrade",
    rssUrl: "https://feeds.hwupgrade.it/rss_hwup.xml",
    trustScore: 92,
    region: "IT",
    category: ["Hardware", "Tech"],
    color: "#3B82F6",
  },
  {
    id: "punto-informatico",
    name: "Punto Informatico",
    slug: "punto-informatico",
    rssUrl: "https://www.punto-informatico.it/feed/",
    trustScore: 90,
    region: "IT",
    category: ["Tech", "Software"],
    color: "#8B5CF6",
  },
  {
    id: "hdblog",
    name: "HDblog",
    slug: "hdblog",
    rssUrl: "https://www.hdblog.it/feed/",
    trustScore: 88,
    region: "IT",
    category: ["Mobile", "Hardware"],
    color: "#F59E0B",
  },
  {
    id: "tomshw",
    name: "Tom's Hardware Italia",
    slug: "tomshw",
    rssUrl: "https://www.tomshw.it/rss",
    trustScore: 91,
    region: "IT",
    category: ["Hardware", "Tech"],
    color: "#EF4444",
  },
  {
    id: "dday",
    name: "DDay.it",
    slug: "dday",
    rssUrl: "https://www.dday.it/rss",
    trustScore: 93,
    region: "IT",
    category: ["Tech", "Consumer"],
    color: "#10B981",
  },
  {
    id: "wired-it",
    name: "Wired Italia",
    slug: "wired-it",
    rssUrl: "https://www.wired.it/feed/rss",
    trustScore: 94,
    region: "IT",
    category: ["Tech", "Culture"],
    color: "#000000",
  },

  // European / Global
  {
    id: "ars-technica",
    name: "Ars Technica",
    slug: "ars-technica",
    rssUrl: "https://arstechnica.com/feed/",
    trustScore: 96,
    region: "GLOBAL",
    category: ["Tech", "Science", "Policy"],
    color: "#FF4E00",
  },
  {
    id: "the-verge",
    name: "The Verge",
    slug: "the-verge",
    rssUrl: "https://www.theverge.com/rss/index.xml",
    trustScore: 93,
    region: "GLOBAL",
    category: ["Tech", "Culture"],
    color: "#EC4899",
  },
  {
    id: "techcrunch",
    name: "TechCrunch",
    slug: "techcrunch",
    rssUrl: "https://techcrunch.com/feed/",
    trustScore: 91,
    region: "GLOBAL",
    category: ["Startups", "AI"],
    color: "#0EA5E9",
  },
  {
    id: "the-register",
    name: "The Register",
    slug: "the-register",
    rssUrl: "https://www.theregister.com/headlines.atom",
    trustScore: 94,
    region: "EU",
    category: ["Enterprise", "Security"],
    color: "#F97316",
  },
  {
    id: "bleepingcomputer",
    name: "BleepingComputer",
    slug: "bleepingcomputer",
    rssUrl: "https://www.bleepingcomputer.com/feed/",
    trustScore: 95,
    region: "GLOBAL",
    category: ["Cybersecurity"],
    color: "#EF4444",
  },
  {
    id: "hacker-news",
    name: "Hacker News",
    slug: "hacker-news",
    rssUrl: "https://hnrss.org/frontpage",
    trustScore: 89,
    region: "GLOBAL",
    category: ["Dev", "Startups"],
    color: "#F97316",
  },
];
