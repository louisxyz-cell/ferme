import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { room_slug, check_in, check_out, guest_name, guest_email, guest_phone, num_guests, special_requests } = body;

    // Basic validation
    if (!room_slug || !check_in || !check_out || !guest_name || !guest_email || !guest_phone) {
      return NextResponse.json(
        { error: "Tous les champs obligatoires doivent être remplis." },
        { status: 400 }
      );
    }

    // If Supabase is configured, save to database
    if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
      const { createClient } = await import("@supabase/supabase-js");
      const supabase = createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
      );

      const { error } = await supabase.from("bookings").insert({
        room_slug,
        check_in,
        check_out,
        guest_name,
        guest_email,
        guest_phone,
        num_guests,
        special_requests: special_requests || null,
        status: "pending",
      });

      if (error) {
        console.error("Supabase error:", error);
        return NextResponse.json(
          { error: "Erreur lors de l'enregistrement." },
          { status: 500 }
        );
      }
    } else {
      // No Supabase: just log the booking
      console.log("New booking (no DB):", {
        room_slug,
        check_in,
        check_out,
        guest_name,
        guest_email,
        num_guests,
      });
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Erreur serveur." },
      { status: 500 }
    );
  }
}
