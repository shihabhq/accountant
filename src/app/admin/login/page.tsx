import type { Metadata } from "next";
import { Suspense } from "react";
import { LoginForm } from "@/components/admin/LoginForm";

export const metadata: Metadata = {
  title: "Accedi — PraticaMente Admin",
};

export default function LoginPage() {
  return (
    <div
      className="min-h-screen flex items-center justify-center px-6"
      style={{ backgroundColor: "var(--color-bg)" }}
    >
      <div
        className="w-full max-w-[420px] rounded-[16px] border p-10"
        style={{
          backgroundColor: "var(--color-bg-elevated)",
          borderColor: "var(--color-border)",
          boxShadow: "var(--shadow-md)",
        }}
      >
        <p
          className="font-display font-medium text-2xl mb-1"
          style={{ color: "var(--color-primary)" }}
        >
          PraticaMente
        </p>
        <p
          className="text-sm mb-8"
          style={{ color: "var(--color-ink-muted)" }}
        >
          Pannello di amministrazione
        </p>
        <Suspense fallback={null}>
          <LoginForm />
        </Suspense>
      </div>
    </div>
  );
}
