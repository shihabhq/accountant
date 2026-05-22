import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { ServiceTable } from "@/components/admin/ServiceTable";

export const metadata: Metadata = { title: "Servizi — Admin" };

export default async function AdminServiziPage() {
  const supabase = await createClient();
  const { data: services } = await supabase
    .from("services")
    .select("*")
    .order("display_order");

  return (
    <div>
      <h1
        className="font-display font-medium mb-8"
        style={{ fontSize: "28px", color: "var(--color-ink)" }}
      >
        Gestione Servizi
      </h1>
      <ServiceTable services={services ?? []} />
    </div>
  );
}
