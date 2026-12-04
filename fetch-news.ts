import Parser from "rss-parser";
import { SOURCES, Source } from "./sources";
import { NewsItem } from "@/types/news";

const parser = new Parser({
  timeout: 8000,
  headers: {
    "User-Agent": "TechFlash/4.0 (News Aggregator)",
    Accept: "application/rss+xml, application/xml, text/xml, */*",
  },
});

function cleanText(text?: string): string {
  if (!text) return "";
  return text
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function createSummaryPoints(content: string, title: string): string[] {
  const text = cleanText(content || title);
  if (!text || text.length < 40) {
    return [title];
  }

  // Split into sentences roughly
  const sentences = text
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 30 && s.length < 180);

  if (sentences.length >= 3) {
    return sentences.slice(0, 3);
  }

  // Fallback: take first ~280 chars and split
  const short = text.slice(0, 320);
  return [short + (text.length > 320 ? "…" : "")];
}

async function fetchOneSource(source: Source): Promise<NewsItem[]> {
  try {
    const feed = await parser.parseURL(source.rssUrl);
    const items = (feed.items || []).slice(0, 8); // max 8 per source

    return items
      .filter((item) => item.title && item.link)
      .map((item, index) => {
        const title = cleanText(item.title);
        const content = item.contentSnippet || item.content || item.summary || "";
        const published = item.isoDate || item.pubDate || new Date().toISOString();

        return {
          id: `${source.id}-${Buffer.from(item.link || title).toString("base64").slice(0, 16)}-${index}`,
          title,
          titleIt: title, // for now same; later AI translation
          link: item.link!,
          summary: cleanText(content).slice(0, 280),
          summaryPoints: createSummaryPoints(content, title),
          publishedAt: new Date(published).toISOString(),
          sourceId: source.id,
          sourceName: source.name,
          region: source.region,
          trustScore: source.trustScore,
          category: source.category,
          relatedSources: 1,
          isBreaking: false,
          isVerified: source.trustScore >= 93,
        } as NewsItem;
      });
  } catch (err) {
    console.error(`[TechFlash] Failed to fetch ${source.name}:`, err);
    return [];
  }
}

export async function fetchAllNews(): Promise<NewsItem[]> {
  // Fetch all sources in parallel (with limit to avoid overload)
  const results = await Promise.allSettled(
    SOURCES.map((source) => fetchOneSource(source))
  );

  const allItems: NewsItem[] = [];

  for (const result of results) {
    if (result.status === "fulfilled") {
      allItems.push(...result.value);
    }
  }

  // Sort by date (newest first)
  allItems.sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );

  // Simple deduplication by similar title (first 50 chars)
  const seen = new Set<string>();
  const unique: NewsItem[] = [];

  for (const item of allItems) {
    const key = item.title.toLowerCase().slice(0, 55);
    if (!seen.has(key)) {
      seen.add(key);
      unique.push(item);
    }
  }

  // Mark the first 2 as "breaking" for visual emphasis
  if (unique.length > 0) {
    unique[0].isBreaking = true;
    if (unique.length > 1) unique[1].isBreaking = true;
  }

  return unique.slice(0, 40); // return top 40
}
