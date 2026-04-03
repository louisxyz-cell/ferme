import Image from "next/image";
import Link from "next/link";
import type { Room } from "@/lib/rooms";

export default function RoomCard({ room }: { room: Room }) {
  return (
    <Link
      href={`/chambres/${room.slug}`}
      className="group block relative overflow-hidden"
    >
      {/* Image */}
      <div className="relative h-80 overflow-hidden">
        <Image
          src={room.images[0]}
          alt={`${room.name} — ${room.subtitle}`}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-dark/30 group-hover:bg-dark/40 transition-colors duration-500" />

        {/* Overlay content */}
        <div className="absolute inset-0 flex flex-col justify-end p-8">
          {room.hasTerrasse && (
            <span className="text-[9px] tracking-luxury uppercase text-gold-accent mb-3">
              Terrasse privée
            </span>
          )}
          <h3 className="font-serif text-3xl font-light text-cream mb-1">
            {room.name}
          </h3>
          <p className="text-[12px] text-cream/60 mb-3">{room.subtitle}</p>

          <div className="flex items-center justify-between">
            <p className="text-cream/80">
              <span className="text-[11px] text-cream/50">dès </span>
              <span className="font-serif text-xl">{room.pricePerNight}&euro;</span>
              <span className="text-[11px] text-cream/50"> / nuit</span>
            </p>
            <span className="text-[10px] tracking-luxury uppercase text-cream/50 group-hover:text-cream transition-colors duration-300">
              Découvrir &rarr;
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
