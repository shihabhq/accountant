import type { Metadata } from "next";
import { SettingsForm } from "@/components/admin/SettingsForm";

export const metadata: Metadata = { title: "Impostazioni — Admin" };

export default function ImpostazioniPage() {
  return (
    <div>
      <h1
        className="font-display font-medium mb-8"
        style={{ fontSize: "28px", color: "var(--color-ink)" }}
      >
        Impostazioni
      </h1>
      <SettingsForm />
    </div>
  );
}
