"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/servizi", label: "Servizi" },
  { href: "/chi-sono", label: "Chi sono" },
];

export function SiteNav() {
  const [open, setOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-40 border-b"
      style={{
        backgroundColor: "var(--color-bg)",
        borderColor: "var(--color-border)",
      }}
    >
      <div
        className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-6"
        style={{ paddingLeft: "clamp(16px, 4vw, 24px)", paddingRight: "clamp(16px, 4vw, 24px)" }}
      >
        {/* Wordmark */}
        <Link
          href="/"
          className="font-display text-[22px] font-medium tracking-tight"
          style={{ color: "var(--color-primary)" }}
        >
          PraticaMente
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[15px] font-medium transition-colors"
              style={{ color: "var(--color-ink-muted)" }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.color = "var(--color-ink)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = "var(--color-ink-muted)")
              }
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/prenota"
            className="inline-flex h-11 items-center rounded-[10px] px-6 text-sm font-medium transition-colors"
            style={{
              backgroundColor: "var(--color-primary)",
              color: "var(--color-ink-inverse)",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.backgroundColor =
                "var(--color-primary-hover)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor = "var(--color-primary)")
            }
          >
            Prenota una consulenza
          </Link>
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 rounded-md"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Chiudi menu" : "Apri menu"}
          aria-expanded={open}
        >
          {open ? (
            <X size={24} style={{ color: "var(--color-ink)" }} />
          ) : (
            <Menu size={24} style={{ color: "var(--color-ink)" }} />
          )}
        </button>
      </div>

      {/* Mobile sheet */}
      {open && (
        <div
          className="md:hidden border-t"
          style={{
            backgroundColor: "var(--color-bg)",
            borderColor: "var(--color-border)",
          }}
        >
          <nav className="flex flex-col gap-1 px-6 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="py-3 text-base font-medium border-b"
                style={{
                  color: "var(--color-ink)",
                  borderColor: "var(--color-border)",
                }}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/prenota"
              className="mt-4 inline-flex h-12 items-center justify-center rounded-[10px] px-6 text-sm font-medium"
              style={{
                backgroundColor: "var(--color-primary)",
                color: "var(--color-ink-inverse)",
              }}
              onClick={() => setOpen(false)}
            >
              Prenota una consulenza
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
