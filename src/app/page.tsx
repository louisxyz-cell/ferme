import Link from "next/link";
import BookingWidget from "@/components/BookingWidget";
import RoomCard from "@/components/RoomCard";
import { rooms } from "@/lib/rooms";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[600px] bg-taupe/20 flex items-center justify-center">
        <div className="hero-overlay absolute inset-0" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white z-10 px-6">
            <h1 className="font-serif text-5xl md:text-7xl mb-4 tracking-tight">
              La Ferme
            </h1>
            <p className="text-lg md:text-xl font-light tracking-wide mb-8 text-white/90">
              Maison d&apos;hôtes de charme en Provence
            </p>
            <Link
              href="/reservation"
              className="inline-block bg-gold text-white px-8 py-3 text-sm tracking-widest uppercase hover:bg-taupe-dark transition-colors"
            >
              Réserver votre séjour
            </Link>
          </div>
        </div>

        {/* Booking widget at bottom of hero */}
        <div className="absolute bottom-0 left-0 right-0 translate-y-1/2 z-20 px-6">
          <div className="max-w-4xl mx-auto">
            <BookingWidget />
          </div>
        </div>
      </section>

      {/* L'Esprit section */}
      <section className="py-32 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          {/* Image placeholder */}
          <div className="h-96 bg-taupe/15 flex items-center justify-center">
            <span className="text-taupe/40 font-serif text-lg">
              Photo de la ferme
            </span>
          </div>
          <div>
            <h2 className="font-serif text-3xl md:text-4xl text-charcoal mb-6">
              L&apos;esprit de la maison
            </h2>
            <p className="text-charcoal-light leading-relaxed mb-4">
              Nichée au coeur de la Provence, La Ferme est une maison d&apos;hôtes
              où le temps semble suspendu. Ici, les matériaux nobles &mdash;
              béton ciré, zellige, bois de cyprès et laiton brossé &mdash;
              racontent l&apos;histoire d&apos;un lieu authentique, sublimé par un
              design contemporain.
            </p>
            <p className="text-charcoal-light leading-relaxed">
              Chaque chambre a été pensée comme un cocon, alliant confort
              hôtelier et charme provençal. De la literie premium Tediber au
              linge de lit en percale de coton, chaque détail a été choisi avec
              soin pour faire de votre séjour un moment d&apos;exception.
            </p>
          </div>
        </div>
      </section>

      {/* Nos Chambres section */}
      <section className="py-20 px-6 bg-ivory">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl text-charcoal mb-4">
              Nos Chambres
            </h2>
            <p className="text-charcoal-light max-w-xl mx-auto">
              Deux univers raffinés, entre inspiration contemporaine et douceur
              de vivre provençale.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {rooms.map((room) => (
              <RoomCard key={room.slug} room={room} />
            ))}
          </div>
        </div>
      </section>

      {/* La Provence section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="font-serif text-3xl md:text-4xl text-charcoal mb-6">
              La Provence
            </h2>
            <p className="text-charcoal-light leading-relaxed mb-4">
              Lavande, oliviers et cigales &mdash; la Provence est un art de
              vivre. Depuis La Ferme, explorez les marchés colorés, les villages
              perchés et les paysages baignés de lumière.
            </p>
            <p className="text-charcoal-light leading-relaxed">
              Randonnées dans le Luberon, dégustation de vins, visite de
              bastides historiques... Nous vous guiderons pour découvrir les
              trésors de notre région.
            </p>
          </div>
          <div className="h-96 bg-taupe/15 flex items-center justify-center">
            <span className="text-taupe/40 font-serif text-lg">
              Photo de la Provence
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
