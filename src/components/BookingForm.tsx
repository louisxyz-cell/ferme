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
        <p className="text-[10px] tracking-luxury uppercase text-gold-accent mb-6">
          Confirmation
        </p>
        <h2 className="font-serif text-4xl font-light text-cream mb-6">
          Demande envoyée
        </h2>
        <div className="divider mx-auto mb-8" />
        <p className="text-[14px] text-cream/50 leading-relaxed">
          Merci {form.guest_name}, votre demande de réservation pour{" "}
          <strong className="text-cream/70">{selectedRoom?.name}</strong> du{" "}
          {form.check_in} au {form.check_out} a bien été envoyée. Nous vous
          contacterons rapidement pour confirmer votre séjour.
        </p>
      </div>
    );
  }

  const today = new Date().toISOString().split("T")[0];

  const inputClass =
    "w-full bg-transparent border border-cream/15 px-4 py-3 text-[13px] text-cream focus:outline-none focus:border-gold-accent transition-colors";
  const labelClass =
    "block text-[10px] tracking-luxury uppercase text-cream/40 mb-2";

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl mx-auto">
      {/* Step indicators */}
      <div className="flex items-center justify-center gap-6 mb-16">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex items-center gap-3">
            <div
              className={`w-8 h-8 flex items-center justify-center text-[11px] border ${
                step >= s
                  ? "border-gold-accent text-gold-accent"
                  : "border-cream/15 text-cream/30"
              }`}
            >
              {s}
            </div>
            <span
              className={`text-[10px] tracking-luxury uppercase hidden sm:block ${
                step >= s ? "text-cream/60" : "text-cream/20"
              }`}
            >
              {s === 1 ? "Séjour" : s === 2 ? "Coordonnées" : "Confirmation"}
            </span>
            {s < 3 && <div className="w-6 h-px bg-cream/10" />}
          </div>
        ))}
      </div>

      {/* Step 1 */}
      {step === 1 && (
        <div className="space-y-6">
          <div>
            <label className={labelClass}>Hébergement</label>
            <select
              value={form.room_slug}
              onChange={(e) => update("room_slug", e.target.value)}
              className={`${inputClass} bg-dark`}
              required
            >
              <option value="">Choisir un hébergement</option>
              {rooms.map((r) => (
                <option key={r.slug} value={r.slug}>
                  {r.name} — {r.subtitle} ({r.pricePerNight}€/nuit)
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Arrivée</label>
              <input
                type="date"
                min={today}
                value={form.check_in}
                onChange={(e) => update("check_in", e.target.value)}
                className={inputClass}
                required
              />
            </div>
            <div>
              <label className={labelClass}>Départ</label>
              <input
                type="date"
                min={form.check_in || today}
                value={form.check_out}
                onChange={(e) => update("check_out", e.target.value)}
                className={inputClass}
                required
              />
            </div>
          </div>

          <div>
            <label className={labelClass}>Personnes</label>
            <select
              value={form.num_guests}
              onChange={(e) => update("num_guests", Number(e.target.value))}
              className={`${inputClass} bg-dark`}
            >
              <option value={1}>1 personne</option>
              <option value={2}>2 personnes</option>
              <option value={3}>3 personnes</option>
            </select>
          </div>

          {nights > 0 && selectedRoom && (
            <div className="border border-cream/10 p-5">
              <span className="text-[13px] text-cream/40">
                {nights} nuit{nights > 1 ? "s" : ""} &times;{" "}
                {selectedRoom.pricePerNight}&euro; ={" "}
              </span>
              <span className="font-serif text-2xl text-cream">
                {total}&euro;
              </span>
            </div>
          )}

          <button
            type="button"
            onClick={() => setStep(2)}
            disabled={!form.room_slug || !form.check_in || !form.check_out}
            className="w-full text-[11px] tracking-luxury uppercase text-cream border border-cream/30 py-3.5 hover:bg-cream hover:text-dark transition-all duration-500 disabled:opacity-30 disabled:cursor-not-allowed"
          >
            Continuer
          </button>
        </div>
      )}

      {/* Step 2 */}
      {step === 2 && (
        <div className="space-y-6">
          <div>
            <label className={labelClass}>Nom complet</label>
            <input
              type="text"
              value={form.guest_name}
              onChange={(e) => update("guest_name", e.target.value)}
              className={inputClass}
              required
            />
          </div>
          <div>
            <label className={labelClass}>Email</label>
            <input
              type="email"
              value={form.guest_email}
              onChange={(e) => update("guest_email", e.target.value)}
              className={inputClass}
              required
            />
          </div>
          <div>
            <label className={labelClass}>Téléphone</label>
            <input
              type="tel"
              value={form.guest_phone}
              onChange={(e) => update("guest_phone", e.target.value)}
              className={inputClass}
              required
            />
          </div>
          <div>
            <label className={labelClass}>
              Demandes particulières (optionnel)
            </label>
            <textarea
              value={form.special_requests}
              onChange={(e) => update("special_requests", e.target.value)}
              rows={3}
              className={`${inputClass} resize-none`}
            />
          </div>

          <div className="flex gap-4">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="flex-1 text-[11px] tracking-luxury uppercase text-cream/50 border border-cream/15 py-3.5 hover:text-cream hover:border-cream/30 transition-all duration-300"
            >
              Retour
            </button>
            <button
              type="button"
              onClick={() => setStep(3)}
              disabled={
                !form.guest_name || !form.guest_email || !form.guest_phone
              }
              className="flex-1 text-[11px] tracking-luxury uppercase text-cream border border-cream/30 py-3.5 hover:bg-cream hover:text-dark transition-all duration-500 disabled:opacity-30 disabled:cursor-not-allowed"
            >
              Continuer
            </button>
          </div>
        </div>
      )}

      {/* Step 3 */}
      {step === 3 && (
        <div className="space-y-6">
          <div className="border border-cream/10 p-8 space-y-4 text-[13px]">
            <p className="text-[10px] tracking-luxury uppercase text-gold-accent mb-4">
              Récapitulatif
            </p>
            <div className="flex justify-between">
              <span className="text-cream/40">Hébergement</span>
              <span className="text-cream/70">{selectedRoom?.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-cream/40">Dates</span>
              <span className="text-cream/70">
                {form.check_in} &rarr; {form.check_out}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-cream/40">Durée</span>
              <span className="text-cream/70">
                {nights} nuit{nights > 1 ? "s" : ""}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-cream/40">Personnes</span>
              <span className="text-cream/70">{form.num_guests}</span>
            </div>
            <div className="border-t border-cream/5 my-2" />
            <div className="flex justify-between">
              <span className="text-cream/40">Nom</span>
              <span className="text-cream/70">{form.guest_name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-cream/40">Email</span>
              <span className="text-cream/70">{form.guest_email}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-cream/40">Téléphone</span>
              <span className="text-cream/70">{form.guest_phone}</span>
            </div>
            {form.special_requests && (
              <div>
                <span className="text-cream/40">Demandes : </span>
                <span className="text-cream/70">{form.special_requests}</span>
              </div>
            )}
            <div className="border-t border-cream/5 my-2" />
            <div className="flex justify-between items-baseline">
              <span className="text-cream/40">Total</span>
              <span className="font-serif text-2xl text-cream">
                {total}&euro;
              </span>
            </div>
          </div>

          <div className="flex gap-4">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="flex-1 text-[11px] tracking-luxury uppercase text-cream/50 border border-cream/15 py-3.5 hover:text-cream hover:border-cream/30 transition-all duration-300"
            >
              Retour
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 text-[11px] tracking-luxury uppercase text-cream border border-cream/30 py-3.5 hover:bg-cream hover:text-dark transition-all duration-500 disabled:opacity-50"
            >
              {loading ? "Envoi..." : "Confirmer"}
            </button>
          </div>
        </div>
      )}
    </form>
  );
}
