export interface NewsItem {
  id: string;
  title: string;
  titleIt?: string;
  link: string;
  summary?: string;
  summaryPoints?: string[];
  publishedAt: string;
  sourceId: string;
  sourceName: string;
  region: "IT" | "EU" | "GLOBAL";
  trustScore: number;
  category: string[];
  relatedSources?: number;
  isBreaking?: boolean;
  isVerified?: boolean;
}
