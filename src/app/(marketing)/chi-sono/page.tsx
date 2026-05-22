import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Chi sono",
  description:
    "Scopri chi è Genny e la filosofia dello studio PraticaMente: contabilità umana, attenta, senza ansia.",
};

export default function ChiSonoPage() {
  return (
    <>
      {/* Portrait */}
      <section className="pt-12 sm:pt-16 pb-0">
        <div className="mx-auto max-w-[720px] container-px">
          <div
            className="w-32 h-32 rounded-full mb-8 flex items-center justify-center"
            style={{
              backgroundColor: "var(--color-accent-soft)",
              border: "1px solid var(--color-border)",
            }}
          >
            <span
              className="font-display text-4xl font-medium"
              style={{ color: "var(--color-accent)" }}
              aria-hidden="true"
            >
              G
            </span>
          </div>
          <p className="eyebrow mb-3" style={{ color: "var(--color-accent)" }}>
            Chi sono
          </p>
          <h1
            className="font-display font-medium mb-4"
            style={{
              fontSize: "clamp(30px, 5vw, 48px)",
              color: "var(--color-ink)",
              lineHeight: "1.1",
            }}
          >
            Genny.
          </h1>
          <p
            style={{
              fontSize: "18px",
              color: "var(--color-ink-muted)",
              lineHeight: "1.65",
            }}
            data-placeholder="true"
          >
            Commercialista iscritta all&apos;Ordine dei Dottori Commercialisti
            di Firenze. Lavoro con freelance, piccole imprese e privati da oltre
            quindici anni.
          </p>
        </div>
      </section>

      {/* Content */}
      <article
        className="mx-auto container-px py-12 sm:py-16"
        style={{ maxWidth: "720px" }}
      >
        {/* Il percorso */}
        <section className="mb-16">
          <h2
            className="font-display font-medium mb-6"
            style={{ fontSize: "28px", color: "var(--color-ink)" }}
          >
            Il percorso
          </h2>
          <p
            className="mb-4 leading-relaxed"
            style={{ color: "var(--color-ink-muted)" }}
            data-placeholder="true"
          >
            Mi sono laureata in Economia e Commercio a Firenze e ho iniziato la
            carriera in uno studio associato, dove ho imparato che il lavoro del
            commercialista non è solo tecnico: è prima di tutto una relazione di
            fiducia.
          </p>
          <p
            className="mb-4 leading-relaxed"
            style={{ color: "var(--color-ink-muted)" }}
            data-placeholder="true"
          >
            Nel 2014 ho aperto il mio studio per poter lavorare in modo più
            diretto con i clienti, senza le rigidità delle strutture più grandi.
            Da allora seguo ogni cliente personalmente, senza delegare ad
            assistenti.
          </p>
          <p
            className="leading-relaxed"
            style={{ color: "var(--color-ink-muted)" }}
            data-placeholder="true"
          >
            Ho sviluppato una specializzazione nei regimi fiscali per autonomi e
            freelance, un settore in continua evoluzione che richiede
            aggiornamento costante e attenzione ai dettagli.
          </p>
        </section>

        {/* Pull quote */}
        <blockquote
          className="my-12 sm:my-16 py-6 sm:py-8 px-6 sm:px-8 rounded-[16px]"
          style={{ backgroundColor: "var(--color-accent-soft)" }}
        >
          <p
            className="font-display font-medium leading-snug"
            style={{ fontSize: "clamp(20px, 3.5vw, 28px)", color: "var(--color-ink)" }}
            data-placeholder="true"
          >
            &ldquo;La contabilità non deve essere un peso. Deve essere un
            supporto. Il mio lavoro è trasformarla in questo.&rdquo;
          </p>
          <footer className="mt-4">
            <p
              className="text-sm"
              style={{ color: "var(--color-ink-muted)" }}
            >
              — Genny
            </p>
          </footer>
        </blockquote>

        {/* Il metodo */}
        <section className="mb-16">
          <h2
            className="font-display font-medium mb-6"
            style={{ fontSize: "28px", color: "var(--color-ink)" }}
          >
            Il metodo
          </h2>
          <p
            className="mb-4 leading-relaxed"
            style={{ color: "var(--color-ink-muted)" }}
          >
            Ogni nuovo cliente inizia con una chiamata gratuita di 30 minuti.
            Non per vendere un servizio, ma per capire davvero la situazione e
            capire se posso essere d&apos;aiuto concretamente.
          </p>
          <p
            className="mb-4 leading-relaxed"
            style={{ color: "var(--color-ink-muted)" }}
          >
            Non uso modelli standard né risposte preconfezionate. Ogni
            situazione è diversa, e merita attenzione diversa. Preferisco
            prendermi il tempo necessario piuttosto che rispondere in fretta e
            sbagliare.
          </p>
          <p
            className="leading-relaxed"
            style={{ color: "var(--color-ink-muted)" }}
          >
            Sono disponibile durante l&apos;anno per domande e aggiornamenti:
            non aspetto la dichiarazione per sentire i miei clienti. Le
            scadenze si gestiscono con anticipo, non con fretta.
          </p>
        </section>

        {/* Perché PraticaMente */}
        <section className="mb-16">
          <h2
            className="font-display font-medium mb-6"
            style={{ fontSize: "28px", color: "var(--color-ink)" }}
          >
            Perché PraticaMente
          </h2>
          <p
            className="mb-4 leading-relaxed"
            style={{ color: "var(--color-ink-muted)" }}
          >
            Il nome è un gioco di parole: <em>praticamente</em> come sinonimo
            di &ldquo;quasi, in modo pratico&rdquo;, ma anche{" "}
            <em>pratica</em> + <em>mente</em> — la mente che gestisce la
            pratica, la burocrazia, il fisco.
          </p>
          <p
            className="leading-relaxed"
            style={{ color: "var(--color-ink-muted)" }}
          >
            Ho scelto questo nome perché riflette esattamente quello che voglio
            fare: gestire la parte pratica e noiosa, in modo che tu possa
            concentrarti su quello che ami fare.
          </p>
        </section>

        {/* CTA */}
        <div
          className="rounded-[16px] p-8 border"
          style={{
            backgroundColor: "var(--color-bg-elevated)",
            borderColor: "var(--color-border)",
          }}
        >
          <h3
            className="font-display font-medium text-xl mb-3"
            style={{ color: "var(--color-ink)" }}
          >
            Vuoi conoscerci?
          </h3>
          <p
            className="text-sm leading-relaxed mb-6"
            style={{ color: "var(--color-ink-muted)" }}
          >
            Inizia con una chiamata gratuita di 30 minuti. Nessun impegno, solo
            una conversazione per vedere se facciamo al caso tuo.
          </p>
          <Link
            href="/prenota"
            className="inline-flex h-11 items-center rounded-[10px] px-6 text-sm font-medium"
            style={{
              backgroundColor: "var(--color-primary)",
              color: "var(--color-ink-inverse)",
            }}
          >
            Prenota una consulenza
          </Link>
        </div>
      </article>
    </>
  );
}
