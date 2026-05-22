import type { Metadata } from "next";
import Link from "next/link";
import {
  FileText,
  BadgePlus,
  Sparkles,
  MessageCircle,
  Building2,
  Scroll,
  Compass,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Servizi",
  description:
    "Scopri tutti i servizi dello studio PraticaMente: dichiarazioni, partita IVA, regime forfettario, contabilità aziendale e molto altro.",
};

const services = [
  {
    slug: "dichiarazione-redditi",
    icon: FileText,
    name: "Dichiarazione dei Redditi",
    duration: "60 min",
    priceHint: "a partire da €150",
    paragraphs: [
      "La dichiarazione dei redditi può essere complicata, ma non deve esserlo per te. Il nostro studio gestisce la compilazione e l'invio del Modello 730 e del Modello Redditi PF per privati, lavoratori dipendenti e autonomi.",
      "Verifichiamo ogni detrazione e deduzione a cui hai diritto, per garantirti il rimborso più ampio possibile o il minor debito fiscale. Nessuna voce viene trascurata.",
      "Il servizio include anche la gestione di redditi da immobili, redditi da capitale, e situazioni particolari come successioni recenti o periodi all'estero.",
    ],
    includes: [
      "Compilazione e invio del Modello 730 o Redditi PF",
      "Verifica di tutte le detrazioni (spese mediche, ristrutturazioni, figli a carico)",
      "Gestione redditi da immobili e da lavoro autonomo occasionale",
      "Comunicazione dell'esito della dichiarazione",
    ],
    target: "Privati, lavoratori dipendenti, pensionati, autonomi occasionali.",
  },
  {
    slug: "apertura-partita-iva",
    icon: BadgePlus,
    name: "Apertura Partita IVA",
    duration: "45 min",
    priceHint: "a partire da €100",
    paragraphs: [
      "Aprire la partita IVA è il primo passo verso l'autonomia professionale. Ti guidiamo nella scelta del codice ATECO più adatto alla tua attività, del regime fiscale più conveniente e degli adempimenti previdenziali obbligatori.",
      "Non si tratta solo di compilare un modulo: è una decisione che ha impatti fiscali per anni. Per questo la trattiamo con attenzione, valutando ogni aspetto della tua situazione.",
      "Una volta aperta, ti forniamo una guida pratica su come emettere fatture, gestire le scadenze e comunicare con l'Agenzia delle Entrate.",
    ],
    includes: [
      "Scelta del codice ATECO e del regime fiscale",
      "Apertura telematica con l'Agenzia delle Entrate",
      "Iscrizione alla gestione separata INPS",
      "Guida pratica post-apertura (fatturazione, scadenze, obblighi)",
    ],
    target: "Freelance, consulenti, professionisti che iniziano a lavorare in proprio.",
  },
  {
    slug: "regime-forfettario",
    icon: Sparkles,
    name: "Regime Forfettario",
    duration: "45 min",
    priceHint: "a partire da €600/anno",
    paragraphs: [
      "Il regime forfettario è la scelta più semplice ed economica per chi parte o ha ricavi contenuti. Segue regole proprie: imposta sostitutiva, esenzione IVA, obblighi semplificati.",
      "Ci occupiamo di tutto: dalla verifica dei requisiti di accesso, alla gestione delle fatture durante l'anno, fino alla dichiarazione annuale con calcolo e versamento dell'imposta sostitutiva e dei contributi INPS.",
      "Ti aggiorneremo proattivamente se la tua situazione cambia e rischi di uscire dal regime, dandoti il tempo di pianificare in anticipo.",
    ],
    includes: [
      "Verifica dei requisiti e convenienza del regime",
      "Gestione delle fatture e controllo del fatturato",
      "Calcolo e assistenza nel versamento dell'imposta sostitutiva",
      "Gestione INPS (contributi, scadenze, riduzioni per nuovi forfettari)",
      "Dichiarazione annuale (Modello Redditi)",
    ],
    target: "Freelance, professionisti e piccoli imprenditori con ricavi fino a €85.000.",
  },
  {
    slug: "consulenza-fiscale",
    icon: MessageCircle,
    name: "Consulenza Fiscale",
    duration: "30 min",
    priceHint: "a partire da €80",
    paragraphs: [
      "Hai una domanda specifica che non riesci a trovare risposta online? O vuoi capire meglio una situazione prima di prendere una decisione?",
      "La consulenza fiscale è un incontro dedicato interamente alla tua domanda. Nessuna generalità, nessuna risposta preconfezionata: solo la chiarezza di cui hai bisogno.",
      "Puoi scegliere di incontrarti in studio, in videochiamata o telefonicamente, secondo le tue preferenze.",
    ],
    includes: [
      "Analisi della tua situazione specifica",
      "Risposta chiara e pratica alla tua domanda",
      "Eventuale indicazione di passi successivi",
      "Breve riepilogo scritto dopo l'incontro (su richiesta)",
    ],
    target:
      "Chiunque abbia un dubbio fiscale specifico da risolvere senza dover attivare un servizio continuativo.",
  },
  {
    slug: "contabilita-aziendale",
    icon: Building2,
    name: "Contabilità Aziendale",
    duration: "60 min",
    priceHint: "a partire da €200/mese",
    paragraphs: [
      "Per le società e le ditte individuali in contabilità ordinaria, la tenuta dei libri contabili e la produzione del bilancio sono obblighi precisi e complessi.",
      "Gestiamo la contabilità completa della tua azienda: registrazione delle fatture, riconciliazione bancaria, redazione del bilancio d'esercizio e tutti gli adempimenti IVA e IRES/IRPEF.",
      "Lavoriamo in stretta collaborazione con il titolare per garantire che i numeri riflettano sempre la realtà dell'azienda, e che tu abbia sempre una visione chiara della situazione.",
    ],
    includes: [
      "Tenuta libri contabili obbligatori",
      "Liquidazioni IVA periodiche e dichiarazione annuale",
      "Bilancio d'esercizio e nota integrativa",
      "Dichiarazione dei redditi societaria (Redditi SC/SP)",
      "Assistenza in caso di controlli",
    ],
    target: "SRL, SNC, SAS, ditte individuali in contabilità ordinaria.",
  },
  {
    slug: "successioni-donazioni",
    icon: Scroll,
    name: "Successioni e Donazioni",
    duration: "60 min",
    priceHint: "a partire da €300",
    paragraphs: [
      "La perdita di un familiare è già un momento difficile. Noi ci occupiamo di tutte le pratiche burocratiche e fiscali legate alla successione, in modo che tu possa concentrarti sulle cose importanti.",
      "Gestiamo la dichiarazione di successione, la voltura catastale degli immobili, e tutte le comunicazioni con gli enti coinvolti (Agenzia delle Entrate, Catasto, banche).",
      "Anche per le donazioni in vita, valutiamo le implicazioni fiscali e ti guidiamo nella scelta più conveniente per la tua famiglia.",
    ],
    includes: [
      "Dichiarazione di successione",
      "Voltura catastale degli immobili",
      "Comunicazioni con banche e istituti finanziari",
      "Consulenza su donazioni e passaggi generazionali",
      "Calcolo delle imposte di successione",
    ],
    target: "Eredi, famiglie che affrontano successioni o pianificazione patrimoniale intergenerazionale.",
  },
  {
    slug: "pianificazione-tributaria",
    icon: Compass,
    name: "Pianificazione Tributaria",
    duration: "60 min",
    priceHint: "a partire da €200",
    paragraphs: [
      "Pagare le tasse giuste — non di più, non di meno — è un diritto, non un privilegio. Con una pianificazione tributaria ben fatta, puoi ottimizzare legalmente il tuo carico fiscale e gestire meglio i flussi di cassa.",
      "Analizziamo la tua situazione nell'anno in corso e quella prevista per gli anni successivi, identificando le opportunità di risparmio e le aree di rischio.",
      "Il servizio si rivolge sia a privati con patrimoni da gestire, sia a imprenditori che vogliono strutturare meglio la propria attività.",
    ],
    includes: [
      "Analisi della situazione fiscale attuale e proiezioni future",
      "Individuazione di deduzioni e detrazioni non sfruttate",
      "Pianificazione delle scadenze e dei versamenti",
      "Strategie di ottimizzazione nel rispetto della normativa",
      "Report scritto con raccomandazioni",
    ],
    target:
      "Liberi professionisti, imprenditori, privati con patrimoni o situazioni fiscali complesse.",
  },
];

