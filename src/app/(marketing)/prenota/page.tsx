import type { Metadata } from "next";
import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";
import { BookingFlow } from "@/components/booking/BookingFlow";

export const metadata: Metadata = {
  title: "Prenota",
  description:
    "Prenota un appuntamento con lo studio PraticaMente. Scegli data e orario, poi inserisci i tuoi dati.",
};

export default async function PrenotaPage() {
  const supabase = await createClient();

  const { data: services } = await supabase
    .from("services")
    .select(
      "id, slug, name, duration_minutes, description, meeting_types, price_hint"
    )
    .eq("is_active", true)
    .order("display_order");

  return (
    <section style={{ padding: "64px 0" }}>
      <div
        className="mx-auto max-w-[1200px]"
        style={{ paddingLeft: "clamp(16px, 4vw, 24px)", paddingRight: "clamp(16px, 4vw, 24px)" }}
      >
        <p className="eyebrow mb-4" style={{ color: "var(--color-accent)" }}>
          Prenotazione
        </p>
        <h1
          className="font-display font-medium mb-12"
          style={{
            fontSize: "clamp(28px, 4vw, 40px)",
            color: "var(--color-ink)",
          }}
        >
          Prenota un appuntamento
        </h1>

        <Suspense
          fallback={
            <p style={{ color: "var(--color-ink-muted)" }}>Caricamento…</p>
          }
        >
          <BookingFlow services={services ?? []} />
        </Suspense>
      </div>
    </section>
  );
}
