"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-dark/95 backdrop-blur-md border-b border-cream/5"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-8 flex items-center justify-between h-24">
        <Link
          href="/"
          className="font-serif text-2xl font-light tracking-luxury text-cream uppercase"
        >
          La Ferme
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-10">
          <Link
            href="/"
            className="text-[11px] tracking-luxury uppercase text-cream/70 hover:text-cream transition-colors duration-300"
          >
            Accueil
          </Link>
          <Link
            href="/chambres"
            className="text-[11px] tracking-luxury uppercase text-cream/70 hover:text-cream transition-colors duration-300"
          >
            Séjourner
          </Link>
          <Link
            href="/contact"
            className="text-[11px] tracking-luxury uppercase text-cream/70 hover:text-cream transition-colors duration-300"
          >
            Contact
          </Link>
          <Link
            href="/reservation"
            className="text-[11px] tracking-luxury uppercase text-cream border border-cream/30 px-6 py-2.5 hover:bg-cream hover:text-dark transition-all duration-300"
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
          <span
            className={`block w-6 h-px bg-cream transition-transform duration-300 ${
              open ? "rotate-45 translate-y-[4px]" : ""
            }`}
          />
          <span
            className={`block w-6 h-px bg-cream transition-opacity duration-300 ${
              open ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block w-6 h-px bg-cream transition-transform duration-300 ${
              open ? "-rotate-45 -translate-y-[4px]" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-dark/98 backdrop-blur-md px-8 py-10 flex flex-col gap-6 border-t border-cream/5">
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className="text-[11px] tracking-luxury uppercase text-cream/70"
          >
            Accueil
          </Link>
          <Link
            href="/chambres"
            onClick={() => setOpen(false)}
            className="text-[11px] tracking-luxury uppercase text-cream/70"
          >
            Séjourner
          </Link>
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="text-[11px] tracking-luxury uppercase text-cream/70"
          >
            Contact
          </Link>
          <Link
            href="/reservation"
            onClick={() => setOpen(false)}
            className="text-[11px] tracking-luxury uppercase text-cream border border-cream/30 px-6 py-2.5 text-center"
          >
            Réserver
          </Link>
        </div>
      )}
    </nav>
  );
}
