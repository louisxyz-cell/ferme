import type { Metadata } from "next";
import { Suspense } from "react";
import BookingForm from "@/components/BookingForm";

export const metadata: Metadata = {
  title: "Réservation",
  description:
    "Réservez votre séjour à La Ferme, maison d'hôtes de charme en Provence. Choisissez vos dates et votre chambre.",
};

export default function ReservationPage() {
  return (
    <>
      <section className="py-20 px-6 bg-ivory text-center">
        <h1 className="font-serif text-4xl md:text-5xl text-charcoal mb-4">
          Réservation
        </h1>
        <p className="text-charcoal-light max-w-xl mx-auto">
          Choisissez votre chambre et vos dates pour réserver votre séjour en
          Provence.
        </p>
      </section>

      <section className="py-16 px-6">
        <Suspense fallback={<div className="text-center text-charcoal-light">Chargement...</div>}>
          <BookingForm />
        </Suspense>
      </section>
    </>
  );
}
