import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import { format } from "date-fns";
import { it } from "date-fns/locale";
import { toZonedTime } from "date-fns-tz";
import Link from "next/link";
import { AppointmentActions } from "@/components/admin/AppointmentActions";

export const metadata: Metadata = { title: "Appuntamento — Admin" };

const TZ = "Europe/Rome";

const meetingTypeLabels: Record<string, string> = {
  in_person: "In studio",
  video: "Videochiamata",
  phone: "Telefono",
};

const statusLabels: Record<string, string> = {
  pending: "In attesa",
  confirmed: "Confermato",
  cancelled: "Annullato",
  completed: "Completato",
  no_show: "Non presentato",
};

export default async function AppointmentPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: appt } = await supabase
    .from("appointments")
    .select("*, services(name, duration_minutes)")
    .eq("id", id)
    .single();

  if (!appt) notFound();

  const romeStart = toZonedTime(new Date(appt.starts_at), TZ);
  const romeEnd = toZonedTime(new Date(appt.ends_at), TZ);
  const service = appt.services as { name: string; duration_minutes: number } | null;

  return (
    <div className="max-w-[640px]">
      <Link
        href="/admin/calendario"
        className="text-sm mb-6 inline-block"
        style={{ color: "var(--color-ink-muted)" }}
      >
        ← Torna al calendario
      </Link>

      <div className="flex items-start justify-between mb-8">
        <h1
          className="font-display font-medium"
          style={{ fontSize: "24px", color: "var(--color-ink)" }}
        >
          {appt.client_name}
        </h1>
        <span
          className="text-xs font-medium px-3 py-1.5 rounded-pill"
          style={{
            backgroundColor: "var(--color-accent-soft)",
            color: "var(--color-ink)",
          }}
        >
          {statusLabels[appt.status] ?? appt.status}
        </span>
      </div>

      <div
        className="rounded-[16px] border p-6 mb-6"
        style={{
          backgroundColor: "var(--color-bg-elevated)",
          borderColor: "var(--color-border)",
        }}
      >
        <dl className="grid grid-cols-2 gap-x-4 gap-y-4 text-sm">
          <dt style={{ color: "var(--color-ink-muted)" }}>Servizio</dt>
          <dd style={{ color: "var(--color-ink)" }}>{service?.name ?? "—"}</dd>

          <dt style={{ color: "var(--color-ink-muted)" }}>Data</dt>
          <dd style={{ color: "var(--color-ink)" }} className="capitalize">
            {format(romeStart, "EEEE d MMMM yyyy", { locale: it })}
          </dd>

          <dt style={{ color: "var(--color-ink-muted)" }}>Orario</dt>
          <dd style={{ color: "var(--color-ink)" }}>
            {format(romeStart, "HH:mm")}–{format(romeEnd, "HH:mm")}
          </dd>

          <dt style={{ color: "var(--color-ink-muted)" }}>Modalità</dt>
          <dd style={{ color: "var(--color-ink)" }}>
            {meetingTypeLabels[appt.meeting_type] ?? appt.meeting_type}
          </dd>

          <dt style={{ color: "var(--color-ink-muted)" }}>Email</dt>
          <dd>
            <a
              href={`mailto:${appt.client_email}`}
              style={{ color: "var(--color-accent)" }}
              className="text-sm"
            >
              {appt.client_email}
            </a>
          </dd>

          {appt.client_phone && (
            <>
              <dt style={{ color: "var(--color-ink-muted)" }}>Telefono</dt>
              <dd style={{ color: "var(--color-ink)" }}>{appt.client_phone}</dd>
            </>
          )}

          {appt.notes && (
            <>
              <dt style={{ color: "var(--color-ink-muted)" }}>Note</dt>
              <dd
                className="leading-relaxed"
                style={{ color: "var(--color-ink)" }}
              >
                {appt.notes}
              </dd>
            </>
          )}
        </dl>
      </div>

      <AppointmentActions appointmentId={appt.id} currentStatus={appt.status} />
    </div>
  );
}
