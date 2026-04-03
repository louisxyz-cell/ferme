import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contactez La Ferme, maison d'hôtes de charme à Forcalquier, Haute-Provence.",
};

export default function ContactPage() {
  const inputClass =
    "w-full bg-transparent border border-cream/15 px-4 py-3 text-[13px] text-cream focus:outline-none focus:border-gold-accent transition-colors";
  const labelClass =
    "block text-[10px] tracking-luxury uppercase text-cream/40 mb-2";

  return (
    <>
      <section className="pt-40 pb-20 px-8 text-center">
        <p className="text-[10px] tracking-luxury uppercase text-gold-accent mb-6">
          Nous écrire
        </p>
        <h1 className="font-serif text-5xl md:text-6xl font-light text-cream mb-6">
          Contact
        </h1>
        <div className="divider mx-auto mb-8" />
        <p className="text-[14px] text-cream/50 max-w-lg mx-auto leading-relaxed">
          Une question, une demande particulière ? N&apos;hésitez pas à nous
          contacter.
        </p>
      </section>

      <section className="pb-32 px-8">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20">
          {/* Form */}
          <div>
            <form className="space-y-6">
              <div>
                <label className={labelClass}>Nom</label>
                <input type="text" className={inputClass} required />
              </div>
              <div>
                <label className={labelClass}>Email</label>
                <input type="email" className={inputClass} required />
              </div>
              <div>
                <label className={labelClass}>Message</label>
                <textarea
                  rows={5}
                  className={`${inputClass} resize-none`}
                  required
                />
              </div>
              <button
                type="submit"
                className="text-[11px] tracking-luxury uppercase text-cream border border-cream/30 px-10 py-3.5 hover:bg-cream hover:text-dark transition-all duration-500"
              >
                Envoyer
              </button>
            </form>
          </div>

          {/* Info */}
          <div className="space-y-10">
            <div>
              <p className="text-[10px] tracking-luxury uppercase text-gold-accent mb-4">
                Adresse
              </p>
              <p className="text-[14px] text-cream/50 leading-relaxed">
                La Ferme
                <br />
                Forcalquier
                <br />
                Alpes-de-Haute-Provence
                <br />
                France
              </p>
            </div>
            <div>
              <p className="text-[10px] tracking-luxury uppercase text-gold-accent mb-4">
                Email
              </p>
              <p className="text-[14px] text-cream/50">
                contact@laferme-provence.com
              </p>
            </div>
            <div>
              <p className="text-[10px] tracking-luxury uppercase text-gold-accent mb-4">
                Téléphone
              </p>
              <p className="text-[14px] text-cream/50">
                +33 (0)4 00 00 00 00
              </p>
            </div>

            {/* Map placeholder */}
            <div className="h-48 border border-cream/10 flex items-center justify-center">
              <span className="text-[12px] text-cream/20 tracking-luxury uppercase">
                Carte interactive
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
