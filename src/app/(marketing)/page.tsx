import type { Metadata } from "next";
import Link from "next/link";
import {
  FileText,
  BadgePlus,
  Sparkles,
  MessageCircle,
  Building2,
  Scroll,
} from "lucide-react";
import { FaqAccordion } from "@/components/marketing/FaqAccordion";

export const metadata: Metadata = {
  title: "PraticaMente | Studio Commercialista",
  description:
    "Dichiarazioni, partita IVA, consulenza fiscale. Tutto seguito di persona, senza giri di parole.",
  openGraph: {
    title: "PraticaMente | Studio Commercialista",
    description:
      "Dichiarazioni, partita IVA, consulenza fiscale. Tutto seguito di persona, senza giri di parole.",
  },
};

const services = [
  {
    slug: "dichiarazione-redditi",
    icon: FileText,
    name: "Dichiarazione dei Redditi",
    desc: "730, Redditi PF, dichiarazioni per privati e autonomi.",
  },
  {
    slug: "apertura-partita-iva",
    icon: BadgePlus,
    name: "Apertura Partita IVA",
    desc: "Codice ATECO, regime fiscale, INPS, comunicazioni iniziali.",
  },
  {
    slug: "regime-forfettario",
    icon: Sparkles,
    name: "Regime Forfettario",
    desc: "Gestione completa per freelance: fatture, scadenze, imposta sostitutiva.",
  },
  {
    slug: "consulenza-fiscale",
    icon: MessageCircle,
    name: "Consulenza Fiscale",
    desc: "Una domanda specifica, una risposta chiara.",
  },
  {
    slug: "contabilita-aziendale",
    icon: Building2,
    name: "Contabilità Aziendale",
    desc: "Tenuta libri, bilanci, adempimenti per SRL e ditte individuali.",
  },
];

