import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { format, startOfDay, endOfDay, startOfWeek, endOfWeek } from "date-fns";
import { it } from "date-fns/locale";
import { toZonedTime } from "date-fns-tz";
import Link from "next/link";
import { Calendar, Clock, AlertCircle } from "lucide-react";

export const metadata: Metadata = { title: "Dashboard — Admin" };

const TZ = "Europe/Rome";

const statusLabels: Record<string, string> = {
  pending: "In attesa",
  confirmed: "Confermato",
  cancelled: "Annullato",
  completed: "Completato",
  no_show: "Non presentato",
};

const statusColors: Record<string, string> = {
  pending: "var(--color-warning)",
  confirmed: "var(--color-success)",
  cancelled: "var(--color-error)",
  completed: "var(--color-info)",
  no_show: "var(--color-ink-soft)",
};

export default async function DashboardPage() {
  const supabase = await createClient();
  const nowRome = toZonedTime(new Date(), TZ);
  const todayStart = startOfDay(nowRome);
  const todayEnd = endOfDay(nowRome);
  const weekStart = startOfWeek(nowRome, { weekStartsOn: 1 });
  const weekEnd = endOfWeek(nowRome, { weekStartsOn: 1 });

  const [todayRes, weekRes, pendingRes, todayApptRes] = await Promise.all([
    supabase
      .from("appointments")
      .select("id", { count: "exact", head: true })
      .gte("starts_at", todayStart.toISOString())
      .lte("starts_at", todayEnd.toISOString())
      .in("status", ["confirmed", "pending"]),
    supabase
      .from("appointments")
      .select("id", { count: "exact", head: true })
      .gte("starts_at", weekStart.toISOString())
      .lte("starts_at", weekEnd.toISOString())
      .in("status", ["confirmed", "pending"]),
    supabase
      .from("appointments")
      .select("id", { count: "exact", head: true })
      .eq("status", "pending"),
    supabase
      .from("appointments")
      .select("id, starts_at, ends_at, client_name, status, meeting_type, services(name)")
      .gte("starts_at", todayStart.toISOString())
      .lte("starts_at", todayEnd.toISOString())
      .in("status", ["confirmed", "pending"])
      .order("starts_at"),
  ]);

  const stats = [
    { label: "Oggi", value: todayRes.count ?? 0, icon: Calendar, color: "var(--color-primary)" },
    { label: "Questa settimana", value: weekRes.count ?? 0, icon: Clock, color: "var(--color-info)" },
    { label: "In attesa di conferma", value: pendingRes.count ?? 0, icon: AlertCircle, color: "var(--color-warning)" },
  ];

  const todayAppointments = todayApptRes.data ?? [];

  return (
    <div>
      <h1
        className="font-display font-medium mb-8"
        style={{ fontSize: "28px", color: "var(--color-ink)" }}
      >
        Dashboard
      </h1>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
        {stats.map(({ label, value, icon: Icon, color }) => (
          <div
            key={label}
            className="rounded-[16px] border p-6"
            style={{
              backgroundColor: "var(--color-bg-elevated)",
              borderColor: "var(--color-border)",
              boxShadow: "var(--shadow-sm)",
            }}
          >
            <div className="flex items-start justify-between mb-4">
              <p className="text-sm" style={{ color: "var(--color-ink-muted)" }}>
                {label}
              </p>
              <Icon size={18} style={{ color }} />
            </div>
            <p
              className="font-display font-medium"
              style={{ fontSize: "36px", color: "var(--color-ink)" }}
            >
              {value}
            </p>
          </div>
        ))}
      </div>

      {/* Today's appointments */}
      <h2
        className="font-medium mb-4"
        style={{ fontSize: "16px", color: "var(--color-ink)" }}
      >
        Appuntamenti di oggi —{" "}
        {format(nowRome, "EEEE d MMMM", { locale: it })}
      </h2>

      {todayAppointments.length === 0 ? (
        <p className="text-sm" style={{ color: "var(--color-ink-muted)" }}>
          Nessun appuntamento per oggi.
        </p>
      ) : (
        <div className="flex flex-col gap-3">
          {todayAppointments.map((appt) => {
            const romeStart = toZonedTime(new Date(appt.starts_at), TZ);
            const romeEnd = toZonedTime(new Date(appt.ends_at), TZ);
            const svcRaw = appt.services;
            const service = (Array.isArray(svcRaw) ? svcRaw[0] : svcRaw) as { name: string } | null | undefined;
            return (
              <Link
                key={appt.id}
                href={`/admin/appuntamenti/${appt.id}`}
                className="rounded-[10px] border p-4 flex items-center justify-between transition-shadow"
                style={{
                  backgroundColor: "var(--color-bg-elevated)",
                  borderColor: "var(--color-border)",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.boxShadow = "var(--shadow-md)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.boxShadow = "none")
                }
              >
                <div>
                  <p className="font-medium text-sm" style={{ color: "var(--color-ink)" }}>
                    {appt.client_name}
                  </p>
                  <p className="text-xs mt-0.5" style={{ color: "var(--color-ink-muted)" }}>
                    {service?.name} · {format(romeStart, "HH:mm")}–{format(romeEnd, "HH:mm")}
                  </p>
                </div>
                <span
                  className="text-xs font-medium px-2.5 py-1 rounded-pill"
                  style={{
                    backgroundColor: `${statusColors[appt.status]}20`,
                    color: statusColors[appt.status],
                  }}
                >
                  {statusLabels[appt.status]}
                </span>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
