import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { AvailabilityEditor } from "@/components/admin/AvailabilityEditor";

export const metadata: Metadata = { title: "Disponibilità — Admin" };

export default async function DisponibilitaPage() {
  const supabase = await createClient();

  const [rulesRes, overridesRes] = await Promise.all([
    supabase
      .from("availability_rules")
      .select("*")
      .eq("is_active", true)
      .order("day_of_week")
      .order("start_time"),
    supabase
      .from("availability_overrides")
      .select("*")
      .gte("date", new Date().toISOString().slice(0, 10))
      .order("date"),
  ]);

  return (
    <div>
      <h1
        className="font-display font-medium mb-8"
        style={{ fontSize: "28px", color: "var(--color-ink)" }}
      >
        Disponibilità
      </h1>
      <AvailabilityEditor
        rules={rulesRes.data ?? []}
        overrides={overridesRes.data ?? []}
      />
    </div>
  );
}
