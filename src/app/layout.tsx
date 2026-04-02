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
    default: "La Ferme | Maison d'hôtes de charme en Provence",
    template: "%s | La Ferme",
  },
  description:
    "Maison d'hôtes de charme au coeur de la Provence. Chambres raffinées, matériaux nobles et authenticité provençale. Réservez votre séjour.",
  keywords: [
    "hôtel Provence",
    "maison d'hôtes Provence",
    "chambre d'hôtes charme",
    "hébergement Provence",
    "séjour Provence",
    "la ferme provence",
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
