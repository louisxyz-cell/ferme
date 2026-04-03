import Image from "next/image";
import Link from "next/link";
import BookingWidget from "@/components/BookingWidget";
import RoomCard from "@/components/RoomCard";
import { rooms } from "@/lib/rooms";

export default function Home() {
  return (
    <>
      {/* Hero — Full screen immersive */}
      <section className="relative h-screen min-h-[700px] flex items-center justify-center">
        <Image
          src="/images/hero-ferme.jpg"
          alt="La Ferme — maison d'hôtes de charme à Forcalquier"
          fill
          className="object-cover"
          priority
        />
        <div className="hero-overlay absolute inset-0" />

        <div className="relative z-10 text-center px-6 animate-fade-in">
          <p className="text-[11px] tracking-luxury uppercase text-cream/60 mb-6">
            Forcalquier &middot; Haute-Provence
          </p>
          <h1 className="font-serif text-6xl md:text-8xl font-light text-cream mb-6 tracking-wide">
            La Ferme
          </h1>
          <div className="divider mx-auto mb-6" />
          <p className="text-[15px] font-light tracking-wide text-cream/80 max-w-md mx-auto mb-10 leading-relaxed">
            Maison d&apos;hôtes de charme au coeur des collines provençales
          </p>
          <Link
            href="/reservation"
            className="inline-block text-[11px] tracking-luxury uppercase text-cream border border-cream/40 px-10 py-3.5 hover:bg-cream hover:text-dark transition-all duration-500"
          >
            Réserver votre séjour
          </Link>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-fade-in-delay-2">
          <div className="w-px h-12 bg-cream/30 mx-auto mb-2" />
          <p className="text-[9px] tracking-luxury uppercase text-cream/40">
            Défiler
          </p>
        </div>
      </section>

      {/* Booking widget */}
      <section className="relative z-20 -mt-14 px-6">
        <div className="max-w-4xl mx-auto">
          <BookingWidget />
        </div>
      </section>

      {/* L'Esprit — Editorial section */}
      <section className="py-32 md:py-40 px-8">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <div className="relative h-[500px] overflow-hidden">
            <Image
              src="/images/facade-principale.jpg"
              alt="Façade en pierre de la ferme provençale"
              fill
              className="object-cover"
            />
          </div>
          <div>
            <p className="text-[10px] tracking-luxury uppercase text-gold-accent mb-6">
              L&apos;esprit du lieu
            </p>
            <h2 className="font-serif text-4xl md:text-5xl font-light text-cream mb-8 leading-tight">
              Un refuge hors
              <br />
              du temps
            </h2>
            <div className="divider mb-8" />
            <p className="text-[14px] leading-[1.9] text-cream/60 mb-6">
              Nichée au coeur de Forcalquier, La Ferme est une maison d&apos;hôtes
              où le temps semble suspendu. Les matériaux nobles &mdash;
              béton ciré, zellige, bois de cyprès et laiton brossé &mdash;
              racontent l&apos;histoire d&apos;un lieu authentique, sublimé par un
              design contemporain.
            </p>
            <p className="text-[14px] leading-[1.9] text-cream/60">
              Six hébergements uniques, une piscine de 11 mètres face aux
              collines, et le silence de la Haute-Provence pour seul
              compagnon.
            </p>
          </div>
        </div>
      </section>

      {/* Divider line */}
      <div className="max-w-6xl mx-auto px-8">
        <div className="border-t border-cream/5" />
      </div>

      {/* Nos Hébergements */}
      <section className="py-32 md:py-40 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <p className="text-[10px] tracking-luxury uppercase text-gold-accent mb-6">
              Nos hébergements
            </p>
            <h2 className="font-serif text-4xl md:text-5xl font-light text-cream mb-6">
              Séjourner
            </h2>
            <div className="divider mx-auto mb-8" />
            <p className="text-[14px] text-cream/50 max-w-lg mx-auto leading-relaxed">
              Six hébergements raffinés &mdash; chambres avec terrasse,
              suite premium et gîte indépendant &mdash; entre inspiration
              contemporaine et art de vivre provençal.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {rooms.map((room) => (
              <RoomCard key={room.slug} room={room} />
            ))}
          </div>

          <div className="text-center mt-16">
            <Link
              href="/chambres"
              className="text-[11px] tracking-luxury uppercase text-cream/60 border border-cream/20 px-10 py-3.5 hover:bg-cream hover:text-dark transition-all duration-500"
            >
              Tous les hébergements
            </Link>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-6xl mx-auto px-8">
        <div className="border-t border-cream/5" />
      </div>

      {/* La Provence — Cinematic section */}
      <section className="py-32 md:py-40 px-8">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <div className="order-2 md:order-1">
            <p className="text-[10px] tracking-luxury uppercase text-gold-accent mb-6">
              Le territoire
            </p>
            <h2 className="font-serif text-4xl md:text-5xl font-light text-cream mb-8 leading-tight">
              Forcalquier &amp;
              <br />
              la Haute-Provence
            </h2>
            <div className="divider mb-8" />
            <p className="text-[14px] leading-[1.9] text-cream/60 mb-6">
              À Forcalquier, au coeur de la Haute-Provence, La Ferme est le
              point de départ idéal pour explorer les marchés colorés, les
              villages perchés et les paysages baignés de lumière.
            </p>
            <p className="text-[14px] leading-[1.9] text-cream/60 mb-6">
              Randonnées dans le Luberon, dégustation de vins, visite de
              bastides historiques&hellip; Nous vous guiderons pour découvrir
              les trésors de notre région.
            </p>
            <p className="text-[14px] leading-[1.9] text-cream/60">
              Après une journée d&apos;exploration, détendez-vous au bord de
              notre piscine de 11 mètres, face aux collines provençales.
            </p>
          </div>
          <div className="relative h-[500px] overflow-hidden order-1 md:order-2">
            <Image
              src="/images/jardin-provence.jpg"
              alt="Paysage provençal depuis La Ferme"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Image band */}
      <section className="grid grid-cols-2 md:grid-cols-4 h-72">
        <div className="relative">
          <Image
            src="/images/facade-detail.jpg"
            alt="Détail façade en pierre"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-dark/20" />
        </div>
        <div className="relative">
          <Image
            src="/images/fenetre-volets.jpg"
            alt="Fenêtre aux volets verts provençaux"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-dark/20" />
        </div>
        <div className="relative hidden md:block">
          <Image
            src="/images/facade-fleurs.jpg"
            alt="Façade fleurie"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-dark/20" />
        </div>
        <div className="relative hidden md:block">
          <Image
            src="/images/ferme-exterieur.jpg"
            alt="Vue extérieure de la ferme"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-dark/20" />
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 text-center px-8">
        <p className="text-[10px] tracking-luxury uppercase text-gold-accent mb-6">
          Votre séjour
        </p>
        <h2 className="font-serif text-4xl md:text-5xl font-light text-cream mb-8">
          Réserver
        </h2>
        <div className="divider mx-auto mb-8" />
        <p className="text-[14px] text-cream/50 max-w-md mx-auto leading-relaxed mb-10">
          Choisissez vos dates et laissez-vous porter par la douceur
          de la Provence.
        </p>
        <Link
          href="/reservation"
          className="inline-block text-[11px] tracking-luxury uppercase text-cream border border-cream/30 px-10 py-3.5 hover:bg-cream hover:text-dark transition-all duration-500"
        >
          Réserver maintenant
        </Link>
      </section>
    </>
  );
}
