import Link from "next/link";
import type { Room } from "@/lib/rooms";

export default function RoomCard({ room }: { room: Room }) {
  return (
    <div className="group bg-white overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      {/* Image placeholder */}
      <div className="relative h-72 bg-taupe/20 overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center text-taupe/40 font-serif text-xl">
          {room.name}
        </div>
        <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/10 transition-colors" />
      </div>

      <div className="p-8">
        <h3 className="font-serif text-2xl text-charcoal mb-1">{room.name}</h3>
        <p className="text-gold text-sm tracking-wide mb-4">{room.subtitle}</p>
        <p className="text-charcoal-light text-sm leading-relaxed mb-6 line-clamp-3">
          {room.description}
        </p>

        <div className="flex items-center justify-between">
          <p className="text-charcoal">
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
