import { NextRequest, NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase/server";
import { generateSlots } from "@/lib/booking/slots";
import { sendBookingConfirmation, sendBookingNotification } from "@/lib/email/send";
import { generateIcs } from "@/lib/ics";
import { z } from "zod";
import { parseISO } from "date-fns";

// Fixed session duration — matches /api/availability
const SESSION_MINUTES = 60;

// Simple in-memory rate limiter (per-edge-runtime instance)
const rateMap = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateMap.set(ip, { count: 1, resetAt: now + 60_000 });
    return false;
  }
  if (entry.count >= 5) return true;
  entry.count += 1;
  return false;
}

const bodySchema = z.object({
  service_slug: z.string().min(1),
  starts_at: z.string().datetime({ offset: true }),
  meeting_type: z.enum(["in_person", "video", "phone"]),
  client: z.object({
    nome: z.string().min(1, "Il nome è obbligatorio"),
    email: z.string().email("Email non valida"),
    telefono: z.string().optional(),
    note: z.string().optional(),
  }),
});

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Troppe richieste. Riprova tra un minuto." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Body non valido" }, { status: 400 });
  }

  const parsed = bodySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Dati non validi", issues: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const { service_slug, starts_at, meeting_type, client } = parsed.data;
  const supabase = await createServiceClient();

  // Fetch service for display/records only (not for duration)
  const { data: service, error: serviceError } = await supabase
    .from("services")
    .select("id, name, is_active")
    .eq("slug", service_slug)
    .single();

  if (serviceError || !service || !service.is_active) {
    return NextResponse.json({ error: "Servizio non trovato" }, { status: 404 });
  }

  // Re-validate slot availability using fixed SESSION_MINUTES
  const startsAtDate = parseISO(starts_at);
  const date = `${startsAtDate.getFullYear()}-${String(startsAtDate.getMonth() + 1).padStart(2, "0")}-${String(startsAtDate.getDate()).padStart(2, "0")}`;

  const dayOfWeek = startsAtDate.getDay();

  const { data: override } = await supabase
    .from("availability_overrides")
    .select("is_blocked, start_time, end_time")
    .eq("date", date)
    .maybeSingle();

  let window: { startTime: string; endTime: string } | null = null;
  if (override) {
    if (!override.is_blocked && override.start_time && override.end_time) {
      window = {
        startTime: override.start_time.slice(0, 5),
        endTime: override.end_time.slice(0, 5),
      };
    }
  } else {
    const { data: rules } = await supabase
      .from("availability_rules")
      .select("start_time, end_time")
      .eq("day_of_week", dayOfWeek)
      .eq("is_active", true)
      .order("start_time");

    if (rules && rules.length > 0) {
      window = {
        startTime: rules[0].start_time.slice(0, 5),
        endTime: rules[rules.length - 1].end_time.slice(0, 5),
      };
    }
  }

  const startOfDay = `${date}T00:00:00.000Z`;
  const endOfDay = `${date}T23:59:59.999Z`;
  const { data: existing } = await supabase
    .from("appointments")
    .select("starts_at, ends_at")
    .gte("starts_at", startOfDay)
    .lte("starts_at", endOfDay)
    .in("status", ["pending", "confirmed"]);

  const slots = generateSlots({
    date,
    durationMinutes: SESSION_MINUTES,
    window,
    existingAppointments: existing ?? [],
  });

  const slotValid = slots.some((s) => s.startsAt === starts_at);
  if (!slotValid) {
    return NextResponse.json(
      {
        error: "Lo slot selezionato non è più disponibile.",
        available_slots: slots,
      },
      { status: 409 }
    );
  }

  // Compute ends_at using fixed session duration
  const endsAt = new Date(
    startsAtDate.getTime() + SESSION_MINUTES * 60_000
  );

  // Insert appointment
  const { data: appointment, error: insertError } = await supabase
    .from("appointments")
    .insert({
      service_id: service.id,
      client_name: client.nome,
      client_email: client.email,
      client_phone: client.telefono ?? null,
      starts_at: starts_at,
      ends_at: endsAt.toISOString(),
      meeting_type,
      notes: client.note ?? null,
      status: "confirmed",
    })
    .select("id, starts_at, ends_at, ics_uid")
    .single();

  if (insertError || !appointment) {
    if (insertError?.code === "23505") {
      return NextResponse.json(
        { error: "Lo slot è stato appena prenotato da qualcun altro. Scegline un altro." },
        { status: 409 }
      );
    }
    return NextResponse.json(
      { error: "Errore durante la prenotazione. Riprova." },
      { status: 500 }
    );
  }

  // Generate ICS
  const icsContent = generateIcs({
    uid: appointment.ics_uid,
    summary: `${service.name} — PraticaMente`,
    description: `Appuntamento con lo studio PraticaMente.\nServizio: ${service.name}\nModalità: ${meeting_type}`,
    startsAt: startsAtDate,
    endsAt,
    organizerEmail: process.env.EMAIL_FROM ?? "prenotazioni@praticamente.it",
    organizerName: "PraticaMente",
  });

  // Send emails (non-blocking errors)
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://praticamente.it";
  try {
    await Promise.all([
      sendBookingConfirmation(client.email, {
        clientName: client.nome,
        serviceName: service.name,
        startsAt: appointment.starts_at,
        endsAt: appointment.ends_at,
        meetingType: meeting_type,
        icsContent,
      }),
      sendBookingNotification({
        appointmentId: appointment.id,
        serviceName: service.name,
        startsAt: appointment.starts_at,
        clientName: client.nome,
        clientEmail: client.email,
        clientPhone: client.telefono,
        meetingType: meeting_type,
        notes: client.note,
        siteUrl,
      }),
    ]);
  } catch (emailError) {
    console.error("Email sending failed:", emailError);
    // Don't fail the booking because of email errors
  }

  return NextResponse.json(
    {
      id: appointment.id,
      starts_at: appointment.starts_at,
      ends_at: appointment.ends_at,
      service: { id: service.id, name: service.name },
    },
    { status: 201 }
  );
}
