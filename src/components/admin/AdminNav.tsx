"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import {
  LayoutDashboard,
  Calendar,
  Briefcase,
  Clock,
  Settings,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";

const navItems = [
  { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/calendario", label: "Calendario", icon: Calendar },
  { href: "/admin/servizi", label: "Servizi", icon: Briefcase },
  { href: "/admin/disponibilita", label: "Disponibilità", icon: Clock },
  { href: "/admin/impostazioni", label: "Impostazioni", icon: Settings },
];

function NavContent({
  pathname,
  onNavigate,
  onLogout,
}: {
  pathname: string;
  onNavigate?: () => void;
  onLogout: () => void;
}) {
  return (
    <>
      {/* Logo */}
      <div
        className="px-6 py-5 border-b"
        style={{ borderColor: "var(--color-border)" }}
      >
        <Link
          href="/admin/dashboard"
          className="font-display font-medium text-lg"
          style={{ color: "var(--color-primary)" }}
          onClick={onNavigate}
        >
          PraticaMente
        </Link>
        <p
          className="text-xs mt-0.5"
          style={{ color: "var(--color-ink-soft)" }}
        >
          Pannello admin
        </p>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 flex flex-col gap-1">
        {navItems.map(({ href, label, icon: Icon }) => {
          const active = pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              onClick={onNavigate}
              className="flex items-center gap-3 px-3 py-2.5 rounded-[6px] text-sm font-medium transition-colors"
              style={{
                backgroundColor: active
                  ? "var(--color-accent-soft)"
                  : "transparent",
                color: active
                  ? "var(--color-primary)"
                  : "var(--color-ink-muted)",
              }}
            >
              <Icon size={18} />
              {label}
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div
        className="px-3 py-4 border-t"
        style={{ borderColor: "var(--color-border)" }}
      >
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-[6px] text-sm font-medium transition-colors"
          style={{ color: "var(--color-ink-muted)" }}
        >
          <LogOut size={18} />
          Esci
        </button>
      </div>
    </>
  );
}

export function AdminNav() {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/admin/login");
  };

  return (
    <>
      {/* Desktop sidebar */}
      <aside
        className="hidden md:flex w-60 shrink-0 flex-col border-r"
        style={{
          backgroundColor: "var(--color-bg-elevated)",
          borderColor: "var(--color-border)",
        }}
      >
        <NavContent
          pathname={pathname}
          onLogout={handleLogout}
        />
      </aside>

      {/* Mobile top bar */}
      <div
        className="md:hidden fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-4 h-14 border-b"
        style={{
          backgroundColor: "var(--color-bg-elevated)",
          borderColor: "var(--color-border)",
        }}
      >
        <Link
          href="/admin/dashboard"
          className="font-display font-medium text-lg"
          style={{ color: "var(--color-primary)" }}
        >
          PraticaMente
        </Link>
        <button
          onClick={() => setMobileOpen(true)}
          className="p-2 rounded-[6px]"
          aria-label="Apri menu"
          style={{ color: "var(--color-ink)" }}
        >
          <Menu size={22} />
        </button>
      </div>

      {/* Mobile drawer overlay */}
      {mobileOpen && (
        <div
          className="md:hidden fixed inset-0 z-50 flex"
          role="dialog"
          aria-modal="true"
          aria-label="Menu navigazione"
        >
          {/* Backdrop */}
          <button
            className="absolute inset-0 bg-black/40"
            onClick={() => setMobileOpen(false)}
            aria-label="Chiudi menu"
            tabIndex={-1}
          />

          {/* Drawer */}
          <aside
            className="relative w-72 flex flex-col h-full"
            style={{
              backgroundColor: "var(--color-bg-elevated)",
              borderRight: `1px solid var(--color-border)`,
            }}
          >
            {/* Close button */}
            <button
              onClick={() => setMobileOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-[6px]"
              aria-label="Chiudi menu"
              style={{ color: "var(--color-ink-muted)" }}
            >
              <X size={20} />
            </button>

            <NavContent
              pathname={pathname}
              onNavigate={() => setMobileOpen(false)}
              onLogout={handleLogout}
            />
          </aside>
        </div>
      )}
    </>
  );
}
