"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import type { Service } from "./BookingFlow";

const schema = z.object({
  service_slug: z.string().min(1, "Scegli il tipo di consulenza"),
  nome: z.string().min(1, "Il nome è obbligatorio"),
  email: z.string().email("Inserisci un'email valida"),
  telefono: z.string().optional(),
  tipo_incontro: z.enum(["in_person", "video", "phone"], {
    error: "Scegli la modalità di incontro",
  }),
  note: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

const meetingTypeOptions = [
  { value: "in_person", label: "In studio" },
  { value: "video", label: "Videochiamata" },
  { value: "phone", label: "Telefono" },
] as const;

export function DetailsForm({
  services,
  slot,
  onComplete,
  onBack,
}: {
  services: Service[];
  slot: { startsAt: string; label: string };
  onComplete: (appointmentId: string) => void;
  onBack: () => void;
}) {
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
  });

  const selectedSlug = watch("service_slug");
  const selectedService = services.find((s) => s.slug === selectedSlug);
  const availableMeetingTypes =
    selectedService?.meeting_types ?? ["in_person", "video", "phone"];

  const onSubmit = async (values: FormValues) => {
    setSubmitting(true);
    setServerError(null);

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_slug: values.service_slug,
          starts_at: slot.startsAt,
          meeting_type: values.tipo_incontro,
          client: {
            nome: values.nome,
            email: values.email,
            telefono: values.telefono,
            note: values.note,
          },
        }),
      });

      const data = await res.json();

      if (res.status === 409) {
        setServerError(
          "Lo slot selezionato non è più disponibile. Torna indietro e scegli un altro orario."
        );
        return;
      }

      if (!res.ok) {
        setServerError(data.error ?? "Errore durante la prenotazione. Riprova.");
        return;
      }

      onComplete(data.id);
    } catch {
      setServerError("Errore di connessione. Controlla la rete e riprova.");
    } finally {
      setSubmitting(false);
    }
  };

  const fieldClass =
    "h-11 w-full rounded-[6px] border px-3 text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2";
  const fieldStyle = (hasError: boolean) => ({
    borderColor: hasError
      ? "var(--color-error)"
      : "var(--color-border-strong)",
    backgroundColor: "var(--color-bg-elevated)",
    color: "var(--color-ink)",
  });

  return (
    <div>
      <h2
        className="font-display font-medium mb-2"
        style={{ fontSize: "22px", color: "var(--color-ink)" }}
      >
        I tuoi dati
      </h2>
      <p className="mb-8 text-sm" style={{ color: "var(--color-ink-muted)" }}>
        Orario selezionato: <strong>{slot.label}</strong>
      </p>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-6 max-w-[640px]"
        noValidate
      >
        {/* Tipo di consulenza */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="service_slug"
            className="text-sm font-medium"
            style={{ color: "var(--color-ink)" }}
          >
            Tipo di consulenza <span aria-hidden>*</span>
          </label>
          <select
            id="service_slug"
            {...register("service_slug")}
            className={fieldClass}
            style={fieldStyle(!!errors.service_slug)}
            aria-describedby={
              errors.service_slug ? "service-error" : undefined
            }
            aria-invalid={!!errors.service_slug}
          >
            <option value="">Scegli il servizio…</option>
            {services.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.name}
              </option>
            ))}
          </select>
          {errors.service_slug && (
            <p
              id="service-error"
              className="text-xs"
              style={{ color: "var(--color-error)" }}
              role="alert"
              aria-live="polite"
            >
              {errors.service_slug.message}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Nome */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="nome"
              className="text-sm font-medium"
              style={{ color: "var(--color-ink)" }}
            >
              Nome e cognome <span aria-hidden>*</span>
            </label>
            <input
              id="nome"
              type="text"
              autoComplete="name"
              {...register("nome")}
              className={fieldClass}
              style={fieldStyle(!!errors.nome)}
              aria-describedby={errors.nome ? "nome-error" : undefined}
              aria-invalid={!!errors.nome}
            />
            {errors.nome && (
              <p
                id="nome-error"
                className="text-xs"
                style={{ color: "var(--color-error)" }}
                role="alert"
                aria-live="polite"
              >
                {errors.nome.message}
              </p>
            )}
          </div>

          {/* Email */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="email"
              className="text-sm font-medium"
              style={{ color: "var(--color-ink)" }}
            >
              Email <span aria-hidden>*</span>
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              {...register("email")}
              className={fieldClass}
              style={fieldStyle(!!errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
              aria-invalid={!!errors.email}
            />
            {errors.email && (
              <p
                id="email-error"
                className="text-xs"
                style={{ color: "var(--color-error)" }}
                role="alert"
                aria-live="polite"
              >
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Telefono */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="telefono"
              className="text-sm font-medium"
              style={{ color: "var(--color-ink)" }}
            >
              Telefono{" "}
              <span
                className="font-normal text-xs"
                style={{ color: "var(--color-ink-soft)" }}
              >
                (facoltativo)
              </span>
            </label>
            <input
              id="telefono"
              type="tel"
              autoComplete="tel"
              {...register("telefono")}
              className={fieldClass}
              style={fieldStyle(false)}
            />
          </div>

          {/* Tipo incontro */}
          <fieldset>
            <legend
              className="text-sm font-medium mb-2"
              style={{ color: "var(--color-ink)" }}
            >
              Modalità di incontro <span aria-hidden>*</span>
            </legend>
            <div className="flex flex-col gap-2">
              {meetingTypeOptions
                .filter((opt) => availableMeetingTypes.includes(opt.value))
                .map((opt) => (
                  <label
                    key={opt.value}
                    className="flex items-center gap-2 cursor-pointer text-sm"
                    style={{ color: "var(--color-ink)" }}
                  >
                    <input
                      type="radio"
                      value={opt.value}
                      {...register("tipo_incontro")}
                      className="accent-[var(--color-primary)]"
                    />
                    {opt.label}
                  </label>
                ))}
            </div>
            {errors.tipo_incontro && (
              <p
                className="text-xs mt-1"
                style={{ color: "var(--color-error)" }}
                role="alert"
                aria-live="polite"
              >
                {errors.tipo_incontro.message}
              </p>
            )}
          </fieldset>
        </div>

        {/* Note */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="note"
            className="text-sm font-medium"
            style={{ color: "var(--color-ink)" }}
          >
            Note{" "}
            <span
              className="font-normal text-xs"
              style={{ color: "var(--color-ink-soft)" }}
            >
              (facoltativo)
            </span>
          </label>
          <textarea
            id="note"
            rows={3}
            {...register("note")}
            className="w-full rounded-[6px] border px-3 py-2.5 text-sm resize-y focus:outline-none focus:ring-2 focus:ring-offset-2"
            style={{
              borderColor: "var(--color-border-strong)",
              backgroundColor: "var(--color-bg-elevated)",
              color: "var(--color-ink)",
            }}
            placeholder="Descrivi brevemente la tua situazione o la tua domanda…"
          />
        </div>

        {/* Server error */}
        {serverError && (
          <div
            className="rounded-[6px] px-4 py-3 text-sm"
            style={{
              backgroundColor: "rgba(179,59,59,0.08)",
              color: "var(--color-error)",
            }}
            role="alert"
            aria-live="polite"
          >
            {serverError}
          </div>
        )}

        {/* Actions */}
        <div className="flex flex-wrap gap-4 items-center">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex h-12 items-center rounded-[10px] px-8 text-sm font-medium transition-colors disabled:opacity-60"
            style={{
              backgroundColor: "var(--color-primary)",
              color: "var(--color-ink-inverse)",
            }}
          >
            {submitting ? "Invio in corso…" : "Conferma prenotazione"}
          </button>
          <button
            type="button"
            onClick={onBack}
            className="text-sm"
            style={{ color: "var(--color-ink-muted)" }}
          >
            ← Torna agli orari
          </button>
        </div>
      </form>
    </div>
  );
}
