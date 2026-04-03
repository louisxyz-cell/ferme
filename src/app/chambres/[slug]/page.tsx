import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { rooms, getRoomBySlug, seasonPricing } from "@/lib/rooms";

export function generateStaticParams() {
  return rooms.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const room = getRoomBySlug(slug);
  if (!room) return {};
  return {
    title: `${room.name} — ${room.subtitle}`,
    description: room.description,
  };
}

export default async function RoomDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const room = getRoomBySlug(slug);
  if (!room) notFound();

  const pricing = seasonPricing[room.slug];

  return (
    <>
      {/* Hero image */}
      <section className="h-[50vh] min-h-[400px] relative flex items-end">
        <Image
          src={room.images[0]}
          alt={`${room.name} — ${room.subtitle}`}
          fill
          className="object-cover"
          priority
        />
        <div className="hero-overlay absolute inset-0" />
        <div className="relative z-10 p-8 md:p-16">
          <h1 className="font-serif text-4xl md:text-5xl text-white mb-2">
            {room.name}
          </h1>
          <p className="text-white/80 text-lg tracking-wide">{room.subtitle}</p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Description */}
          <div className="md:col-span-2 space-y-8">
            <div>
              <h2 className="font-serif text-2xl text-charcoal mb-4">
                La chambre
              </h2>
              <p className="text-charcoal-light leading-relaxed">
                {room.description}
              </p>
            </div>

            {/* Amenities */}
            <div>
              <h3 className="font-serif text-xl text-charcoal mb-4">
                Équipements
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {room.amenities.map((a) => (
                  <li
                    key={a}
                    className="flex items-center gap-2 text-sm text-charcoal-light"
                  >
                    <span className="w-1.5 h-1.5 bg-gold rounded-full shrink-0" />
                    {a}
                  </li>
                ))}
              </ul>
            </div>

            {/* Gallery */}
            <div>
              <h3 className="font-serif text-xl text-charcoal mb-4">
                Galerie
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {room.images.map((img, i) => (
                  <div key={i} className="relative h-48 overflow-hidden">
                    <Image
                      src={img}
                      alt={`${room.name} — photo ${i + 1}`}
                      fill
                      className="object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div>
            <div className="sticky top-28 bg-white p-6 border border-taupe/20 space-y-6">
              <div>
                <p className="text-charcoal-light text-sm">À partir de</p>
                <p className="font-serif text-3xl text-charcoal">
                  {room.pricePerNight}&euro;
                  <span className="text-sm font-sans text-charcoal-light">
                    {" "}/ nuit
                  </span>
                </p>
              </div>

              <div className="text-sm text-charcoal-light space-y-1">
                <p>Surface : {room.surface} m&sup2;</p>
                <p>Capacité : {room.capacity} personne{room.capacity > 1 ? "s" : ""}</p>
                {room.hasTerrasse && <p>Terrasse privée</p>}
                {room.quantity > 1 && <p>{room.quantity} chambres de ce type</p>}
              </div>

              {/* Season pricing table */}
              {pricing && (
                <div>
                  <p className="text-xs tracking-wider uppercase text-charcoal mb-2">
                    Tarifs par saison
                  </p>
                  <table className="w-full text-sm">
                    <tbody>
                      <tr className="border-b border-taupe/10">
                        <td className="py-1.5 text-charcoal-light">Haute saison</td>
                        <td className="py-1.5 text-right">{pricing.haute}&euro;</td>
                      </tr>
                      <tr className="border-b border-taupe/10">
                        <td className="py-1.5 text-charcoal-light">Juin &amp; Sept.</td>
                        <td className="py-1.5 text-right">{pricing.epauleHaute}&euro;</td>
                      </tr>
                      <tr className="border-b border-taupe/10">
                        <td className="py-1.5 text-charcoal-light">Moyenne saison</td>
                        <td className="py-1.5 text-right">{pricing.moyenne}&euro;</td>
                      </tr>
                      <tr>
                        <td className="py-1.5 text-charcoal-light">Basse saison</td>
                        <td className="py-1.5 text-right">{pricing.basse}&euro;</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              )}

              <Link
                href={`/reservation?room=${room.slug}`}
                className="block text-center bg-gold text-white py-3 text-sm tracking-wide hover:bg-taupe-dark transition-colors"
              >
                Réserver cette chambre
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
