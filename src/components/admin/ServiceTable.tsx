"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Pencil, Trash2, Plus, X } from "lucide-react";

type Service = {
  id: string;
  slug: string;
  name: string;
  duration_minutes: number;
  description: string;
  price_hint: string | null;
  display_order: number;
  is_active: boolean;
};

type FormData = {
  name: string;
  slug: string;
  duration_minutes: string;
  description: string;
  price_hint: string;
  display_order: string;
};

const emptyForm = (): FormData => ({
  name: "",
  slug: "",
  duration_minutes: "60",
  description: "",
  price_hint: "",
  display_order: "0",
});

function toSlug(name: string) {
  return name
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[àáâã]/g, "a")
    .replace(/[èéêë]/g, "e")
    .replace(/[ìíîï]/g, "i")
    .replace(/[òóôõ]/g, "o")
    .replace(/[ùúûü]/g, "u")
    .replace(/[^a-z0-9-]/g, "");
}

export function ServiceTable({ services }: { services: Service[] }) {
  const router = useRouter();
  const [toggling, setToggling] = useState<string | null>(null);
  const [deleting, setDeleting] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<Service | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Service | null>(null);
  const [form, setForm] = useState<FormData>(emptyForm());
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const openCreate = () => {
    setEditing(null);
    setForm(emptyForm());
    setFormError(null);
    setDialogOpen(true);
  };

  const openEdit = (service: Service) => {
    setEditing(service);
    setForm({
      name: service.name,
      slug: service.slug,
      duration_minutes: String(service.duration_minutes),
      description: service.description,
      price_hint: service.price_hint ?? "",
      display_order: String(service.display_order),
    });
    setFormError(null);
    setDialogOpen(true);
  };

  const closeDialog = () => {
    setDialogOpen(false);
    setEditing(null);
    setFormError(null);
  };

  const handleNameChange = (name: string) => {
    setForm((f) => ({
      ...f,
      name,
      slug: editing ? f.slug : toSlug(name),
    }));
  };

  const handleSave = async () => {
    if (!form.name.trim() || !form.slug.trim()) {
      setFormError("Nome e slug sono obbligatori.");
      return;
    }
    const duration = parseInt(form.duration_minutes);
    if (isNaN(duration) || duration < 15 || duration > 240) {
      setFormError("La durata deve essere tra 15 e 240 minuti.");
      return;
    }

    setSaving(true);
    setFormError(null);
    const supabase = createClient();

    const payload = {
      name: form.name.trim(),
      slug: form.slug.trim(),
      duration_minutes: duration,
      description: form.description.trim(),
      price_hint: form.price_hint.trim() || null,
      display_order: parseInt(form.display_order) || 0,
      updated_at: new Date().toISOString(),
    };

    let error;
    if (editing) {
      ({ error } = await supabase.from("services").update(payload).eq("id", editing.id));
    } else {
      ({ error } = await supabase.from("services").insert({ ...payload, is_active: true }));
    }

    setSaving(false);
    if (error) {
      setFormError(error.message.includes("unique") ? "Slug già in uso. Scegli un altro slug." : error.message);
      return;
    }
    closeDialog();
    router.refresh();
  };

  const toggleActive = async (service: Service) => {
    setToggling(service.id);
    const supabase = createClient();
    await supabase
      .from("services")
      .update({ is_active: !service.is_active, updated_at: new Date().toISOString() })
      .eq("id", service.id);
    router.refresh();
    setToggling(null);
  };

  const handleDelete = async (service: Service) => {
    setDeleting(service.id);
    const supabase = createClient();
    await supabase.from("services").delete().eq("id", service.id);
    setConfirmDelete(null);
    setDeleting(null);
    router.refresh();
  };

  return (
    <>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <p className="text-sm" style={{ color: "var(--color-ink-muted)" }}>
          {services.length} servizi totali
        </p>
        <button
          onClick={openCreate}
          className="inline-flex items-center gap-2 h-10 px-4 rounded-[10px] text-sm font-medium transition-colors"
          style={{
            backgroundColor: "var(--color-primary)",
            color: "var(--color-ink-inverse)",
          }}
        >
          <Plus size={16} />
          Nuovo servizio
        </button>
      </div>

      {/* Table */}
      <div
        className="rounded-[16px] border overflow-hidden"
        style={{
          backgroundColor: "var(--color-bg-elevated)",
          borderColor: "var(--color-border)",
        }}
      >
        <table className="w-full text-sm">
          <thead>
            <tr style={{ borderBottom: "1px solid var(--color-border)" }}>
              {["Servizio", "Durata", "Prezzo", "Stato", ""].map((col) => (
                <th
                  key={col}
                  className="text-left px-4 py-3 font-medium"
                  style={{ color: "var(--color-ink-muted)" }}
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {services.map((service) => (
              <tr
                key={service.id}
                style={{ borderBottom: "1px solid var(--color-border)" }}
              >
                <td className="px-4 py-3">
                  <p className="font-medium" style={{ color: "var(--color-ink)" }}>
                    {service.name}
                  </p>
                  <p className="text-xs mt-0.5" style={{ color: "var(--color-ink-soft)" }}>
                    /{service.slug}
                  </p>
                </td>
                <td className="px-4 py-3" style={{ color: "var(--color-ink-muted)" }}>
                  {service.duration_minutes} min
                </td>
                <td className="px-4 py-3" style={{ color: "var(--color-ink-muted)" }}>
                  {service.price_hint ?? "—"}
                </td>
                <td className="px-4 py-3">
                  <button
                    onClick={() => toggleActive(service)}
                    disabled={toggling === service.id}
                    className="relative inline-flex h-5 w-9 items-center rounded-pill transition-colors disabled:opacity-60"
                    style={{
                      backgroundColor: service.is_active
                        ? "var(--color-success)"
                        : "var(--color-border-strong)",
                    }}
                    aria-label={service.is_active ? "Disattiva servizio" : "Attiva servizio"}
                    role="switch"
                    aria-checked={service.is_active}
                  >
                    <span
                      className="inline-block h-3.5 w-3.5 rounded-full bg-white transition-transform"
                      style={{
                        transform: service.is_active ? "translateX(18px)" : "translateX(2px)",
                      }}
                    />
                  </button>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => openEdit(service)}
                      className="p-1.5 rounded-[6px] transition-colors"
                      style={{ color: "var(--color-ink-muted)" }}
                      aria-label={`Modifica ${service.name}`}
                    >
                      <Pencil size={14} />
                    </button>
                    <button
                      onClick={() => setConfirmDelete(service)}
                      className="p-1.5 rounded-[6px] transition-colors"
                      style={{ color: "var(--color-error)" }}
                      aria-label={`Elimina ${service.name}`}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Create / Edit dialog */}
      {dialogOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0"
            style={{ backgroundColor: "rgba(0,0,0,0.4)" }}
            onClick={closeDialog}
          />
          <div
            className="relative w-full max-w-lg rounded-[16px] shadow-xl p-6"
            style={{ backgroundColor: "var(--color-bg-elevated)" }}
          >
            <div className="flex items-center justify-between mb-6">
              <h2
                className="font-display font-medium"
                style={{ fontSize: "20px", color: "var(--color-ink)" }}
              >
                {editing ? "Modifica servizio" : "Nuovo servizio"}
              </h2>
              <button
                onClick={closeDialog}
                className="p-1.5 rounded-[6px]"
                style={{ color: "var(--color-ink-muted)" }}
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1" style={{ color: "var(--color-ink)" }}>
                  Nome *
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => handleNameChange(e.target.value)}
                  className="w-full rounded-[6px] border px-3 py-2.5 text-sm outline-none"
                  style={{
                    borderColor: "var(--color-border-strong)",
                    color: "var(--color-ink)",
                    backgroundColor: "var(--color-bg)",
                  }}
                  placeholder="es. Consulenza Fiscale"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1" style={{ color: "var(--color-ink)" }}>
                  Slug *
                </label>
                <input
                  type="text"
                  value={form.slug}
                  onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value }))}
                  className="w-full rounded-[6px] border px-3 py-2.5 text-sm font-mono outline-none"
                  style={{
                    borderColor: "var(--color-border-strong)",
                    color: "var(--color-ink-muted)",
                    backgroundColor: "var(--color-bg)",
                  }}
                  placeholder="es. consulenza-fiscale"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1" style={{ color: "var(--color-ink)" }}>
                    Durata (minuti) *
                  </label>
                  <input
                    type="number"
                    min={15}
                    max={240}
                    value={form.duration_minutes}
                    onChange={(e) => setForm((f) => ({ ...f, duration_minutes: e.target.value }))}
                    className="w-full rounded-[6px] border px-3 py-2.5 text-sm outline-none"
                    style={{
                      borderColor: "var(--color-border-strong)",
                      color: "var(--color-ink)",
                      backgroundColor: "var(--color-bg)",
                    }}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1" style={{ color: "var(--color-ink)" }}>
                    Ordine visualizzazione
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={form.display_order}
                    onChange={(e) => setForm((f) => ({ ...f, display_order: e.target.value }))}
                    className="w-full rounded-[6px] border px-3 py-2.5 text-sm outline-none"
                    style={{
                      borderColor: "var(--color-border-strong)",
                      color: "var(--color-ink)",
                      backgroundColor: "var(--color-bg)",
                    }}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1" style={{ color: "var(--color-ink)" }}>
                  Descrizione breve
                </label>
                <textarea
                  rows={2}
                  value={form.description}
                  onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                  className="w-full rounded-[6px] border px-3 py-2.5 text-sm outline-none resize-none"
                  style={{
                    borderColor: "var(--color-border-strong)",
                    color: "var(--color-ink)",
                    backgroundColor: "var(--color-bg)",
                  }}
                  placeholder="Breve descrizione del servizio"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1" style={{ color: "var(--color-ink)" }}>
                  Prezzo indicativo
                </label>
                <input
                  type="text"
                  value={form.price_hint}
                  onChange={(e) => setForm((f) => ({ ...f, price_hint: e.target.value }))}
                  className="w-full rounded-[6px] border px-3 py-2.5 text-sm outline-none"
                  style={{
                    borderColor: "var(--color-border-strong)",
                    color: "var(--color-ink)",
                    backgroundColor: "var(--color-bg)",
                  }}
                  placeholder="es. a partire da €80"
                />
              </div>

              {formError && (
                <p className="text-sm" style={{ color: "var(--color-error)" }}>
                  {formError}
                </p>
              )}
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={closeDialog}
                className="flex-1 h-10 rounded-[10px] text-sm font-medium border transition-colors"
                style={{
                  borderColor: "var(--color-border-strong)",
                  color: "var(--color-ink)",
                }}
              >
                Annulla
              </button>
              <button
                onClick={handleSave}
                disabled={saving}
                className="flex-1 h-10 rounded-[10px] text-sm font-medium transition-colors disabled:opacity-60"
                style={{
                  backgroundColor: "var(--color-primary)",
                  color: "var(--color-ink-inverse)",
                }}
              >
                {saving ? "Salvataggio…" : editing ? "Salva modifiche" : "Crea servizio"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete confirmation dialog */}
      {confirmDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0"
            style={{ backgroundColor: "rgba(0,0,0,0.4)" }}
            onClick={() => setConfirmDelete(null)}
          />
          <div
            className="relative w-full max-w-sm rounded-[16px] shadow-xl p-6"
            style={{ backgroundColor: "var(--color-bg-elevated)" }}
          >
            <h2
              className="font-display font-medium mb-2"
              style={{ fontSize: "18px", color: "var(--color-ink)" }}
            >
              Elimina servizio
            </h2>
            <p className="text-sm mb-6" style={{ color: "var(--color-ink-muted)" }}>
              Sei sicuro di voler eliminare{" "}
              <strong style={{ color: "var(--color-ink)" }}>{confirmDelete.name}</strong>?
              Questa azione non può essere annullata.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setConfirmDelete(null)}
                className="flex-1 h-10 rounded-[10px] text-sm font-medium border"
                style={{
                  borderColor: "var(--color-border-strong)",
                  color: "var(--color-ink)",
                }}
              >
                Annulla
              </button>
              <button
                onClick={() => handleDelete(confirmDelete)}
                disabled={deleting === confirmDelete.id}
                className="flex-1 h-10 rounded-[10px] text-sm font-medium transition-colors disabled:opacity-60"
                style={{
                  backgroundColor: "var(--color-error)",
                  color: "#fff",
                }}
              >
                {deleting === confirmDelete.id ? "Eliminazione…" : "Elimina"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
