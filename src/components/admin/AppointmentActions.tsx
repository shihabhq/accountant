"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

type Status = "pending" | "confirmed" | "cancelled" | "completed" | "no_show";

const transitions: Record<Status, { label: string; next: Status; style: "primary" | "danger" | "neutral" }[]> = {
  pending: [
    { label: "Conferma", next: "confirmed", style: "primary" },
    { label: "Annulla", next: "cancelled", style: "danger" },
  ],
  confirmed: [
    { label: "Segna come completato", next: "completed", style: "primary" },
    { label: "Annulla", next: "cancelled", style: "danger" },
    { label: "Non presentato", next: "no_show", style: "neutral" },
  ],
  completed: [],
  cancelled: [],
  no_show: [],
};

export function AppointmentActions({
  appointmentId,
  currentStatus,
}: {
  appointmentId: string;
  currentStatus: string;
}) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const actions = transitions[currentStatus as Status] ?? [];

  if (actions.length === 0) return null;

  const updateStatus = async (next: Status) => {
    setLoading(true);
    setError(null);

    const supabase = createClient();
    const { error: updateError } = await supabase
      .from("appointments")
      .update({ status: next, updated_at: new Date().toISOString() })
      .eq("id", appointmentId);

    if (updateError) {
      setError("Errore nell'aggiornamento. Riprova.");
      setLoading(false);
      return;
    }

    router.refresh();
    setLoading(false);
  };

  const btnStyle = (style: "primary" | "danger" | "neutral") => {
    if (style === "primary")
      return {
        backgroundColor: "var(--color-primary)",
        color: "var(--color-ink-inverse)",
        border: "none",
      };
    if (style === "danger")
      return {
        backgroundColor: "transparent",
        color: "var(--color-error)",
        border: "1px solid var(--color-error)",
      };
    return {
      backgroundColor: "transparent",
      color: "var(--color-ink-muted)",
      border: "1px solid var(--color-border-strong)",
    };
  };

  return (
    <div>
      <p className="text-sm font-medium mb-3" style={{ color: "var(--color-ink)" }}>
        Azioni
      </p>
      <div className="flex flex-wrap gap-3">
        {actions.map(({ label, next, style }) => (
          <button
            key={next}
            onClick={() => updateStatus(next)}
            disabled={loading}
            className="h-10 px-5 rounded-[10px] text-sm font-medium transition-opacity disabled:opacity-60"
            style={btnStyle(style)}
          >
            {label}
          </button>
        ))}
      </div>
      {error && (
        <p className="text-xs mt-2" style={{ color: "var(--color-error)" }}>
          {error}
        </p>
      )}
    </div>
  );
}
