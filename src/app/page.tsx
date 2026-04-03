import Image from "next/image";
import Link from "next/link";
import BookingWidget from "@/components/BookingWidget";
import RoomCard from "@/components/RoomCard";
import { rooms } from "@/lib/rooms";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[600px] flex items-center justify-center">
        <Image
          src="/images/hero-ferme.jpg"
          alt="La Ferme — maison d'hôtes de charme en Provence"
          fill
          className="object-cover"
          priority
        />
        <div className="hero-overlay absolute inset-0" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white z-10 px-6">
            <h1 className="font-serif text-5xl md:text-7xl mb-4 tracking-tight">
              La Ferme
            </h1>
            <p className="text-lg md:text-xl font-light tracking-wide mb-8 text-white/90">
              Maison d&apos;hôtes de charme à Forcalquier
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
          <div className="relative h-96 overflow-hidden">
            <Image
              src="/images/facade-principale.jpg"
              alt="Façade en pierre de la ferme avec volets provençaux"
              fill
              className="object-cover"
            />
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
              Six hébergements raffinés &mdash; chambres avec terrasse, suite
              premium et gîte indépendant &mdash; entre inspiration
              contemporaine et douceur de vivre provençale.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {rooms.map((room) => (
              <RoomCard key={room.slug} room={room} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/chambres"
              className="text-sm tracking-wide text-gold border border-gold px-8 py-3 hover:bg-gold hover:text-white transition-colors"
            >
              Voir tous nos hébergements
            </Link>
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
              À Forcalquier, au coeur de la Haute-Provence, La Ferme est le
              point de départ idéal pour explorer les marchés colorés, les
              villages perchés et les paysages baignés de lumière.
            </p>
            <p className="text-charcoal-light leading-relaxed mb-4">
              Randonnées dans le Luberon, dégustation de vins, visite de
              bastides historiques... Nous vous guiderons pour découvrir les
              trésors de notre région.
            </p>
            <p className="text-charcoal-light leading-relaxed">
              Après une journée d&apos;exploration, détendez-vous au bord de
              notre piscine de 11 mètres, face aux collines provençales.
            </p>
          </div>
          <div className="relative h-96 overflow-hidden">
            <Image
              src="/images/jardin-provence.jpg"
              alt="Jardin provençal de La Ferme"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Detail images band */}
      <section className="grid grid-cols-2 md:grid-cols-4 h-64">
        <div className="relative">
          <Image src="/images/facade-detail.jpg" alt="Détail façade" fill className="object-cover" />
        </div>
        <div className="relative">
          <Image src="/images/fenetre-volets.jpg" alt="Fenêtre aux volets verts" fill className="object-cover" />
        </div>
        <div className="relative hidden md:block">
          <Image src="/images/facade-fleurs.jpg" alt="Façade fleurie" fill className="object-cover" />
        </div>
        <div className="relative hidden md:block">
          <Image src="/images/ferme-exterieur.jpg" alt="Vue extérieure" fill className="object-cover" />
        </div>
      </section>
    </>
  );
}
