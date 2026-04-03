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
      className="bg-dark-soft/95 backdrop-blur-md border border-cream/10 p-6 flex flex-col md:flex-row items-end gap-4"
    >
      <div className="flex-1 w-full">
        <label className="block text-[10px] tracking-luxury uppercase text-cream/40 mb-2">
          Arrivée
        </label>
        <input
          type="date"
          min={today}
          value={checkIn}
          onChange={(e) => setCheckIn(e.target.value)}
          className="w-full bg-transparent border border-cream/15 px-4 py-2.5 text-[13px] text-cream focus:outline-none focus:border-gold-accent"
          required
        />
      </div>
      <div className="flex-1 w-full">
        <label className="block text-[10px] tracking-luxury uppercase text-cream/40 mb-2">
          Départ
        </label>
        <input
          type="date"
          min={checkIn || today}
          value={checkOut}
          onChange={(e) => setCheckOut(e.target.value)}
          className="w-full bg-transparent border border-cream/15 px-4 py-2.5 text-[13px] text-cream focus:outline-none focus:border-gold-accent"
          required
        />
      </div>
      <button
        type="submit"
        className="w-full md:w-auto text-[11px] tracking-luxury uppercase text-cream border border-cream/30 px-8 py-2.5 hover:bg-cream hover:text-dark transition-all duration-500"
      >
        Rechercher
      </button>
    </form>
  );
}
