import type { Metadata } from "next";
import { Suspense } from "react";
import BookingForm from "@/components/BookingForm";

export const metadata: Metadata = {
  title: "Réservation",
  description:
    "Réservez votre séjour à La Ferme, maison d'hôtes de charme à Forcalquier. Choisissez vos dates et votre hébergement.",
};

export default function ReservationPage() {
  return (
    <>
      <section className="pt-40 pb-20 px-8 text-center">
        <p className="text-[10px] tracking-luxury uppercase text-gold-accent mb-6">
          Votre séjour
        </p>
        <h1 className="font-serif text-5xl md:text-6xl font-light text-cream mb-6">
          Réservation
        </h1>
        <div className="divider mx-auto mb-8" />
        <p className="text-[14px] text-cream/50 max-w-lg mx-auto leading-relaxed">
          Choisissez votre hébergement et vos dates pour réserver votre séjour
          en Haute-Provence.
        </p>
      </section>

      <section className="pb-32 px-8">
        <Suspense
          fallback={
            <div className="text-center text-cream/40">Chargement...</div>
          }
        >
          <BookingForm />
        </Suspense>
      </section>
    </>
  );
}
