import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { generateIcs } from "@/lib/ics";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: appt } = await supabase
    .from("appointments")
    .select("*, services(name)")
    .eq("id", id)
    .single();

  if (!appt) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const service = appt.services as { name: string } | null;
  const ics = generateIcs({
    uid: appt.ics_uid,
    summary: `${service?.name ?? "Appuntamento"} — PraticaMente`,
    description: `Appuntamento con lo studio PraticaMente.`,
    startsAt: new Date(appt.starts_at),
    endsAt: new Date(appt.ends_at),
    organizerEmail: process.env.EMAIL_FROM ?? "prenotazioni@praticamente.it",
    organizerName: "PraticaMente",
  });

  return new NextResponse(ics, {
    status: 200,
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": `attachment; filename="appuntamento.ics"`,
    },
  });
}
