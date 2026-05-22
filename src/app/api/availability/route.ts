import { NextRequest, NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase/server";
import { generateSlots } from "@/lib/booking/slots";
import { z } from "zod";

// Fixed session duration used for all slot generation
const SESSION_MINUTES = 60;

const querySchema = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
});

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const parsed = querySchema.safeParse({
    date: searchParams.get("date"),
  });

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Parametri non validi", issues: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const { date } = parsed.data;
  const supabase = await createServiceClient();

  const dateObj = new Date(date + "T00:00:00");
  const dayOfWeek = dateObj.getDay();

  // Check for override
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
    // else blocked — window stays null
  } else {
    // Use weekly rules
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

  // Fetch existing confirmed/pending appointments for the day
  const startOfDay = `${date}T00:00:00.000Z`;
  const endOfDay = `${date}T23:59:59.999Z`;

  const { data: appointments } = await supabase
    .from("appointments")
    .select("starts_at, ends_at")
    .gte("starts_at", startOfDay)
    .lte("starts_at", endOfDay)
    .in("status", ["pending", "confirmed"]);

  const slots = generateSlots({
    date,
    durationMinutes: SESSION_MINUTES,
    window,
    existingAppointments: appointments ?? [],
  });

  return NextResponse.json({ slots });
}
