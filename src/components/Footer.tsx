import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-dark border-t border-cream/5">
      <div className="max-w-7xl mx-auto px-8 py-20">
        {/* Top section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mb-16">
          {/* Brand */}
          <div>
            <h3 className="font-serif text-3xl font-light tracking-luxury uppercase text-cream mb-6">
              La Ferme
            </h3>
            <p className="text-[13px] leading-relaxed text-cream/50">
              Maison d&apos;hôtes de charme à Forcalquier,
              Haute-Provence. Six hébergements, piscine et
              terrasses privées.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-[10px] tracking-luxury uppercase text-gold-accent mb-6">
              Explorer
            </p>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/"
                  className="text-[13px] text-cream/50 hover:text-cream transition-colors duration-300"
                >
                  Accueil
                </Link>
              </li>
              <li>
                <Link
                  href="/chambres"
                  className="text-[13px] text-cream/50 hover:text-cream transition-colors duration-300"
                >
                  Nos hébergements
                </Link>
              </li>
              <li>
                <Link
                  href="/reservation"
                  className="text-[13px] text-cream/50 hover:text-cream transition-colors duration-300"
                >
                  Réserver
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-[13px] text-cream/50 hover:text-cream transition-colors duration-300"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-[10px] tracking-luxury uppercase text-gold-accent mb-6">
              Contact
            </p>
            <ul className="space-y-3 text-[13px] text-cream/50">
              <li>Forcalquier, Haute-Provence</li>
              <li>France</li>
              <li className="pt-2">contact@laferme-provence.com</li>
              <li>+33 (0)4 00 00 00 00</li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-cream/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[11px] text-cream/30">
            &copy; {new Date().getFullYear()} La Ferme &mdash; Tous droits
            réservés
          </p>
          <p className="text-[11px] text-cream/30">
            Forcalquier, Alpes-de-Haute-Provence
          </p>
        </div>
      </div>
    </footer>
  );
}
