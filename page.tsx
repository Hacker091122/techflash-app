import { Sidebar } from "@/components/layout/Sidebar";
import { RightPanel } from "@/components/layout/RightPanel";
import { NewsCard } from "@/components/news/NewsCard";
import { fetchAllNews } from "@/lib/fetch-news";
import { Search, RefreshCw, Bell } from "lucide-react";

// Revalidate every 5 minutes so news stay fresh
export const revalidate = 300;

export default async function HomePage() {
  let news: Awaited<ReturnType<typeof fetchAllNews>> = [];
  let error: string | null = null;

  try {
    news = await fetchAllNews();
  } catch (e) {
    console.error("Failed to load news:", e);
    error = "Impossibile caricare le notizie in questo momento.";
  }

  const breaking = news.filter((n) => n.isBreaking);
  const rest = news.filter((n) => !n.isBreaking);

  return (
    <div className="flex min-h-screen">
      {/* Left Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="flex-1 min-w-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-20 border-b border-border bg-background/80 backdrop-blur-md">
          <div className="flex items-center justify-between gap-4 px-4 py-3 lg:px-6">
            <div className="flex items-center gap-3 lg:hidden">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <span className="text-sm font-bold text-white">TF</span>
              </div>
              <span className="font-semibold text-white">TechFlash</span>
            </div>

            {/* Search */}
            <div className="relative flex-1 max-w-xl">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                type="search"
                placeholder="Cerca notizie, CVE, aziende, tecnologie..."
                className="w-full rounded-lg border border-border bg-surface py-2 pl-10 pr-4 text-sm text-white placeholder:text-muted focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>

            <div className="flex items-center gap-2">
              <button className="rounded-lg p-2 text-muted hover:bg-white/5 hover:text-white transition-colors">
                <RefreshCw className="h-4 w-4" />
              </button>
              <button className="rounded-lg p-2 text-muted hover:bg-white/5 hover:text-white transition-colors">
                <Bell className="h-4 w-4" />
              </button>
            </div>
          </div>
        </header>

        {/* Feed */}
        <div className="px-4 py-5 lg:px-6 max-w-3xl mx-auto">
          {error && (
            <div className="mb-6 rounded-lg border border-accent-cyber/30 bg-accent-cyber/10 p-4 text-sm text-accent-cyber">
              {error}
            </div>
          )}

          {news.length === 0 && !error && (
            <div className="py-20 text-center text-muted">
              Caricamento notizie in corso...
            </div>
          )}

          {/* Breaking section */}
          {breaking.length > 0 && (
            <section className="mb-8">
              <div className="mb-3 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-accent-cyber animate-pulse" />
                <h2 className="text-sm font-semibold uppercase tracking-wider text-accent-cyber">
                  Ultime & in evidenza
                </h2>
              </div>
              <div className="space-y-3">
                {breaking.map((item) => (
                  <NewsCard key={item.id} item={item} />
                ))}
              </div>
            </section>
          )}

          {/* Regular feed */}
          {rest.length > 0 && (
            <section>
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-sm font-semibold uppercase tracking-wider text-muted">
                  Tutte le notizie
                </h2>
                <span className="text-xs text-muted">
                  Aggiornato automaticamente ogni 5 minuti
                </span>
              </div>
              <div className="space-y-3">
                {rest.map((item) => (
                  <NewsCard key={item.id} item={item} />
                ))}
              </div>
            </section>
          )}

          {/* Footer info */}
          <div className="mt-10 border-t border-border pt-6 text-center text-xs text-muted">
            <p>
              Fonti: HWUpgrade · Punto Informatico · HDblog · Tom’s Hardware · DDay · 
              Ars Technica · The Verge · TechCrunch · BleepingComputer · The Register e altre
            </p>
            <p className="mt-1">
              Ogni notizia porta direttamente all’articolo originale
            </p>
          </div>
        </div>
      </main>

      {/* Right Panel */}
      <RightPanel />
    </div>
  );
}
