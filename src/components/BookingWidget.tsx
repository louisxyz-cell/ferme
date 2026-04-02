"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function BookingWidget() {
  const router = useRouter();
  const today = new Date().toISOString().split("T")[0];
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (checkIn) params.set("checkin", checkIn);
    if (checkOut) params.set("checkout", checkOut);
    router.push(`/reservation?${params.toString()}`);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white/95 backdrop-blur-sm shadow-lg p-6 flex flex-col md:flex-row items-end gap-4"
    >
      <div className="flex-1 w-full">
        <label className="block text-xs tracking-wider uppercase text-charcoal-light mb-1">
          Arrivée
        </label>
        <input
          type="date"
          min={today}
          value={checkIn}
          onChange={(e) => setCheckIn(e.target.value)}
          className="w-full border border-taupe/30 px-4 py-2.5 text-sm text-charcoal focus:outline-none focus:border-gold"
          required
        />
      </div>
      <div className="flex-1 w-full">
        <label className="block text-xs tracking-wider uppercase text-charcoal-light mb-1">
          Départ
        </label>
        <input
          type="date"
          min={checkIn || today}
          value={checkOut}
          onChange={(e) => setCheckOut(e.target.value)}
          className="w-full border border-taupe/30 px-4 py-2.5 text-sm text-charcoal focus:outline-none focus:border-gold"
          required
        />
      </div>
      <button
        type="submit"
        className="w-full md:w-auto bg-gold text-white text-sm tracking-wide px-8 py-2.5 hover:bg-taupe-dark transition-colors"
      >
        Vérifier les disponibilités
      </button>
    </form>
  );
}
