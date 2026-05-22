"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

const schema = z.object({
  email: z.string().email("Email non valida"),
  password: z.string().min(1, "La password è obbligatoria"),
});

type FormValues = z.infer<typeof schema>;

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<FormValues>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (values: FormValues) => {
    setSubmitting(true);
    setServerError(null);

    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({
      email: values.email,
      password: values.password,
    });

    if (error) {
      setServerError("Credenziali non valide. Riprova.");
      setSubmitting(false);
      return;
    }

    const redirectTo = searchParams.get("redirectTo") ?? "/admin/dashboard";
    router.push(redirectTo);
    router.refresh();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5" noValidate>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="email" className="text-sm font-medium" style={{ color: "var(--color-ink)" }}>
          Email
        </label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          {...register("email")}
          className="h-11 rounded-[6px] border px-3 text-sm"
          style={{
            borderColor: errors.email ? "var(--color-error)" : "var(--color-border-strong)",
            backgroundColor: "var(--color-bg)",
            color: "var(--color-ink)",
          }}
        />
        {errors.email && (
          <p className="text-xs" style={{ color: "var(--color-error)" }} role="alert">
            {errors.email.message}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="password" className="text-sm font-medium" style={{ color: "var(--color-ink)" }}>
          Password
        </label>
        <input
          id="password"
          type="password"
          autoComplete="current-password"
          {...register("password")}
          className="h-11 rounded-[6px] border px-3 text-sm"
          style={{
            borderColor: errors.password ? "var(--color-error)" : "var(--color-border-strong)",
            backgroundColor: "var(--color-bg)",
            color: "var(--color-ink)",
          }}
        />
        {errors.password && (
          <p className="text-xs" style={{ color: "var(--color-error)" }} role="alert">
            {errors.password.message}
          </p>
        )}
      </div>

      {serverError && (
        <p
          className="text-sm rounded-[6px] px-3 py-2"
          style={{
            backgroundColor: "rgba(179,59,59,0.08)",
            color: "var(--color-error)",
          }}
          role="alert"
        >
          {serverError}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="h-12 rounded-[10px] text-sm font-medium transition-colors disabled:opacity-60 mt-2"
        style={{
          backgroundColor: "var(--color-primary)",
          color: "var(--color-ink-inverse)",
        }}
      >
        {submitting ? "Accesso in corso…" : "Accedi"}
      </button>
    </form>
  );
}
