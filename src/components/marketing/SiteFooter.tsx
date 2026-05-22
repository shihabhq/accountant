"use client";

import Link from "next/link";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="border-t mt-auto"
      style={{
        backgroundColor: "var(--color-bg)",
        borderColor: "var(--color-border)",
      }}
    >
      <div
        className="mx-auto max-w-[1200px] px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-10"
        style={{
          paddingLeft: "clamp(16px, 4vw, 24px)",
          paddingRight: "clamp(16px, 4vw, 24px)",
        }}
      >
        {/* Brand */}
        <div>
          <p
            className="font-display text-xl font-medium mb-3"
            style={{ color: "var(--color-primary)" }}
          >
            PraticaMente
          </p>
          <p
            className="text-sm leading-relaxed"
            style={{ color: "var(--color-ink-muted)" }}
          >
            Studio commercialista. Contabilità, fiscalità e consulenza seguiti
            con cura e senza ansia.
          </p>
        </div>

        {/* Nav */}
        <div>
          <p
            className="eyebrow mb-4"
            style={{ color: "var(--color-ink-soft)" }}
          >
            Pagine
          </p>
          <nav className="flex flex-col gap-2">
            {[
              { href: "/", label: "Home" },
              { href: "/servizi", label: "Servizi" },
              { href: "/chi-sono", label: "Chi sono" },
              { href: "/prenota", label: "Prenota" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm transition-colors"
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
          </nav>
        </div>

        {/* Contact */}
        <div>
          <p
            className="eyebrow mb-4"
            style={{ color: "var(--color-ink-soft)" }}
          >
            Contatti
          </p>
          <address
            className="not-italic flex flex-col gap-2 text-sm"
            style={{ color: "var(--color-ink-muted)" }}
          >
            <span>Firenze, Italia</span>
            <a
              href="mailto:info@praticamente.it"
              className="transition-colors"
              onMouseEnter={(e) =>
                (e.currentTarget.style.color = "var(--color-accent)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = "var(--color-ink-muted)")
              }
            >
              info@praticamente.it
            </a>
            <span data-placeholder="true">Tel: +39 — — — — — — —</span>
            <span data-placeholder="true">P.IVA: IT — — — — — — — — —</span>
          </address>
        </div>
      </div>

      <div
        className="border-t"
        style={{ borderColor: "var(--color-border)" }}
      >
        <p
          className="text-center py-4 text-xs"
          style={{ color: "var(--color-ink-soft)" }}
        >
          Sito realizzato con cura. © {year} PraticaMente
        </p>
      </div>
    </footer>
  );
}
