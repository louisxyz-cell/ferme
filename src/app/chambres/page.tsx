import type { Metadata } from "next";
import RoomCard from "@/components/RoomCard";
import { rooms } from "@/lib/rooms";

export const metadata: Metadata = {
  title: "Nos Hébergements",
  description:
    "Découvrez nos 6 hébergements de charme à Forcalquier : chambres avec terrasse, suite premium et gîte indépendant, tous décorés avec des matériaux nobles.",
};

export default function ChambresPage() {
  return (
    <>
      {/* Header */}
      <section className="pt-40 pb-20 px-8 text-center">
        <p className="text-[10px] tracking-luxury uppercase text-gold-accent mb-6">
          Nos hébergements
        </p>
        <h1 className="font-serif text-5xl md:text-6xl font-light text-cream mb-6">
          Séjourner
        </h1>
        <div className="divider mx-auto mb-8" />
        <p className="text-[14px] text-cream/50 max-w-lg mx-auto leading-relaxed">
          Chaque hébergement est un univers unique, pensé pour votre confort
          et votre sérénité.
        </p>
      </section>

      {/* Room grid */}
      <section className="pb-32 px-8">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          {rooms.map((room) => (
            <RoomCard key={room.slug} room={room} />
          ))}
        </div>
      </section>
    </>
  );
}
