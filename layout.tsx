import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TechFlash 4.0 — Notizie Tecnologiche Verificate",
  description:
    "Aggregatore intelligente di notizie tech da fonti italiane, europee e internazionali. Verificate, riassunte e confrontate.",
  applicationName: "TechFlash",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "TechFlash",
  },
  formatDetection: {
    telephone: false,
  },
  openGraph: {
    type: "website",
    siteName: "TechFlash",
    title: "TechFlash 4.0 — Notizie Tecnologiche Verificate",
    description: "Le notizie tech più affidabili, riassunte e confrontate. Senza rumore.",
  },
};

export const viewport: Viewport = {
  themeColor: "#0B0F19",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it" className="dark">
      <body className="min-h-screen bg-background antialiased">{children}</body>
    </html>
  );
}
