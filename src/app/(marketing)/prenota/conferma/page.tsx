import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { format } from "date-fns";
import { it } from "date-fns/locale";
import { toZonedTime } from "date-fns-tz";

export const metadata: Metadata = {
  title: "Prenotazione confermata",
};

const TZ = "Europe/Rome";

const meetingTypeLabels: Record<string, string> = {
  in_person: "In studio",
  video: "Videochiamata",
  phone: "Telefono",
};

export default async function ConfermaPage({
  searchParams,
}: {
  searchParams: Promise<{ id?: string }>;
}) {
  const { id } = await searchParams;

  let appointment: {
    id: string;
    starts_at: string;
    ends_at: string;
    meeting_type: string;
    client_name: string;
    ics_uid: string;
    services: { name: string } | null;
  } | null = null;

  if (id) {
    const supabase = await createClient();
    const { data } = await supabase
      .from("appointments")
      .select("id, starts_at, ends_at, meeting_type, client_name, ics_uid, services(name)")
      .eq("id", id)
      .single();
    if (data) {
      const svcRaw = data.services;
      const svc = Array.isArray(svcRaw) ? svcRaw[0] : svcRaw;
      appointment = {
        id: data.id as string,
        starts_at: data.starts_at as string,
        ends_at: data.ends_at as string,
        meeting_type: data.meeting_type as string,
        client_name: data.client_name as string,
        ics_uid: data.ics_uid as string,
        services: svc ? { name: (svc as { name: string }).name } : null,
      };
    }
  }

  const romeStart = appointment
    ? toZonedTime(new Date(appointment.starts_at), TZ)
    : null;

  const dateLabel = romeStart
    ? format(romeStart, "EEEE d MMMM yyyy", { locale: it })
    : null;
  const timeLabel = romeStart ? format(romeStart, "HH:mm") : null;

  return (
    <section className="section-py">
      <div
        className="mx-auto container-px text-center"
        style={{ maxWidth: "560px" }}
      >
        <CheckCircle
          size={64}
          className="mx-auto mb-6"
          style={{ color: "var(--color-success)" }}
        />
        <h1
          className="font-display font-medium mb-3"
          style={{ fontSize: "clamp(26px, 4vw, 36px)", color: "var(--color-ink)" }}
        >
          Prenotazione confermata
        </h1>
        <p
          className="mb-12 text-lg"
          style={{ color: "var(--color-ink-muted)" }}
        >
          Riceverai una email di conferma a breve con tutti i dettagli.
        </p>

        {appointment && (
          <div
            className="rounded-[16px] border p-6 sm:p-8 text-left mb-8"
            style={{
              backgroundColor: "var(--color-bg-elevated)",
              borderColor: "var(--color-border)",
            }}
          >
            <p
              className="eyebrow mb-4"
              style={{ color: "var(--color-ink-soft)" }}
            >
              Riepilogo
            </p>
            <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
              <dt style={{ color: "var(--color-ink-muted)" }}>Servizio</dt>
              <dd style={{ color: "var(--color-ink)" }}>
                {appointment.services?.name ?? "—"}
              </dd>

              <dt style={{ color: "var(--color-ink-muted)" }}>Data</dt>
              <dd style={{ color: "var(--color-ink)" }} className="capitalize">
                {dateLabel}
              </dd>

              <dt style={{ color: "var(--color-ink-muted)" }}>Ora</dt>
              <dd style={{ color: "var(--color-ink)" }}>{timeLabel}</dd>

              <dt style={{ color: "var(--color-ink-muted)" }}>Modalità</dt>
              <dd style={{ color: "var(--color-ink)" }}>
                {meetingTypeLabels[appointment.meeting_type] ??
                  appointment.meeting_type}
              </dd>

              <dt style={{ color: "var(--color-ink-muted)" }}>Contatto</dt>
              <dd>
                <a
                  href="mailto:prenotazioni@praticamente.it"
                  className="text-sm"
                  style={{ color: "var(--color-accent)" }}
                >
                  prenotazioni@praticamente.it
                </a>
              </dd>
            </dl>
          </div>
        )}

        {appointment && (
          <a
            href={`/api/ics/${appointment.id}`}
            className="inline-flex h-11 items-center rounded-[10px] px-6 text-sm font-medium border mb-4 transition-colors"
            style={{
              borderColor: "var(--color-border-strong)",
              color: "var(--color-ink)",
            }}
            download
          >
            Aggiungi al calendario (.ics)
          </a>
        )}

        <p
          className="text-sm"
          style={{ color: "var(--color-ink-muted)" }}
        >
          Hai bisogno di disdire o spostare? Scrivi a{" "}
          <a
            href="mailto:prenotazioni@praticamente.it"
            style={{ color: "var(--color-accent)" }}
          >
            prenotazioni@praticamente.it
          </a>
          .
        </p>

        <div className="mt-12">
          <Link
            href="/"
            className="text-sm font-medium"
            style={{ color: "var(--color-ink-muted)" }}
          >
            ← Torna alla home
          </Link>
        </div>
      </div>
    </section>
  );
}
