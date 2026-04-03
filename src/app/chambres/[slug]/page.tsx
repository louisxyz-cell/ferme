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
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[450px] flex items-end">
        <Image
          src={room.images[0]}
          alt={`${room.name} — ${room.subtitle}`}
          fill
          className="object-cover"
          priority
        />
        <div className="hero-overlay absolute inset-0" />
        <div className="relative z-10 p-8 md:p-16">
          <p className="text-[10px] tracking-luxury uppercase text-gold-accent mb-4">
            {room.surface} m&sup2;
            {room.hasTerrasse && " · Terrasse privée"}
            {room.quantity > 1 && ` · ${room.quantity} disponibles`}
          </p>
          <h1 className="font-serif text-5xl md:text-6xl font-light text-cream mb-2">
            {room.name}
          </h1>
          <p className="text-[15px] text-cream/60 tracking-wide">
            {room.subtitle}
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 md:py-28 px-8">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16">
          {/* Left — Description */}
          <div className="md:col-span-2 space-y-12">
            <div>
              <p className="text-[10px] tracking-luxury uppercase text-gold-accent mb-4">
                L&apos;hébergement
              </p>
              <p className="text-[14px] leading-[1.9] text-cream/60">
                {room.description}
              </p>
            </div>

            {/* Amenities */}
            <div>
              <p className="text-[10px] tracking-luxury uppercase text-gold-accent mb-6">
                Équipements
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {room.amenities.map((a) => (
                  <li
                    key={a}
                    className="flex items-center gap-3 text-[13px] text-cream/50"
                  >
                    <span className="w-1 h-1 bg-gold-accent rounded-full shrink-0" />
                    {a}
                  </li>
                ))}
              </ul>
            </div>

            {/* Gallery */}
            <div>
              <p className="text-[10px] tracking-luxury uppercase text-gold-accent mb-6">
                Galerie
              </p>
              <div className="grid grid-cols-2 gap-3">
                {room.images.map((img, i) => (
                  <div key={i} className="relative h-52 overflow-hidden">
                    <Image
                      src={img}
                      alt={`${room.name} — photo ${i + 1}`}
                      fill
                      className="object-cover hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right — Sidebar */}
          <div>
            <div className="sticky top-28 bg-dark-soft border border-cream/10 p-8 space-y-8">
              <div>
                <p className="text-[10px] tracking-luxury uppercase text-cream/40 mb-2">
                  À partir de
                </p>
                <p className="font-serif text-4xl font-light text-cream">
                  {room.pricePerNight}&euro;
                  <span className="text-[13px] font-sans text-cream/40">
                    {" "}/ nuit
                  </span>
                </p>
              </div>

              <div className="text-[13px] text-cream/40 space-y-1">
                <p>Surface : {room.surface} m&sup2;</p>
                <p>
                  Capacité : {room.capacity} personne
                  {room.capacity > 1 ? "s" : ""}
                </p>
                {room.hasTerrasse && <p>Terrasse privée</p>}
                {room.quantity > 1 && (
                  <p>{room.quantity} chambres de ce type</p>
                )}
              </div>

              {/* Seasonal pricing */}
              {pricing && (
                <div>
                  <p className="text-[10px] tracking-luxury uppercase text-cream/40 mb-3">
                    Tarifs saisonniers
                  </p>
                  <table className="w-full text-[13px]">
                    <tbody>
                      <tr className="border-b border-cream/5">
                        <td className="py-2 text-cream/40">Juil. &mdash; Août</td>
                        <td className="py-2 text-right text-cream/70">
                          {pricing.haute}&euro;
                        </td>
                      </tr>
                      <tr className="border-b border-cream/5">
                        <td className="py-2 text-cream/40">Juin &amp; Sept.</td>
                        <td className="py-2 text-right text-cream/70">
                          {pricing.epauleHaute}&euro;
                        </td>
                      </tr>
                      <tr className="border-b border-cream/5">
                        <td className="py-2 text-cream/40">Avr. Mai Oct.</td>
                        <td className="py-2 text-right text-cream/70">
                          {pricing.moyenne}&euro;
                        </td>
                      </tr>
                      <tr>
                        <td className="py-2 text-cream/40">Nov. &mdash; Mars</td>
                        <td className="py-2 text-right text-cream/70">
                          {pricing.basse}&euro;
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              )}

              <Link
                href={`/reservation?room=${room.slug}`}
                className="block text-center text-[11px] tracking-luxury uppercase text-cream border border-cream/30 py-3.5 hover:bg-cream hover:text-dark transition-all duration-500"
              >
                Réserver
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
