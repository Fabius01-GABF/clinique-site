import type { Metadata, Viewport } from "next";
import { MotionConfig } from "framer-motion";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { AmbientBackground } from "@/components/AmbientBackground";
import { FloatingMorphDock } from "@/components/FloatingMorphDock";
import { RipplePreloader } from "@/components/RipplePreloader";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export const metadata: Metadata = {
  title: "Azur Dentaire — Cabinet dentaire & implantologie | Cotonou",
  description:
    "Cabinet dentaire moderne à Cotonou : soins conservateurs, esthétique, orthodontie, implantologie, urgences 7j/7 et prise de rendez-vous en ligne en 1 minute.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400;500;600&family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-transparent text-ink antialiased selection:bg-ice-deep selection:text-teal-dark">
        <AmbientBackground />
        <a href="#contenu-principal" className="skip-link">
          Aller au contenu principal
        </a>
        <MotionConfig reducedMotion="user">
          <RipplePreloader />
          {children}
          <FloatingMorphDock />
        </MotionConfig>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
