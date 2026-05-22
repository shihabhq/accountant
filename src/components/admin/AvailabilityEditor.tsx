"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { format } from "date-fns";
import { it } from "date-fns/locale";
import { Plus, Trash2 } from "lucide-react";

const DAYS = [
  { value: 1, label: "Lunedì" },
  { value: 2, label: "Martedì" },
  { value: 3, label: "Mercoledì" },
  { value: 4, label: "Giovedì" },
  { value: 5, label: "Venerdì" },
  { value: 6, label: "Sabato" },
  { value: 0, label: "Domenica" },
];

type Rule = {
  id: string;
  day_of_week: number;
  start_time: string;
  end_time: string;
  is_active: boolean;
};

type Override = {
  id: string;
  date: string;
  start_time: string | null;
  end_time: string | null;
  is_blocked: boolean;
  reason: string | null;
};

export function AvailabilityEditor({
  rules,
  overrides,
}: {
  rules: Rule[];
  overrides: Override[];
}) {
  const router = useRouter();
  const [tab, setTab] = useState<"weekly" | "overrides">("weekly");
  const [saving, setSaving] = useState(false);

  // New rule form
  const [newRule, setNewRule] = useState({
    day_of_week: 1,
    start_time: "09:00",
    end_time: "13:00",
  });

  // New override form
  const [newOverride, setNewOverride] = useState({
    date: "",
    is_blocked: true,
    start_time: "09:00",
    end_time: "13:00",
    reason: "",
  });

  const addRule = async () => {
    setSaving(true);
    const supabase = createClient();
    await supabase.from("availability_rules").insert(newRule);
    router.refresh();
    setSaving(false);
  };

  const deleteRule = async (id: string) => {
    const supabase = createClient();
    await supabase.from("availability_rules").delete().eq("id", id);
    router.refresh();
  };

  const addOverride = async () => {
    if (!newOverride.date) return;
    setSaving(true);
    const supabase = createClient();
    await supabase.from("availability_overrides").insert({
      date: newOverride.date,
      is_blocked: newOverride.is_blocked,
      start_time: newOverride.is_blocked ? null : newOverride.start_time,
      end_time: newOverride.is_blocked ? null : newOverride.end_time,
      reason: newOverride.reason || null,
    });
    router.refresh();
    setSaving(false);
  };

  const deleteOverride = async (id: string) => {
    const supabase = createClient();
    await supabase.from("availability_overrides").delete().eq("id", id);
    router.refresh();
  };

  const inputStyle = {
    height: "36px",
    borderRadius: "6px",
    border: "1px solid var(--color-border-strong)",
    backgroundColor: "var(--color-bg)",
    color: "var(--color-ink)",
    padding: "0 10px",
    fontSize: "13px",
  };

  return (
    <div>
      {/* Tabs */}
      <div className="flex gap-1 mb-8 border-b" style={{ borderColor: "var(--color-border)" }}>
        {(["weekly", "overrides"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className="px-4 py-3 text-sm font-medium border-b-2 -mb-px transition-colors"
            style={{
              borderBottomColor:
                tab === t ? "var(--color-primary)" : "transparent",
              color:
                tab === t ? "var(--color-primary)" : "var(--color-ink-muted)",
            }}
          >
            {t === "weekly" ? "Orari settimanali" : "Eccezioni"}
          </button>
        ))}
      </div>

      {tab === "weekly" && (
        <div className="max-w-[600px]">
          {/* Existing rules grouped by day */}
          {DAYS.map(({ value, label }) => {
            const dayRules = rules.filter((r) => r.day_of_week === value);
            return (
              <div
                key={value}
                className="flex items-center gap-4 py-3 border-b"
                style={{ borderColor: "var(--color-border)" }}
              >
                <p
                  className="w-24 text-sm font-medium shrink-0"
                  style={{ color: "var(--color-ink)" }}
                >
                  {label}
                </p>
                <div className="flex flex-wrap gap-2">
                  {dayRules.length === 0 ? (
                    <span
                      className="text-sm"
                      style={{ color: "var(--color-ink-soft)" }}
                    >
                      Chiuso
                    </span>
                  ) : (
                    dayRules.map((r) => (
                      <div
                        key={r.id}
                        className="flex items-center gap-2 rounded-pill px-3 py-1 text-xs font-medium"
                        style={{
                          backgroundColor: "var(--color-accent-soft)",
                          color: "var(--color-ink)",
                        }}
                      >
                        {r.start_time.slice(0, 5)}–{r.end_time.slice(0, 5)}
                        <button
                          onClick={() => deleteRule(r.id)}
                          aria-label="Rimuovi"
                          style={{ color: "var(--color-ink-muted)" }}
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>
            );
          })}

          {/* Add rule */}
          <div className="mt-6 flex flex-wrap items-end gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-xs" style={{ color: "var(--color-ink-muted)" }}>
                Giorno
              </label>
              <select
                value={newRule.day_of_week}
                onChange={(e) =>
                  setNewRule({ ...newRule, day_of_week: Number(e.target.value) })
                }
                style={inputStyle}
              >
                {DAYS.map((d) => (
                  <option key={d.value} value={d.value}>
                    {d.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs" style={{ color: "var(--color-ink-muted)" }}>
                Inizio
              </label>
              <input
                type="time"
                value={newRule.start_time}
                onChange={(e) =>
                  setNewRule({ ...newRule, start_time: e.target.value })
                }
                style={inputStyle}
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs" style={{ color: "var(--color-ink-muted)" }}>
                Fine
              </label>
              <input
                type="time"
                value={newRule.end_time}
                onChange={(e) =>
                  setNewRule({ ...newRule, end_time: e.target.value })
                }
                style={inputStyle}
              />
            </div>
            <button
              onClick={addRule}
              disabled={saving}
              className="h-9 px-4 rounded-[10px] text-sm font-medium flex items-center gap-2 transition-opacity disabled:opacity-60"
              style={{
                backgroundColor: "var(--color-primary)",
                color: "var(--color-ink-inverse)",
              }}
            >
              <Plus size={14} />
              Aggiungi fascia
            </button>
          </div>
        </div>
      )}

      {tab === "overrides" && (
        <div className="max-w-[600px]">
          {/* Existing overrides */}
          {overrides.length === 0 ? (
            <p className="text-sm mb-8" style={{ color: "var(--color-ink-muted)" }}>
              Nessuna eccezione configurata.
            </p>
          ) : (
            <div className="flex flex-col gap-2 mb-8">
              {overrides.map((o) => (
                <div
                  key={o.id}
                  className="flex items-center justify-between rounded-[10px] border px-4 py-3"
                  style={{
                    backgroundColor: "var(--color-bg-elevated)",
                    borderColor: "var(--color-border)",
                  }}
                >
                  <div>
                    <p className="text-sm font-medium" style={{ color: "var(--color-ink)" }}>
                      {o.date}
                    </p>
                    <p className="text-xs mt-0.5" style={{ color: "var(--color-ink-muted)" }}>
                      {o.is_blocked
                        ? `Giornata bloccata${o.reason ? ` — ${o.reason}` : ""}`
                        : `${o.start_time?.slice(0, 5)}–${o.end_time?.slice(0, 5)}`}
                    </p>
                  </div>
                  <button
                    onClick={() => deleteOverride(o.id)}
                    style={{ color: "var(--color-error)" }}
                    aria-label="Rimuovi eccezione"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Add override */}
          <div className="flex flex-wrap items-end gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-xs" style={{ color: "var(--color-ink-muted)" }}>
                Data
              </label>
              <input
                type="date"
                value={newOverride.date}
                onChange={(e) =>
                  setNewOverride({ ...newOverride, date: e.target.value })
                }
                style={{ ...inputStyle, width: "150px" }}
              />
            </div>
            <div className="flex items-center gap-2">
              <label className="flex items-center gap-2 text-sm cursor-pointer"
                style={{ color: "var(--color-ink)" }}>
                <input
                  type="checkbox"
                  checked={newOverride.is_blocked}
                  onChange={(e) =>
                    setNewOverride({ ...newOverride, is_blocked: e.target.checked })
                  }
                  className="accent-[var(--color-primary)]"
                />
                Giorno bloccato
              </label>
            </div>
            {!newOverride.is_blocked && (
              <>
                <div className="flex flex-col gap-1">
                  <label className="text-xs" style={{ color: "var(--color-ink-muted)" }}>
                    Inizio
                  </label>
                  <input
                    type="time"
                    value={newOverride.start_time}
                    onChange={(e) =>
                      setNewOverride({ ...newOverride, start_time: e.target.value })
                    }
                    style={inputStyle}
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs" style={{ color: "var(--color-ink-muted)" }}>
                    Fine
                  </label>
                  <input
                    type="time"
                    value={newOverride.end_time}
                    onChange={(e) =>
                      setNewOverride({ ...newOverride, end_time: e.target.value })
                    }
                    style={inputStyle}
                  />
                </div>
              </>
            )}
            <div className="flex flex-col gap-1">
              <label className="text-xs" style={{ color: "var(--color-ink-muted)" }}>
                Motivo (facoltativo)
              </label>
              <input
                type="text"
                value={newOverride.reason}
                onChange={(e) =>
                  setNewOverride({ ...newOverride, reason: e.target.value })
                }
                style={{ ...inputStyle, width: "160px" }}
                placeholder="es. Ferie"
              />
            </div>
            <button
              onClick={addOverride}
              disabled={saving || !newOverride.date}
              className="h-9 px-4 rounded-[10px] text-sm font-medium flex items-center gap-2 disabled:opacity-60"
              style={{
                backgroundColor: "var(--color-primary)",
                color: "var(--color-ink-inverse)",
              }}
            >
              <Plus size={14} />
              Aggiungi
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
