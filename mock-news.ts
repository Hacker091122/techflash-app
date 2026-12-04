import { NewsItem } from "@/types/news";

// Dati di esempio con link diretti agli articoli (non alle homepage).
// In produzione verranno sostituiti dai feed RSS reali.

export const MOCK_NEWS: NewsItem[] = [
  {
    id: "1",
    title: "Qualcomm annuncia Snapdragon 8 Elite Gen 6: prestazioni AI raddoppiate",
    titleIt: "Qualcomm annuncia Snapdragon 8 Elite Gen 6: prestazioni AI raddoppiate",
    link: "https://www.hwupgrade.it/news/mobile/qualcomm-snapdragon-8-elite-gen-6-prestazioni-ai-raddoppiate_128901.html",
    summary: "Il nuovo SoC di punta di Qualcomm promette un salto generazionale nelle capacità di intelligenza artificiale on-device.",
    summaryPoints: [
      "NPU con il doppio delle prestazioni rispetto alla generazione precedente",
      "Supporto nativo per modelli AI fino a 70B parametri in locale",
      "Disponibilità commerciale prevista per il primo trimestre 2027"
    ],
    publishedAt: new Date(Date.now() - 1000 * 60 * 25).toISOString(),
    sourceId: "hwupgrade",
    sourceName: "HWUpgrade",
    region: "IT",
    trustScore: 92,
    category: ["Hardware", "AI", "Mobile"],
    relatedSources: 4,
    isBreaking: true,
    isVerified: true,
  },
  {
    id: "2",
    title: "Anthropic rilascia Claude 4.5: nuovo standard per il coding e il ragionamento",
    link: "https://arstechnica.com/ai/2026/11/anthropic-releases-claude-4-5-new-coding-and-reasoning-benchmarks/",
    summary: "Il modello più recente di Anthropic stabilisce nuovi benchmark su SWE-bench e GPQA.",
    summaryPoints: [
      "Miglioramenti significativi nel coding agentico",
      "Contesto esteso fino a 1 milione di token",
      "Disponibile da subito su API e Claude.ai"
    ],
    publishedAt: new Date(Date.now() - 1000 * 60 * 55).toISOString(),
    sourceId: "ars-technica",
    sourceName: "Ars Technica",
    region: "GLOBAL",
    trustScore: 96,
    category: ["AI"],
    relatedSources: 6,
    isVerified: true,
  },
  {
    id: "3",
    title: "Nuova vulnerabilità critica in Windows: Microsoft rilascia patch di emergenza",
    link: "https://www.bleepingcomputer.com/news/security/microsoft-releases-emergency-patch-for-critical-windows-zero-day/",
    summary: "Una zero-day attivamente sfruttata permette l'esecuzione di codice remoto.",
    summaryPoints: [
      "CVE-2026-XXXX classificata come Critical (CVSS 9.8)",
      "Attacchi già osservati in the wild",
      "Patch disponibile per Windows 10, 11 e Server"
    ],
    publishedAt: new Date(Date.now() - 1000 * 60 * 90).toISOString(),
    sourceId: "bleepingcomputer",
    sourceName: "BleepingComputer",
    region: "GLOBAL",
    trustScore: 95,
    category: ["Cybersecurity"],
    relatedSources: 5,
    isBreaking: true,
    isVerified: true,
  },
  {
    id: "4",
    title: "Apple prepara MacBook con chip M5: prime indiscrezioni sulle prestazioni",
    link: "https://www.hdblog.it/apple/apple-macbook-chip-m5-prime-indiscrezioni-prestazioni_102345.html",
    summary: "Secondo fonti interne, il passaggio a M5 porterà un incremento del 40% nelle prestazioni GPU.",
    summaryPoints: [
      "Processo produttivo a 2nm",
      "Focus su Neural Engine potenziato",
      "Lancio atteso per fine 2026 / inizio 2027"
    ],
    publishedAt: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
    sourceId: "hdblog",
    sourceName: "HDblog",
    region: "IT",
    trustScore: 88,
    category: ["Hardware", "Apple"],
    relatedSources: 3,
  },
  {
    id: "5",
    title: "L'UE approva nuove regole sull'AI Act: cosa cambia per le aziende tech",
    link: "https://www.dday.it/redazione/51234/ue-approva-nuove-regole-ai-act-cosa-cambia-aziende-tech",
    summary: "Il Parlamento europeo ha dato il via libera definitiva alle linee guida operative.",
    summaryPoints: [
      "Obblighi di trasparenza rafforzati per i modelli foundation",
      "Sanzioni fino al 7% del fatturato globale",
      "Periodo di adeguamento di 12 mesi"
    ],
    publishedAt: new Date(Date.now() - 1000 * 60 * 180).toISOString(),
    sourceId: "dday",
    sourceName: "DDay.it",
    region: "IT",
    trustScore: 93,
    category: ["Normative", "AI"],
    relatedSources: 4,
    isVerified: true,
  },
  {
    id: "6",
    title: "GitHub Copilot Workspace diventa disponibile per tutti gli utenti Pro",
    link: "https://techcrunch.com/2026/11/github-copilot-workspace-now-available-all-pro-users/",
    summary: "Microsoft apre a tutti gli abbonati Pro la funzionalità di coding agentico.",
    summaryPoints: [
      "Supporto multi-file e multi-repository",
      "Integrazione nativa con Issues e Pull Request",
      "Pricing invariato per gli abbonati esistenti"
    ],
    publishedAt: new Date(Date.now() - 1000 * 60 * 240).toISOString(),
    sourceId: "techcrunch",
    sourceName: "TechCrunch",
    region: "GLOBAL",
    trustScore: 91,
    category: ["Dev", "AI"],
    relatedSources: 2,
  },
  {
    id: "7",
    title: "ENISA pubblica il report annuale sulle minacce cyber in Europa",
    link: "https://www.theregister.com/2026/11/enisa-annual-threat-landscape-report-europe/",
    summary: "Il rapporto evidenzia un aumento del 35% degli attacchi ransomware verso la PA.",
    summaryPoints: [
      "Settore sanitario e energia i più colpiti",
      "Raccomandazioni aggiornate per gli Stati membri",
      "Focus su supply chain attacks"
    ],
    publishedAt: new Date(Date.now() - 1000 * 60 * 300).toISOString(),
    sourceId: "the-register",
    sourceName: "The Register",
    region: "EU",
    trustScore: 94,
    category: ["Cybersecurity", "EU"],
    relatedSources: 3,
    isVerified: true,
  },
  {
    id: "8",
    title: "Samsung Galaxy S26 Ultra: leak delle specifiche complete",
    link: "https://www.tomshw.it/smartphone/samsung-galaxy-s26-ultra-leak-specifiche-complete-2026",
    summary: "Processore Exynos 2600, 16GB di RAM e batteria da 5500 mAh secondo i documenti interni.",
    summaryPoints: [
      "Display LTPO 2.0 a 1-120Hz",
      "Fotocamera principale da 200MP",
      "Rilascio previsto per febbraio 2027"
    ],
    publishedAt: new Date(Date.now() - 1000 * 60 * 360).toISOString(),
    sourceId: "tomshw",
    sourceName: "Tom's Hardware Italia",
    region: "IT",
    trustScore: 91,
    category: ["Mobile", "Hardware"],
    relatedSources: 2,
  },
];
