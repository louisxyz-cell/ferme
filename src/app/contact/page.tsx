import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contactez La Ferme, maison d'hôtes de charme en Provence. Adresse, téléphone et formulaire de contact.",
};

export default function ContactPage() {
  return (
    <>
      <section className="py-20 px-6 bg-ivory text-center">
        <h1 className="font-serif text-4xl md:text-5xl text-charcoal mb-4">
          Contact
        </h1>
        <p className="text-charcoal-light max-w-xl mx-auto">
          Une question, une demande particulière ? N&apos;hésitez pas à nous
          contacter.
        </p>
      </section>

      <section className="py-16 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
          {/* Contact form */}
          <div>
            <h2 className="font-serif text-2xl text-charcoal mb-6">
              Écrivez-nous
            </h2>
            <form className="space-y-6">
              <div>
                <label className="block text-xs tracking-wider uppercase text-charcoal-light mb-2">
                  Nom
                </label>
                <input
                  type="text"
                  className="w-full border border-taupe/30 px-4 py-3 text-sm focus:outline-none focus:border-gold"
                  required
                />
              </div>
              <div>
                <label className="block text-xs tracking-wider uppercase text-charcoal-light mb-2">
                  Email
                </label>
                <input
                  type="email"
                  className="w-full border border-taupe/30 px-4 py-3 text-sm focus:outline-none focus:border-gold"
                  required
                />
              </div>
              <div>
                <label className="block text-xs tracking-wider uppercase text-charcoal-light mb-2">
                  Message
                </label>
                <textarea
                  rows={5}
                  className="w-full border border-taupe/30 px-4 py-3 text-sm focus:outline-none focus:border-gold resize-none"
                  required
                />
              </div>
              <button
                type="submit"
                className="bg-gold text-white px-8 py-3 text-sm tracking-wide hover:bg-taupe-dark transition-colors"
              >
                Envoyer
              </button>
            </form>
          </div>

          {/* Contact info */}
          <div className="space-y-8">
            <div>
              <h2 className="font-serif text-2xl text-charcoal mb-6">
                Informations
              </h2>
              <div className="space-y-4 text-sm text-charcoal-light">
                <div>
                  <p className="text-xs tracking-wider uppercase text-charcoal mb-1">
                    Adresse
                  </p>
                  <p>La Ferme</p>
                  <p>Provence, France</p>
                </div>
                <div>
                  <p className="text-xs tracking-wider uppercase text-charcoal mb-1">
                    Téléphone
                  </p>
                  <p>+33 (0)4 00 00 00 00</p>
                </div>
                <div>
                  <p className="text-xs tracking-wider uppercase text-charcoal mb-1">
                    Email
                  </p>
                  <p>contact@laferme-provence.com</p>
                </div>
              </div>
            </div>

            {/* Map placeholder */}
            <div className="h-64 bg-taupe/15 flex items-center justify-center">
              <span className="text-taupe/40 text-sm">
                Carte interactive (Google Maps)
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
