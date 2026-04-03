import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "La Ferme | Maison d'hôtes de charme à Forcalquier, Provence",
    template: "%s | La Ferme",
  },
  description:
    "Maison d'hôtes de charme à Forcalquier, Haute-Provence. 6 hébergements raffinés avec piscine, terrasses privées et vue sur les collines. Réservez votre séjour.",
  keywords: [
    "hôtel Forcalquier",
    "maison d'hôtes Forcalquier",
    "chambre d'hôtes Provence",
    "hébergement Forcalquier",
    "séjour Provence",
    "gîte Forcalquier",
    "la ferme provence",
    "maison d'hôtes piscine Provence",
    "Haute-Provence hébergement",
  ],
  openGraph: {
    title: "La Ferme | Maison d'hôtes de charme en Provence",
    description:
      "Chambres raffinées, matériaux nobles et authenticité provençale.",
    type: "website",
    locale: "fr_FR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${playfair.variable} ${inter.variable}`}>
      <body className="min-h-screen flex flex-col antialiased">
        <Navbar />
        <main className="flex-1 pt-20">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
