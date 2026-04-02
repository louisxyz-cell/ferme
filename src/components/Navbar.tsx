"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-ivory-light/90 backdrop-blur-md border-b border-taupe/10">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-20">
        <Link href="/" className="font-serif text-2xl tracking-wide text-charcoal">
          La Ferme
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-sm tracking-wide text-charcoal-light hover:text-gold transition-colors">
            Accueil
          </Link>
          <Link href="/chambres" className="text-sm tracking-wide text-charcoal-light hover:text-gold transition-colors">
            Nos Chambres
          </Link>
          <Link href="/contact" className="text-sm tracking-wide text-charcoal-light hover:text-gold transition-colors">
            Contact
          </Link>
          <Link
            href="/reservation"
            className="bg-gold text-white text-sm tracking-wide px-6 py-2.5 hover:bg-taupe-dark transition-colors"
          >
            Réserver
          </Link>
        </div>

        {/* Mobile burger */}
        <button
          className="md:hidden flex flex-col gap-1.5"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          <span className={`block w-6 h-0.5 bg-charcoal transition-transform ${open ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-6 h-0.5 bg-charcoal transition-opacity ${open ? "opacity-0" : ""}`} />
          <span className={`block w-6 h-0.5 bg-charcoal transition-transform ${open ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-ivory-light border-t border-taupe/10 px-6 py-6 flex flex-col gap-4">
          <Link href="/" onClick={() => setOpen(false)} className="text-sm tracking-wide text-charcoal-light">
            Accueil
          </Link>
          <Link href="/chambres" onClick={() => setOpen(false)} className="text-sm tracking-wide text-charcoal-light">
            Nos Chambres
          </Link>
          <Link href="/contact" onClick={() => setOpen(false)} className="text-sm tracking-wide text-charcoal-light">
            Contact
          </Link>
          <Link
            href="/reservation"
            onClick={() => setOpen(false)}
            className="bg-gold text-white text-sm tracking-wide px-6 py-2.5 text-center hover:bg-taupe-dark transition-colors"
          >
            Réserver
          </Link>
        </div>
      )}
    </nav>
  );
}
