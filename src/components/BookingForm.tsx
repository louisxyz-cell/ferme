"use client";

import { useState } from "react";
import { rooms } from "@/lib/rooms";
import { useSearchParams } from "next/navigation";

export default function BookingForm() {
  const searchParams = useSearchParams();
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    room_slug: searchParams.get("room") || "",
    check_in: searchParams.get("checkin") || "",
    check_out: searchParams.get("checkout") || "",
    guest_name: "",
    guest_email: "",
    guest_phone: "",
    num_guests: 1,
    special_requests: "",
  });

  function update(field: string, value: string | number) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  const selectedRoom = rooms.find((r) => r.slug === form.room_slug);

  const nights =
    form.check_in && form.check_out
      ? Math.max(
          0,
          Math.ceil(
            (new Date(form.check_out).getTime() -
              new Date(form.check_in).getTime()) /
              (1000 * 60 * 60 * 24)
          )
        )
      : 0;

  const total = selectedRoom ? nights * selectedRoom.pricePerNight : 0;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setSubmitted(true);
      }
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto text-center py-20">
        <div className="font-serif text-3xl text-charcoal mb-4">
          Demande envoyée !
        </div>
        <p className="text-charcoal-light leading-relaxed">
          Merci {form.guest_name}, votre demande de réservation pour la chambre{" "}
          <strong>{selectedRoom?.name}</strong> du {form.check_in} au{" "}
          {form.check_out} a bien été envoyée. Nous vous contacterons
          rapidement par email pour confirmer votre séjour.
        </p>
      </div>
    );
  }

  const today = new Date().toISOString().split("T")[0];

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl mx-auto">
      {/* Step indicators */}
      <div className="flex items-center justify-center gap-4 mb-12">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex items-center gap-2">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${
                step >= s
                  ? "bg-gold text-white"
                  : "bg-taupe/20 text-charcoal-light"
              }`}
            >
              {s}
            </div>
            <span
              className={`text-xs tracking-wide hidden sm:block ${
                step >= s ? "text-charcoal" : "text-charcoal-light"
              }`}
            >
              {s === 1 ? "Séjour" : s === 2 ? "Coordonnées" : "Confirmation"}
            </span>
            {s < 3 && <div className="w-8 h-px bg-taupe/30" />}
          </div>
        ))}
      </div>

      {/* Step 1: Room & dates */}
      {step === 1 && (
        <div className="space-y-6">
          <div>
            <label className="block text-xs tracking-wider uppercase text-charcoal-light mb-2">
              Chambre
            </label>
            <select
              value={form.room_slug}
              onChange={(e) => update("room_slug", e.target.value)}
              className="w-full border border-taupe/30 px-4 py-3 text-sm bg-white focus:outline-none focus:border-gold"
              required
            >
              <option value="">Choisir une chambre</option>
              {rooms.map((r) => (
                <option key={r.slug} value={r.slug}>
                  {r.name} &mdash; {r.subtitle} ({r.pricePerNight}&euro;/nuit)
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs tracking-wider uppercase text-charcoal-light mb-2">
                Arrivée
              </label>
              <input
                type="date"
                min={today}
                value={form.check_in}
                onChange={(e) => update("check_in", e.target.value)}
                className="w-full border border-taupe/30 px-4 py-3 text-sm focus:outline-none focus:border-gold"
                required
              />
            </div>
            <div>
              <label className="block text-xs tracking-wider uppercase text-charcoal-light mb-2">
                Départ
              </label>
              <input
                type="date"
                min={form.check_in || today}
                value={form.check_out}
                onChange={(e) => update("check_out", e.target.value)}
                className="w-full border border-taupe/30 px-4 py-3 text-sm focus:outline-none focus:border-gold"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs tracking-wider uppercase text-charcoal-light mb-2">
              Nombre de personnes
            </label>
            <select
              value={form.num_guests}
              onChange={(e) => update("num_guests", Number(e.target.value))}
              className="w-full border border-taupe/30 px-4 py-3 text-sm bg-white focus:outline-none focus:border-gold"
            >
              <option value={1}>1 personne</option>
              <option value={2}>2 personnes</option>
            </select>
          </div>

          {nights > 0 && selectedRoom && (
            <div className="bg-ivory p-4 text-sm">
              <span className="text-charcoal-light">
                {nights} nuit{nights > 1 ? "s" : ""} &times;{" "}
                {selectedRoom.pricePerNight}&euro; ={" "}
              </span>
              <span className="font-serif text-lg text-charcoal">
                {total}&euro;
              </span>
            </div>
          )}

          <button
            type="button"
            onClick={() => setStep(2)}
            disabled={!form.room_slug || !form.check_in || !form.check_out}
            className="w-full bg-gold text-white py-3 text-sm tracking-wide hover:bg-taupe-dark transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Continuer
          </button>
        </div>
      )}

      {/* Step 2: Guest info */}
      {step === 2 && (
        <div className="space-y-6">
          <div>
            <label className="block text-xs tracking-wider uppercase text-charcoal-light mb-2">
              Nom complet
            </label>
            <input
              type="text"
              value={form.guest_name}
              onChange={(e) => update("guest_name", e.target.value)}
              className="w-full border border-taupe/30 px-4 py-3 text-sm focus:outline-none focus:border-gold"
              required
            />
          </div>
          <div>
            <label className="block text-xs tracking-wider uppercase text-charcoal-light mb-2">
              Email
            </label>
            <input
              type="email"
              value={form.guest_email}
              onChange={(e) => update("guest_email", e.target.value)}
              className="w-full border border-taupe/30 px-4 py-3 text-sm focus:outline-none focus:border-gold"
              required
            />
          </div>
          <div>
            <label className="block text-xs tracking-wider uppercase text-charcoal-light mb-2">
              Téléphone
            </label>
            <input
              type="tel"
              value={form.guest_phone}
              onChange={(e) => update("guest_phone", e.target.value)}
              className="w-full border border-taupe/30 px-4 py-3 text-sm focus:outline-none focus:border-gold"
              required
            />
          </div>
          <div>
            <label className="block text-xs tracking-wider uppercase text-charcoal-light mb-2">
              Demandes particulières (optionnel)
            </label>
            <textarea
              value={form.special_requests}
              onChange={(e) => update("special_requests", e.target.value)}
              rows={3}
              className="w-full border border-taupe/30 px-4 py-3 text-sm focus:outline-none focus:border-gold resize-none"
            />
          </div>

          <div className="flex gap-4">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="flex-1 border border-taupe/30 text-charcoal-light py-3 text-sm tracking-wide hover:bg-ivory transition-colors"
            >
              Retour
            </button>
            <button
              type="button"
              onClick={() => setStep(3)}
              disabled={!form.guest_name || !form.guest_email || !form.guest_phone}
              className="flex-1 bg-gold text-white py-3 text-sm tracking-wide hover:bg-taupe-dark transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Continuer
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Recap & confirm */}
      {step === 3 && (
        <div className="space-y-6">
          <div className="bg-white p-6 border border-taupe/20 space-y-3 text-sm">
            <h3 className="font-serif text-xl text-charcoal mb-4">
              Récapitulatif
            </h3>
            <div className="flex justify-between">
              <span className="text-charcoal-light">Chambre</span>
              <span>{selectedRoom?.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-charcoal-light">Dates</span>
              <span>
                {form.check_in} &rarr; {form.check_out}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-charcoal-light">Durée</span>
              <span>
                {nights} nuit{nights > 1 ? "s" : ""}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-charcoal-light">Personnes</span>
              <span>{form.num_guests}</span>
            </div>
            <hr className="border-taupe/20" />
            <div className="flex justify-between">
              <span className="text-charcoal-light">Nom</span>
              <span>{form.guest_name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-charcoal-light">Email</span>
              <span>{form.guest_email}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-charcoal-light">Téléphone</span>
              <span>{form.guest_phone}</span>
            </div>
            {form.special_requests && (
              <div>
                <span className="text-charcoal-light">Demandes : </span>
                <span>{form.special_requests}</span>
              </div>
            )}
            <hr className="border-taupe/20" />
            <div className="flex justify-between font-serif text-lg">
              <span>Total</span>
              <span>{total}&euro;</span>
            </div>
          </div>

          <div className="flex gap-4">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="flex-1 border border-taupe/30 text-charcoal-light py-3 text-sm tracking-wide hover:bg-ivory transition-colors"
            >
              Retour
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-gold text-white py-3 text-sm tracking-wide hover:bg-taupe-dark transition-colors disabled:opacity-60"
            >
              {loading ? "Envoi en cours..." : "Confirmer la réservation"}
            </button>
          </div>
        </div>
      )}
    </form>
  );
}
