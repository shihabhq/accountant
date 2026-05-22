"use client";

import { useState, useCallback } from "react";
import { Calendar, dateFnsLocalizer, type View } from "react-big-calendar";
import {
  format,
  parse,
  startOfWeek,
  getDay,
} from "date-fns";
import { it } from "date-fns/locale";
import "react-big-calendar/lib/css/react-big-calendar.css";
import { useRouter } from "next/navigation";

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek: (date: Date) => startOfWeek(date, { weekStartsOn: 1 }),
  getDay,
  locales: { it },
});

type CalendarEvent = {
  id: string;
  title: string;
  start: Date;
  end: Date;
  resource: {
    status: string;
    clientName: string;
    serviceName?: string;
    meetingType: string;
  };
};

const statusColors: Record<string, string> = {
  pending: "#B98A2A",
  confirmed: "#4A7C59",
  completed: "#4A6B7C",
  no_show: "#8A8F8C",
};

export function AdminCalendar({ events }: { events: CalendarEvent[] }) {
  const [view, setView] = useState<View>("month");
  const [date, setDate] = useState(new Date());
  const router = useRouter();

  const eventStyleGetter = useCallback(
    (event: CalendarEvent) => ({
      style: {
        backgroundColor:
          statusColors[event.resource.status] ?? "var(--color-primary)",
        border: "none",
        borderRadius: "4px",
        color: "white",
        fontSize: "12px",
      },
    }),
    []
  );

  const handleSelectEvent = useCallback(
    (event: CalendarEvent) => {
      router.push(`/admin/appuntamenti/${event.id}`);
    },
    [router]
  );

  const messages = {
    month: "Mese",
    week: "Settimana",
    day: "Giorno",
    today: "Oggi",
    previous: "‹",
    next: "›",
    noEventsInRange: "Nessun appuntamento in questo periodo.",
    allDay: "Tutto il giorno",
    showMore: (n: number) => `+${n} altri`,
  };

  return (
    <div
      style={{
        height: "calc(100vh - 220px)",
        minHeight: "500px",
      }}
    >
      <style>{`
        .rbc-calendar {
          font-family: var(--font-inter, system-ui, sans-serif);
          font-size: 13px;
          color: var(--color-ink);
          background: var(--color-bg-elevated);
          border-radius: 16px;
          border: 1px solid var(--color-border);
          overflow: hidden;
        }
        .rbc-toolbar button {
          color: var(--color-ink-muted);
          border: 1px solid var(--color-border);
          border-radius: 6px;
          padding: 4px 10px;
        }
        .rbc-toolbar button.rbc-active {
          background-color: var(--color-primary);
          color: var(--color-ink-inverse);
          border-color: var(--color-primary);
        }
        .rbc-header {
          color: var(--color-ink-muted);
          border-bottom: 1px solid var(--color-border);
          padding: 6px 0;
        }
        .rbc-today {
          background-color: var(--color-accent-soft);
        }
        .rbc-off-range-bg {
          background-color: var(--color-bg);
        }
        .rbc-event:focus {
          outline: 2px solid var(--color-accent);
        }
      `}</style>
      <Calendar
        localizer={localizer}
        events={events}
        view={view}
        onView={setView}
        date={date}
        onNavigate={setDate}
        culture="it"
        messages={messages}
        eventPropGetter={eventStyleGetter}
        onSelectEvent={handleSelectEvent}
        style={{ height: "100%" }}
      />
    </div>
  );
}