export default function ServiziPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="border-b section-py"
        style={{ borderColor: "var(--color-border)" }}
      >
        <div className="mx-auto max-w-[1200px] container-px">
          <p className="eyebrow mb-4" style={{ color: "var(--color-accent)" }}>
            I nostri servizi
          </p>
          <h1
            className="font-display font-medium mb-4"
            style={{
              fontSize: "clamp(30px, 5vw, 48px)",
              color: "var(--color-ink)",
            }}
          >
            Tutto quello che ti serve,
            <br />
            spiegato con chiarezza.
          </h1>
          <p
            style={{
              fontSize: "18px",
              color: "var(--color-ink-muted)",
              maxWidth: "560px",
              lineHeight: "1.65",
            }}
          >
            Dal primo adempimento alla pianificazione annuale. Ogni servizio è
            pensato per essere pratico, trasparente e senza sorprese.
          </p>
        </div>
      </section>

      {/* Services */}
      <div className="mx-auto max-w-[1200px] container-px">
        {services.map((service, index) => {
          const Icon = service.icon;
          const isEven = index % 2 === 0;
          return (
            <section
              key={service.slug}
              id={service.slug}
              className="section-py border-b grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start"
              style={{ borderColor: "var(--color-border)" }}
            >
              {/* Text */}
              <div className={isEven ? "" : "lg:order-2"}>
                <div className="flex items-center gap-3 mb-6">
                  <Icon
                    size={24}
                    style={{ color: "var(--color-accent)" }}
                  />
                  <span
                    className="eyebrow"
                    style={{ color: "var(--color-ink-soft)" }}
                  >
                    {service.duration}
                  </span>
                </div>
                <h2
                  className="font-display font-medium mb-6"
                  style={{
                    fontSize: "clamp(22px, 3vw, 34px)",
                    color: "var(--color-ink)",
                  }}
                >
                  {service.name}
                </h2>
                {service.paragraphs.map((p, i) => (
                  <p
                    key={i}
                    className="mb-4 leading-relaxed"
                    style={{ color: "var(--color-ink-muted)" }}
                  >
                    {p}
                  </p>
                ))}
                <Link
                  href={`/prenota?servizio=${service.slug}`}
                  className="mt-6 inline-flex h-11 items-center rounded-[10px] px-6 text-sm font-medium transition-colors"
                  style={{
                    backgroundColor: "var(--color-primary)",
                    color: "var(--color-ink-inverse)",
                  }}
                >
                  Prenota questo servizio
                </Link>
              </div>

              {/* Details */}
              <div className={isEven ? "" : "lg:order-1"}>
                <div
                  className="rounded-[16px] p-8 border mb-6"
                  style={{
                    backgroundColor: "var(--color-bg-elevated)",
                    borderColor: "var(--color-border)",
                  }}
                >
                  <p
                    className="eyebrow mb-4"
                    style={{ color: "var(--color-ink-soft)" }}
                  >
                    Cosa include
                  </p>
                  <ul className="flex flex-col gap-3">
                    {service.includes.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-sm leading-relaxed"
                        style={{ color: "var(--color-ink-muted)" }}
                      >
                        <span
                          className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                          style={{ backgroundColor: "var(--color-accent)" }}
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className="rounded-[16px] p-6 border"
                  style={{
                    backgroundColor: "var(--color-accent-soft)",
                    borderColor: "var(--color-border)",
                  }}
                >
                  <p
                    className="eyebrow mb-2"
                    style={{ color: "var(--color-ink-soft)" }}
                  >
                    A chi è rivolto
                  </p>
                  <p
                    className="text-sm leading-relaxed mb-4"
                    style={{ color: "var(--color-ink-muted)" }}
                  >
                    {service.target}
                  </p>
                  <p
                    className="text-sm font-medium"
                    style={{ color: "var(--color-ink)" }}
                    data-placeholder="true"
                  >
                    {service.priceHint}
                  </p>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* CTA */}
      <section
        style={{
          padding: "96px 0",
          backgroundColor: "var(--color-bg-inverse)",
        }}
      >
        <div className="mx-auto max-w-[1200px] px-6 text-center">
          <h2
            className="font-display font-medium mb-6"
            style={{
              fontSize: "clamp(26px, 3.5vw, 40px)",
              color: "var(--color-ink-inverse)",
            }}
          >
            Non sai quale servizio fa per te?
          </h2>
          <p
            className="mb-10 text-lg"
            style={{ color: "rgba(245,239,228,0.7)" }}
          >
            Inizia con una consulenza gratuita di 30 minuti. Capiamo insieme di
            cosa hai bisogno.
          </p>
          <Link
            href="/prenota?servizio=consulenza-fiscale"
            className="inline-flex h-12 items-center rounded-[10px] px-8 text-sm font-medium"
            style={{
              backgroundColor: "var(--color-accent)",
              color: "var(--color-bg-inverse)",
            }}
          >
            Inizia con una consulenza
          </Link>
        </div>
      </section>
    </>
  );
}
