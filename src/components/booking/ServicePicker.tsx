import type { Service } from "./BookingFlow";
import { Clock } from "lucide-react";

export function ServicePicker({
  services,
  onSelect,
}: {
  services: Service[];
  onSelect: (service: Service) => void;
}) {
  if (services.length === 0) {
    return (
      <p style={{ color: "var(--color-ink-muted)" }}>
        Nessun servizio disponibile al momento.
      </p>
    );
  }

  return (
    <div>
      <h2
        className="font-display font-medium mb-8"
        style={{ fontSize: "22px", color: "var(--color-ink)" }}
      >
        Scegli il servizio
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {services.map((service) => (
          <button
            key={service.id}
            onClick={() => onSelect(service)}
            className="text-left rounded-[16px] p-6 border transition-shadow duration-[220ms] focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{
              backgroundColor: "var(--color-bg-elevated)",
              borderColor: "var(--color-border)",
              boxShadow: "var(--shadow-sm)",
              outlineColor: "var(--color-accent)",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.boxShadow = "var(--shadow-md)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.boxShadow = "var(--shadow-sm)")
            }
          >
            <h3
              className="font-medium mb-2"
              style={{ color: "var(--color-ink)" }}
            >
              {service.name}
            </h3>
            <p
              className="text-sm leading-relaxed mb-4"
              style={{ color: "var(--color-ink-muted)" }}
            >
              {service.description}
            </p>
            <div className="flex items-center gap-2">
              <Clock size={14} style={{ color: "var(--color-ink-soft)" }} />
              <span
                className="text-xs"
                style={{ color: "var(--color-ink-soft)" }}
              >
                {service.duration_minutes} min
              </span>
              {service.price_hint && (
                <>
                  <span style={{ color: "var(--color-border-strong)" }}>·</span>
                  <span
                    className="text-xs"
                    style={{ color: "var(--color-ink-soft)" }}
                  >
                    {service.price_hint}
                  </span>
                </>
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
