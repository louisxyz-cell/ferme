import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-charcoal text-ivory/80 mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Brand */}
        <div>
          <h3 className="font-serif text-2xl text-ivory mb-4">La Ferme</h3>
          <p className="text-sm leading-relaxed">
            Maison d&apos;hôtes de charme à Forcalquier, Haute-Provence.
            6 hébergements, piscine et terrasses privées pour un séjour
            d&apos;exception.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <h4 className="text-gold text-sm font-semibold tracking-wider uppercase mb-4">
            Navigation
          </h4>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/" className="hover:text-gold transition-colors">Accueil</Link>
            </li>
            <li>
              <Link href="/chambres" className="hover:text-gold transition-colors">Nos Chambres</Link>
            </li>
            <li>
              <Link href="/reservation" className="hover:text-gold transition-colors">Réserver</Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-gold transition-colors">Contact</Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-gold text-sm font-semibold tracking-wider uppercase mb-4">
            Contact
          </h4>
          <ul className="space-y-2 text-sm">
            <li>La Ferme, Forcalquier, Haute-Provence</li>
            <li>contact@laferme-provence.com</li>
            <li>+33 (0)4 00 00 00 00</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-ivory/10 text-center py-6 text-xs text-ivory/50">
        &copy; {new Date().getFullYear()} La Ferme &mdash; Tous droits réservés
      </div>
    </footer>
  );
}
