import type { Metadata } from "next";
import RoomCard from "@/components/RoomCard";
import { rooms } from "@/lib/rooms";

export const metadata: Metadata = {
  title: "Nos Chambres",
  description:
    "Découvrez nos chambres de charme en Provence : la suite Capucine avec salon privé et la chambre Clarisse, toutes deux décorées avec des matériaux nobles.",
};

export default function ChambresPage() {
  return (
    <>
      {/* Header */}
      <section className="py-20 px-6 bg-ivory text-center">
        <h1 className="font-serif text-4xl md:text-5xl text-charcoal mb-4">
          Nos Chambres
        </h1>
        <p className="text-charcoal-light max-w-xl mx-auto">
          Chaque chambre est un univers unique, pensé pour votre confort et
          votre sérénité.
        </p>
      </section>

      {/* Room list */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {rooms.map((room) => (
            <RoomCard key={room.slug} room={room} />
          ))}
        </div>
      </section>
    </>
  );
}
