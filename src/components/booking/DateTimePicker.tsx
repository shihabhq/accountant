"use client";

import { useState, useEffect, useCallback } from "react";
import {
  format,
  addMonths,
  subMonths,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  getDay,
  isSameDay,
  isBefore,
  isWeekend,
  startOfDay,
} from "date-fns";
import { it } from "date-fns/locale";
import { ChevronLeft, ChevronRight, Clock } from "lucide-react";

type Slot = {
  startsAt: string;
  endsAt: string;
  label: string;
};

export function DateTimePicker({
  onSelect,
}: {
  onSelect: (slot: { startsAt: string; label: string }) => void;
}) {
  const [month, setMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [slots, setSlots] = useState<Slot[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const today = startOfDay(new Date());

  const fetchSlots = useCallback(async (date: Date) => {
    setLoading(true);
    setError(null);
    setSlots([]);
    try {
      const dateStr = format(date, "yyyy-MM-dd");
      const res = await fetch(`/api/availability?date=${dateStr}`);
      if (!res.ok) throw new Error("Errore nel recupero degli slot");
      const data = await res.json();
      setSlots(data.slots ?? []);
    } catch {
      setError("Impossibile caricare gli orari. Riprova.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (selectedDate && !isWeekend(selectedDate)) fetchSlots(selectedDate);
    if (selectedDate && isWeekend(selectedDate)) {
      setSlots([]);
      setLoading(false);
      setError(null);
    }
  }, [selectedDate, fetchSlots]);

  const daysInMonth = eachDayOfInterval({
    start: startOfMonth(month),
    end: endOfMonth(month),
  });

  const firstDayOfWeek = (getDay(startOfMonth(month)) + 6) % 7; // Mon=0

  return (
    <div>
      <h2
        className="font-display font-medium mb-2"
        style={{ fontSize: "22px", color: "var(--color-ink)" }}
      >
        Scegli data e orario
      </h2>
      <p className="mb-8 text-sm" style={{ color: "var(--color-ink-muted)" }}>
        Tutti gli orari sono in ora italiana (Europe/Rome).
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Calendar */}
        <div>
          {/* Month navigation */}
          <div className="flex items-center justify-between mb-6">
            <button
              onClick={() => setMonth(subMonths(month, 1))}
              className="p-2 rounded-[6px] transition-colors hover:bg-[var(--color-accent-soft)]"
              style={{ color: "var(--color-ink-muted)" }}
              aria-label="Mese precedente"
            >
              <ChevronLeft size={18} />
            </button>
            <p
              className="font-medium capitalize"
              style={{ color: "var(--color-ink)" }}
            >
              {format(month, "MMMM yyyy", { locale: it })}
            </p>
            <button
              onClick={() => setMonth(addMonths(month, 1))}
              className="p-2 rounded-[6px] transition-colors hover:bg-[var(--color-accent-soft)]"
              style={{ color: "var(--color-ink-muted)" }}
              aria-label="Mese successivo"
            >
              <ChevronRight size={18} />
            </button>
          </div>

          {/* Day labels */}
          <div className="grid grid-cols-7 mb-2">
            {["Lu", "Ma", "Me", "Gi", "Ve", "Sa", "Do"].map((d) => (
              <div
                key={d}
                className="text-center text-xs py-1 font-medium"
                style={{ color: "var(--color-ink-soft)" }}
              >
                {d}
              </div>
            ))}
          </div>

          {/* Day grid */}
          <div className="grid grid-cols-7 gap-1">
            {Array.from({ length: firstDayOfWeek }).map((_, i) => (
              <div key={`empty-${i}`} />
            ))}
            {daysInMonth.map((day) => {
              const isPast = isBefore(day, today);
              const isSelected = selectedDate
                ? isSameDay(day, selectedDate)
                : false;

              return (
                <button
                  key={day.toISOString()}
                  onClick={() => !isPast && setSelectedDate(day)}
                  disabled={isPast}
                  className="aspect-square rounded-[6px] text-sm font-medium transition-colors disabled:cursor-not-allowed"
                  style={{
                    backgroundColor: isSelected
                      ? "var(--color-primary)"
                      : "transparent",
                    color: isPast
                      ? "var(--color-ink-soft)"
                      : isSelected
                      ? "var(--color-ink-inverse)"
                      : "var(--color-ink)",
                  }}
                  aria-label={format(day, "d MMMM yyyy", { locale: it })}
                  aria-pressed={isSelected}
                  onMouseEnter={(e) => {
                    if (!isPast && !isSelected)
                      e.currentTarget.style.backgroundColor =
                        "var(--color-accent-soft)";
                  }}
                  onMouseLeave={(e) => {
                    if (!isSelected)
                      e.currentTarget.style.backgroundColor = "transparent";
                  }}
                >
                  {format(day, "d")}
                </button>
              );
            })}
          </div>
        </div>

        {/* Slot list */}
        <div>
          {!selectedDate ? (
            <div
              className="rounded-[12px] border p-6 text-center"
              style={{
                borderColor: "var(--color-border)",
                backgroundColor: "var(--color-bg-elevated)",
              }}
            >
              <Clock
                size={32}
                className="mx-auto mb-3"
                style={{ color: "var(--color-ink-soft)" }}
              />
              <p
                className="text-sm"
                style={{ color: "var(--color-ink-muted)" }}
              >
                Seleziona una data per vedere gli orari disponibili.
              </p>
            </div>
          ) : (
            <>
              <p
                className="font-medium mb-4 capitalize"
                style={{ color: "var(--color-ink)" }}
              >
                {format(selectedDate, "EEEE d MMMM", { locale: it })}
              </p>

              {loading && (
                <p
                  className="text-sm"
                  style={{ color: "var(--color-ink-muted)" }}
                >
                  Caricamento orari…
                </p>
              )}

              {error && (
                <p
                  className="text-sm"
                  style={{ color: "var(--color-error)" }}
                >
                  {error}
                </p>
              )}

              {!loading && !error && slots.length === 0 && (
                <div
                  className="rounded-[12px] border p-5 text-sm"
                  style={{
                    borderColor: "var(--color-border)",
                    backgroundColor: "var(--color-bg-elevated)",
                    color: "var(--color-ink-muted)",
                  }}
                >
                  {isWeekend(selectedDate) ? (
                    <>
                      <p className="font-medium mb-1" style={{ color: "var(--color-ink)" }}>
                        Weekend
                      </p>
                      <p>Lo studio è chiuso sabato e domenica. Scegli un giorno feriale.</p>
                    </>
                  ) : (
                    <p>Nessun orario disponibile per questa data.</p>
                  )}
                </div>
              )}

              {!loading && slots.length > 0 && (
                <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-3 gap-2">
                  {slots.map((slot) => (
                    <button
                      key={slot.startsAt}
                      onClick={() =>
                        onSelect({
                          startsAt: slot.startsAt,
                          label: `${format(selectedDate, "d MMM", { locale: it })} ore ${slot.label}`,
                        })
                      }
                      className="h-11 rounded-[10px] text-sm font-medium border transition-colors"
                      style={{
                        borderColor: "var(--color-border-strong)",
                        color: "var(--color-ink)",
                        backgroundColor: "var(--color-bg-elevated)",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor =
                          "var(--color-primary)";
                        e.currentTarget.style.color =
                          "var(--color-ink-inverse)";
                        e.currentTarget.style.borderColor =
                          "var(--color-primary)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor =
                          "var(--color-bg-elevated)";
                        e.currentTarget.style.color = "var(--color-ink)";
                        e.currentTarget.style.borderColor =
                          "var(--color-border-strong)";
                      }}
                    >
                      {slot.label}
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