const faqs = [
  {
    question: "Posso lavorare con voi anche se vivo fuori città?",
    answer:
      "Sì, gli incontri possono essere in videochiamata. Molti nostri clienti seguono tutto da remoto senza alcun problema.",
  },
  {
    question: "Quanto costa una consulenza iniziale?",
    answer:
      "La prima chiamata di 30 minuti è gratuita. È un'occasione per capire la tua situazione senza impegno.",
  },
  {
    question: "Mi seguite tutto l'anno o solo per la dichiarazione?",
    answer:
      "Tutto l'anno. Siamo disponibili per domande, scadenze fiscali, aggiornamenti normativi e qualsiasi esigenza emerga nel corso dei mesi.",
  },
  {
    question: "Lavorate con il regime forfettario?",
    answer:
      "Sì, è uno dei nostri ambiti principali. Gestiamo tutto: apertura della posizione, fatturazione, scadenze e chiusura annuale.",
  },
  {
    question: "Come ricevo i documenti?",
    answer:
      "Via email cifrata o di persona in studio, secondo la tua preferenza. Puoi anche caricarli in una cartella condivisa sicura.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden section-py">
        <div className="mx-auto max-w-[1200px] container-px grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <p className="eyebrow mb-6" style={{ color: "var(--color-accent)" }}>
              Studio Commercialista · Firenze
            </p>
            <h1
              className="font-display font-medium mb-6 leading-[1.08] tracking-[-0.02em]"
              style={{
                fontSize: "clamp(36px, 6vw, 72px)",
                color: "var(--color-ink)",
              }}
            >
              La tua contabilità,
              <br />
              in mani calme.
            </h1>
            <p
              className="mb-10 leading-relaxed"
              style={{
                fontSize: "clamp(16px, 2vw, 18px)",
                color: "var(--color-ink-muted)",
                maxWidth: "520px",
              }}
            >
              Dichiarazioni, partita IVA, consulenza fiscale. Tutto seguito di
              persona, senza giri di parole.
            </p>
            <div className="flex flex-wrap gap-3 sm:gap-4">
              <Link
                href="/prenota"
                className="inline-flex h-12 items-center rounded-[10px] px-6 sm:px-8 text-sm font-medium transition-colors"
                style={{
                  backgroundColor: "var(--color-primary)",
                  color: "var(--color-ink-inverse)",
                }}
              >
                Prenota una consulenza
              </Link>
              <Link
                href="/servizi"
                className="inline-flex h-12 items-center rounded-[10px] px-6 sm:px-8 text-sm font-medium border transition-colors"
                style={{
                  borderColor: "var(--color-border-strong)",
                  color: "var(--color-ink)",
                }}
              >
                Scopri i servizi
              </Link>
            </div>
          </div>

          {/* Monogram / editorial visual */}
          <div
            className="hidden lg:flex items-center justify-center rounded-[16px] aspect-square max-w-[480px] ml-auto"
            style={{ backgroundColor: "var(--color-accent-soft)" }}
            aria-hidden="true"
          >
            <span
              className="font-display font-medium select-none"
              style={{
                fontSize: "clamp(80px, 15vw, 160px)",
                color: "var(--color-accent)",
                letterSpacing: "-0.04em",
              }}
            >
              PM
            </span>
          </div>
        </div>
      </section>

      {/* ── Trust strip ──────────────────────────────────────────────────── */}
      <section
        className="border-y"
        style={{ borderColor: "var(--color-border)" }}
      >
        <div
          className="mx-auto max-w-[1200px] container-px py-8 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x"
          style={{ borderColor: "var(--color-border)" } as React.CSSProperties}
        >
          {[
            { stat: "15 anni", label: "di esperienza" },
            { stat: "200+", label: "clienti seguiti" },
            { stat: "24 ore", label: "tempo di risposta" },
          ].map((item) => (
            <div
              key={item.stat}
              className="text-center py-6 px-4 sm:px-8"
              style={{ borderColor: "var(--color-border)" }}
            >
              <p
                className="font-display font-medium text-3xl mb-1"
                style={{ color: "var(--color-primary)" }}
              >
                {item.stat}
              </p>
              <p
                className="text-sm"
                style={{ color: "var(--color-ink-muted)" }}
              >
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Services overview ────────────────────────────────────────────── */}
      <section className="section-py">
        <div className="mx-auto max-w-[1200px] container-px">
          <p className="eyebrow mb-4" style={{ color: "var(--color-accent)" }}>
            I nostri servizi
          </p>
          <h2
            className="font-display font-medium mb-12 lg:mb-16"
            style={{
              fontSize: "clamp(26px, 4vw, 40px)",
              color: "var(--color-ink)",
            }}
          >
            Tutto quello di cui hai bisogno,
            <br />
            seguito con attenzione.
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.slug}
                  className="card-hover rounded-[16px] p-6 sm:p-8 border"
                  style={{
                    backgroundColor: "var(--color-bg-elevated)",
                    borderColor: "var(--color-border)",
                  }}
                >
                  <Icon
                    size={24}
                    className="mb-4"
                    style={{ color: "var(--color-accent)" }}
                  />
                  <h3
                    className="font-display font-medium text-xl mb-2"
                    style={{ color: "var(--color-ink)" }}
                  >
                    {service.name}
                  </h3>
                  <p
                    className="text-sm leading-relaxed mb-4"
                    style={{ color: "var(--color-ink-muted)" }}
                  >
                    {service.desc}
                  </p>
                  <Link
                    href={`/servizi#${service.slug}`}
                    className="text-sm font-medium transition-colors"
                    style={{ color: "var(--color-accent)" }}
                  >
                    Scopri di più →
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── How it works ─────────────────────────────────────────────────── */}
      <section
        className="section-py"
        style={{ backgroundColor: "var(--color-accent-soft)" }}
      >
        <div className="mx-auto max-w-[1200px] container-px">
          <p className="eyebrow mb-4" style={{ color: "var(--color-ink-soft)" }}>
            Come funziona
          </p>
          <h2
            className="font-display font-medium mb-12 lg:mb-16"
            style={{
              fontSize: "clamp(26px, 4vw, 40px)",
              color: "var(--color-ink)",
            }}
          >
            Tre passi, nessuna sorpresa.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
            {[
              {
                n: "01",
                title: "Prenoti online",
                desc: "Scegli la data e l'orario che ti comoda. Nessun telefono, nessuna attesa.",
              },
              {
                n: "02",
                title: "Ci sentiamo",
                desc: "Una chiamata o un incontro per capire la tua situazione, senza fretta.",
              },
              {
                n: "03",
                title: "Procediamo con calma",
                desc: "Documenti, scadenze, dichiarazioni. Senza ansia, tutto sotto controllo.",
              },
            ].map((step) => (
              <div key={step.n}>
                <p
                  className="font-display font-medium mb-4"
                  style={{
                    fontSize: "clamp(40px, 6vw, 56px)",
                    color: "var(--color-accent)",
                  }}
                >
                  {step.n}
                </p>
                <h3
                  className="font-display font-medium text-xl sm:text-2xl mb-3"
                  style={{ color: "var(--color-ink)" }}
                >
                  {step.title}
                </h3>
                <p
                  className="leading-relaxed"
                  style={{ color: "var(--color-ink-muted)" }}
                >
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── About preview ────────────────────────────────────────────────── */}
      <section className="section-py">
        <div className="mx-auto max-w-[1200px] container-px grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
          <div
            className="rounded-[16px] aspect-square max-w-[320px] md:max-w-[400px] flex items-center justify-center mx-auto md:mx-0"
            style={{
              backgroundColor: "var(--color-bg-elevated)",
              border: "1px solid var(--color-border)",
            }}
          >
            <span
              className="font-display text-7xl font-medium"
              style={{ color: "var(--color-border-strong)" }}
              aria-hidden="true"
            >
              G
            </span>
          </div>
          <div>
            <p className="eyebrow mb-4" style={{ color: "var(--color-accent)" }}>
              Chi sono
            </p>
            <h2
              className="font-display font-medium mb-6"
              style={{
                fontSize: "clamp(24px, 3.5vw, 40px)",
                color: "var(--color-ink)",
              }}
            >
              Genny, commercialista.
            </h2>
            <p
              className="leading-relaxed mb-4"
              style={{ color: "var(--color-ink-muted)" }}
              data-placeholder="true"
            >
              Da quindici anni accompagno freelance, piccole imprese e privati
              nel navigare il mondo fiscale italiano. Non con moduli e sigle, ma
              con chiarezza e rispetto per il tuo tempo.
            </p>
            <p
              className="leading-relaxed mb-8"
              style={{ color: "var(--color-ink-muted)" }}
              data-placeholder="true"
            >
              Ho fondato PraticaMente perché credo che la contabilità debba
              essere un supporto, non un peso. Ogni cliente merita attenzione
              vera, non risposte automatiche.
            </p>
            <Link
              href="/chi-sono"
              className="text-sm font-medium transition-colors"
              style={{ color: "var(--color-accent)" }}
            >
              Leggi di più →
            </Link>
          </div>
        </div>
      </section>

      {/* ── Testimonials ─────────────────────────────────────────────────── */}
      <section
        className="section-py"
        style={{ backgroundColor: "var(--color-bg-elevated)" }}
      >
        <div className="mx-auto max-w-[1200px] container-px">
          <p className="eyebrow mb-4" style={{ color: "var(--color-accent)" }}>
            Cosa dicono i clienti
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mt-12">
            {[
              {
                quote:
                  "Finalmente un commercialista che spiega le cose in modo chiaro, senza farmi sentire stupida. Da quando lavoro con Genny dormo meglio.",
                name: "Marta R.",
                role: "Freelance designer",
              },
              {
                quote:
                  "Ha sistemato anni di disordine fiscale in pochi mesi. Professionale, precisa e sempre disponibile. Non cambierei mai.",
                name: "Lorenzo D.",
                role: "Titolare ristorante",
              },
              {
                quote:
                  "Come medico libero professionista ho esigenze specifiche. Genny le conosce tutte e mi aggiorna sulle novità senza che io debba chiedere.",
                name: "Chiara B.",
                role: "Medico libero professionista",
              },
            ].map((t) => (
              <blockquote
                key={t.name}
                className="rounded-[16px] p-6 sm:p-8 border"
                style={{
                  borderColor: "var(--color-border)",
                  boxShadow: "var(--shadow-sm)",
                  backgroundColor: "var(--color-bg-elevated)",
                }}
                data-placeholder="true"
              >
                <p
                  className="leading-relaxed mb-6 italic"
                  style={{ color: "var(--color-ink-muted)" }}
                >
                  &ldquo;{t.quote}&rdquo;
                </p>
                <footer>
                  <p
                    className="font-medium text-sm"
                    style={{ color: "var(--color-ink)" }}
                  >
                    {t.name}
                  </p>
                  <p
                    className="text-sm"
                    style={{ color: "var(--color-ink-soft)" }}
                  >
                    {t.role}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────────────────── */}
      <section className="section-py">
        <div className="mx-auto max-w-[1200px] container-px">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            <div>
              <p
                className="eyebrow mb-4"
                style={{ color: "var(--color-accent)" }}
              >
                Domande frequenti
              </p>
              <h2
                className="font-display font-medium"
                style={{
                  fontSize: "clamp(26px, 4vw, 40px)",
                  color: "var(--color-ink)",
                }}
              >
                Hai ancora dubbi?
                <br />
                Le risposte sono qui.
              </h2>
            </div>
            <FaqAccordion items={faqs} />
          </div>
        </div>
      </section>

      {/* ── Final CTA ────────────────────────────────────────────────────── */}
      <section
        className="section-py"
        style={{ backgroundColor: "var(--color-bg-inverse)" }}
      >
        <div className="mx-auto max-w-[1200px] container-px text-center">
          <h2
            className="font-display font-medium mb-6"
            style={{
              fontSize: "clamp(26px, 4vw, 48px)",
              color: "var(--color-ink-inverse)",
            }}
          >
            Inizia con una chiamata
            <br />
            gratuita di 30 minuti.
          </h2>
          <p
            className="mb-10 text-base sm:text-lg"
            style={{ color: "rgba(245,239,228,0.7)" }}
          >
            Nessun impegno. Solo una conversazione per capire come possiamo
            aiutarti.
          </p>
          <Link
            href="/prenota"
            className="inline-flex h-12 items-center rounded-[10px] px-8 text-sm font-medium transition-colors"
            style={{
              backgroundColor: "var(--color-accent)",
              color: "var(--color-bg-inverse)",
            }}
          >
            Prenota ora
          </Link>
        </div>
      </section>
    </>
  );
}
