import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { AdminCalendar } from "@/components/admin/AdminCalendar";

export const metadata: Metadata = { title: "Calendario — Admin" };

export default async function CalendarioPage() {
  const supabase = await createClient();

  // Fetch 3 months of appointments
  const start = new Date();
  start.setMonth(start.getMonth() - 1);
  const end = new Date();
  end.setMonth(end.getMonth() + 3);

  const { data: appointments } = await supabase
    .from("appointments")
    .select("id, starts_at, ends_at, client_name, status, meeting_type, services(name)")
    .gte("starts_at", start.toISOString())
    .lte("starts_at", end.toISOString())
    .not("status", "eq", "cancelled")
    .order("starts_at");

  const events = (appointments ?? []).map((appt) => {
    const svcRaw = appt.services;
    const service = (Array.isArray(svcRaw) ? svcRaw[0] : svcRaw) as { name: string } | null | undefined;
    return {
      id: appt.id,
      title: `${appt.client_name} — ${service?.name ?? ""}`,
      start: new Date(appt.starts_at),
      end: new Date(appt.ends_at),
      resource: {
        status: appt.status,
        clientName: appt.client_name,
        serviceName: service?.name,
        meetingType: appt.meeting_type,
      },
    };
  });

  return (
    <div>
      <h1
        className="font-display font-medium mb-8"
        style={{ fontSize: "28px", color: "var(--color-ink)" }}
      >
        Calendario
      </h1>
      <AdminCalendar events={events} />
    </div>
  );
}
