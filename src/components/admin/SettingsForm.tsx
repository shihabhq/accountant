"use client";

import { useState } from "react";

export function SettingsForm() {
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const inputStyle = {
    height: "40px",
    width: "100%",
    borderRadius: "6px",
    border: "1px solid var(--color-border-strong)",
    backgroundColor: "var(--color-bg)",
    color: "var(--color-ink)",
    padding: "0 12px",
    fontSize: "14px",
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-[560px] flex flex-col gap-8">
      {/* Profilo */}
      <section>
        <h2
          className="font-medium mb-4 pb-3 border-b"
          style={{
            fontSize: "16px",
            color: "var(--color-ink)",
            borderColor: "var(--color-border)",
          }}
        >
          Profilo
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { id: "nome", label: "Nome", type: "text", placeholder: "Genny" },
            { id: "cognome", label: "Cognome", type: "text", placeholder: "—" },
            { id: "email", label: "Email di contatto", type: "email", placeholder: "info@praticamente.it" },
            { id: "telefono", label: "Telefono", type: "tel", placeholder: "+39 — — — — — — —" },
            { id: "indirizzo", label: "Indirizzo studio", type: "text", placeholder: "Via Roma 1, Firenze" },
            { id: "piva", label: "Partita IVA", type: "text", placeholder: "IT —" },
          ].map(({ id, label, type, placeholder }) => (
            <div key={id} className="flex flex-col gap-1.5">
              <label htmlFor={id} className="text-sm font-medium" style={{ color: "var(--color-ink)" }}>
                {label}
              </label>
              <input
                id={id}
                type={type}
                placeholder={placeholder}
                style={inputStyle}
              />
            </div>
          ))}
        </div>
      </section>

      {/* Notifiche */}
      <section>
        <h2
          className="font-medium mb-4 pb-3 border-b"
          style={{
            fontSize: "16px",
            color: "var(--color-ink)",
            borderColor: "var(--color-border)",
          }}
        >
          Notifiche
        </h2>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="notify-email" className="text-sm font-medium" style={{ color: "var(--color-ink)" }}>
            Email per nuovi appuntamenti
          </label>
          <input
            id="notify-email"
            type="email"
            placeholder="genny@praticamente.it"
            style={inputStyle}
          />
          <p className="text-xs" style={{ color: "var(--color-ink-soft)" }}>
            Riceverai una notifica a questo indirizzo per ogni nuova prenotazione.
          </p>
        </div>
      </section>

      {/* Preferenze */}
      <section>
        <h2
          className="font-medium mb-4 pb-3 border-b"
          style={{
            fontSize: "16px",
            color: "var(--color-ink)",
            borderColor: "var(--color-border)",
          }}
        >
          Preferenze
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="buffer" className="text-sm font-medium" style={{ color: "var(--color-ink)" }}>
              Buffer tra appuntamenti (minuti)
            </label>
            <input
              id="buffer"
              type="number"
              defaultValue={15}
              min={0}
              max={60}
              style={inputStyle}
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="timezone" className="text-sm font-medium" style={{ color: "var(--color-ink)" }}>
              Fuso orario
            </label>
            <select id="timezone" style={inputStyle}>
              <option value="Europe/Rome">Europe/Rome (CET/CEST)</option>
            </select>
          </div>
        </div>
      </section>

      <div className="flex items-center gap-4">
        <button
          type="submit"
          className="h-11 px-8 rounded-[10px] text-sm font-medium"
          style={{
            backgroundColor: "var(--color-primary)",
            color: "var(--color-ink-inverse)",
          }}
        >
          Salva impostazioni
        </button>
        {saved && (
          <p className="text-sm" style={{ color: "var(--color-success)" }}>
            Salvato!
          </p>
        )}
      </div>
    </form>
  );
}
