import Image from "next/image";
import Link from "next/link";
import type { Room } from "@/lib/rooms";

export default function RoomCard({ room }: { room: Room }) {
  return (
    <div className="group bg-white overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      {/* Image */}
      <div className="relative h-72 overflow-hidden">
        <Image
          src={room.images[0]}
          alt={`${room.name} — ${room.subtitle}`}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {room.hasTerrasse && (
          <span className="absolute top-4 left-4 bg-gold/90 text-white text-xs tracking-wide px-3 py-1">
            Terrasse privée
          </span>
        )}
      </div>

      <div className="p-8">
        <h3 className="font-serif text-2xl text-charcoal mb-1">{room.name}</h3>
        <p className="text-gold text-sm tracking-wide mb-2">{room.subtitle}</p>
        <p className="text-charcoal-light text-xs mb-4">
          {room.surface} m&sup2;
          {room.quantity > 1 && ` · ${room.quantity} chambres disponibles`}
        </p>
        <p className="text-charcoal-light text-sm leading-relaxed mb-6 line-clamp-3">
          {room.description}
        </p>

        <div className="flex items-center justify-between">
          <p className="text-charcoal">
            <span className="text-xs text-charcoal-light">à partir de </span>
            <span className="font-serif text-xl">{room.pricePerNight}&euro;</span>
            <span className="text-sm text-charcoal-light"> / nuit</span>
          </p>
          <Link
            href={`/chambres/${room.slug}`}
            className="text-sm tracking-wide text-gold border border-gold px-5 py-2 hover:bg-gold hover:text-white transition-colors"
          >
            Découvrir
          </Link>
        </div>
      </div>
    </div>
  );
}
