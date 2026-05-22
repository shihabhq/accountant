# CLAUDE.md — PraticaMente

> Project brief for Claude Code. Treat this file as the single source of truth.
> If something is ambiguous, ask once and write the decision back into this file
> before continuing.

---

## 1. Project Snapshot

| | |
|---|---|
| **Client** | Genny — *commercialista* (Italian accountant) |
| **Brand** | **PraticaMente** ("praticamente" = *practically*; also "pratica" + "mente" = paperwork + mind) |
| **Audience** | Italian freelancers, small businesses, and private individuals |
| **Deliverable** | Public marketing site + private admin system + shareable booking link + live chat |
| **Timeline** | 2 weeks from kickoff |
| **Language of site copy** | Italian (it-IT) |
| **Language of code/docs** | English |

The brand idea is *human, calm, methodical accounting*. Not loud, not corporate, not "fintech-blue". Think: a small Italian studio that takes paperwork seriously but treats clients with warmth.

---

## 2. Scope

### In scope
1. **Public marketing site**
   - Landing page (`/`)
   - Services page (`/servizi`)
   - Contact / about (`/chi-sono`)
   - Public booking flow (`/prenota`)
2. **Admin (Genny only)**
   - Login (`/admin/login`)
   - Dashboard with today + upcoming appointments
   - Calendar (month / week / day)
   - Service management (create/edit/disable)
   - Availability rules + day overrides
   - Settings (profile, working hours, notification email)
3. **Live chat widget** — floating, present on every public page, powered by a provided API key.
4. **Transactional emails** — booking confirmation to client + notification to Genny.

### Out of scope (v1)
- Payments / invoicing
- Multi-user staff accounts
- Client portal with document upload (note as a v2 candidate)
- Multi-language (English version) — keep the structure i18n-ready but ship Italian only

---

## 3. Tech Stack

Use these unless there's a strong reason not to:

- **Architecture:** Single full-stack **Next.js** repo — frontend, API routes, and server actions all live in the same app. No separate backend service.
- **Package manager:** **npm** (use `npm install`, `npm run …`, commit `package-lock.json`). Don't mix in pnpm/yarn/bun lockfiles.
- **Framework:** Next.js 15 (App Router) + TypeScript (strict)
- **Styling:** Tailwind CSS v4 + CSS variables for design tokens
- **UI primitives:** shadcn/ui (Radix under the hood) — install as needed, don't bulk-add
- **Database + Auth:** Supabase (Postgres, Row Level Security, Supabase Auth)
- **ORM:** Prisma OR direct `supabase-js` — pick one, stay consistent
- **Forms:** React Hook Form + Zod
- **Dates:** `date-fns` + `date-fns-tz` (timezone: `Europe/Rome`)
- **Calendar UI:** `react-big-calendar` for admin, custom lightweight grid for the public booking step (don't ship a heavy library to public visitors)
- **Email:** Resend (or Supabase SMTP if Resend isn't available) with React Email templates
- **Hosting:** Vercel for the app, Supabase for DB + storage
- **Icons:** `lucide-react`
- **Fonts:** Google Fonts via `next/font` (see §5)

---

## 4. Information Architecture

```
/
├── /                       Landing page
├── /servizi                Services overview + detail
├── /chi-sono               About Genny
├── /prenota                Public booking entry (service picker → date → time → details)
│   └── /prenota/conferma   Confirmation screen
├── /admin
│   ├── /login
│   ├── /dashboard          Today + this week
│   ├── /calendario         Month/week/day calendar
│   ├── /appuntamenti/[id]  Appointment detail/edit
│   ├── /servizi            Manage services
│   ├── /disponibilita      Availability rules + day overrides
│   └── /impostazioni       Profile + working hours + notification email
└── /api
    ├── /bookings           POST create, GET list
    ├── /availability       GET available slots for a date+service
    └── /chat               (Proxy if needed; see §10)
```

Shareable booking link: **`https://praticamente.it/prenota`** — clean root, no slug. If a per-service deep link is useful, support `/prenota?servizio=apertura-partita-iva`.

---

## 5. Design System

### 5.1 Vibe

Editorial, warm, quiet. Generous whitespace. Serif headlines. A muted, slightly green-leaning palette with a single gold accent. No gradients-as-decoration, no glassmorphism, no neon. Photography (if any) should feel like natural light, paper, plants, ceramics — not stock-photo handshakes.

### 5.2 Color Tokens

Define as CSS variables under `:root` and wire them into Tailwind via `@theme`.

```css
:root {
  /* Surfaces */
  --color-bg:           #F7F2E8;  /* warm ivory — primary background */
  --color-bg-elevated:  #FFFCF6;  /* cards, modals */
  --color-bg-inverse:   #1F3D3A;  /* deep teal-green — used on dark sections */

  /* Brand */
  --color-primary:      #1F3D3A;  /* deep teal-green: trust, calm */
  --color-primary-hover:#16302D;
  --color-accent:       #C9A868;  /* refined gold — for CTAs, underlines, marks */
  --color-accent-soft:  #E8D9B0;  /* hover/secondary accent */
  --color-terracotta:   #C66A4A;  /* warm Italian touch, used sparingly (≤1 per screen) */

  /* Text */
  --color-ink:          #1B201E;  /* near-black */
  --color-ink-muted:    #5A615E;  /* secondary text */
  --color-ink-soft:     #8A8F8C;  /* tertiary, hints */
  --color-ink-inverse:  #F5EFE4;  /* text on dark sections */

  /* Lines */
  --color-border:       #E2DACB;
  --color-border-strong:#C9C0AE;

  /* Status */
  --color-success:      #4A7C59;
  --color-warning:      #B98A2A;
  --color-error:        #B33B3B;
  --color-info:         #4A6B7C;
}
```

Contrast requirements: every text/background combination must clear **WCAG AA (4.5:1)**. Verify the muted ink on ivory pair specifically.

### 5.3 Typography

Two families. No third.

- **Display / headlines:** `Fraunces` (Google Fonts, variable). Weights 400, 500, 600. Optical size axis on. Use slightly tighter tracking on large sizes.
- **Body / UI:** `Inter` (Google Fonts, variable). Weights 400, 500, 600.

Load via `next/font/google` with `display: swap` and only the weights above.

Type scale (use Tailwind arbitrary values or extend the theme):

| Token | Size / Line / Tracking | Font | Use |
|---|---|---|---|
| `display-xl` | 72 / 1.05 / -0.02em | Fraunces 500 | Hero only |
| `display-lg` | 56 / 1.08 / -0.02em | Fraunces 500 | Section openers |
| `h1` | 40 / 1.15 / -0.01em | Fraunces 500 | Page titles |
| `h2` | 30 / 1.2 / -0.01em | Fraunces 500 | Subsections |
| `h3` | 22 / 1.3 / 0 | Fraunces 500 | Card titles |
| `eyebrow` | 13 / 1.2 / 0.12em uppercase | Inter 600 | Section labels |
| `body-lg` | 18 / 1.65 / 0 | Inter 400 | Lead paragraphs |
| `body` | 16 / 1.65 / 0 | Inter 400 | Default |
| `body-sm` | 14 / 1.55 / 0 | Inter 400 | Meta, captions |
| `mono-sm` | 13 / 1.5 / 0 | (system mono) | Times, IDs |

Mobile: drop display-xl to 44, display-lg to 36, h1 to 30.

### 5.4 Spacing, Radius, Shadow

- **Container max width:** 1200px, gutters 24px (16px on mobile).
- **Section vertical padding:** 96px desktop, 64px mobile.
- **Radius:** `--radius-sm: 6px`, `--radius-md: 10px`, `--radius-lg: 16px`, `--radius-pill: 999px`.
- **Shadow:** `--shadow-sm: 0 1px 2px rgba(31, 61, 58, 0.06);` and `--shadow-md: 0 8px 24px -8px rgba(31, 61, 58, 0.12);`. No heavy shadows.

### 5.5 Component Rules

- **Buttons:** 44px min height (touch target), `--radius-md`, 16px horizontal padding for default, 24px for primary CTAs. Primary = solid `--color-primary` with `--color-ink-inverse` text. Secondary = transparent with 1px `--color-border-strong` border. Tertiary = link with gold underline on hover (animate width).
- **Inputs:** 1px border `--color-border-strong`, `--radius-sm`, 12px vertical padding, focus ring 2px `--color-accent` with 2px offset.
- **Cards:** `--color-bg-elevated`, 1px `--color-border`, `--radius-lg`, `--shadow-sm`. Hover: lift to `--shadow-md`, 200ms.
- **Motion:** transitions 180–220ms, ease `cubic-bezier(0.22, 1, 0.36, 1)`. No bouncy springs. Respect `prefers-reduced-motion`.
- **Focus:** always visible, never `outline: none` without a replacement.

---

## 6. Page-by-Page Spec

### 6.1 Landing (`/`)

**Sections, top to bottom:**

1. **Top bar** — logo wordmark "PraticaMente" (Fraunces 500, 22px) on the left; nav links *Servizi · Chi sono · Prenota* on the right; mobile: hamburger to a full-bleed sheet.
2. **Hero**
   - Eyebrow: `STUDIO COMMERCIALISTA · FIRENZE` (placeholder city — confirm with Genny)
   - Headline: **"La tua contabilità, in mani calme."**
   - Subhead: "Dichiarazioni, partita IVA, consulenza fiscale. Tutto seguito di persona, senza giri di parole."
   - Primary CTA: `Prenota una consulenza` → `/prenota`
   - Secondary: `Scopri i servizi` → `/servizi`
   - Right side: a single editorial visual — a hand-drawn arch / soft serif "PM" monogram in `--color-accent`, or a calm still-life photo. **No stock photo of a handshake or a calculator.**
3. **Trust strip** — three short stats with a thin divider between them: *15 anni di esperienza · 200+ clienti seguiti · Risposta entro 24 ore*.
4. **Services overview** — grid of 6 service cards (see §7). Each card: icon (Lucide, 24px, in accent), title (h3), 2-line description, "Scopri di più →" link.
5. **How it works** — three steps with numerals (Fraunces 56px in accent):
   1. *Prenoti online* — Scegli il servizio e l'orario che ti comoda.
   2. *Ci sentiamo* — Una chiamata o un incontro per capire la tua situazione.
   3. *Procediamo con calma* — Documenti, scadenze, dichiarazioni. Senza ansia.
6. **About preview** — small portrait + 3 sentences about Genny + link to `/chi-sono`.
7. **Testimonials** — 3 short quotes in a row. Use realistic placeholder Italian names (Marta R., freelance designer · Lorenzo D., titolare ristorante · Chiara B., medico libero professionista). Mark them with `data-placeholder="true"` so Genny can swap them.
8. **FAQ** — accordion, 5 questions. Sample:
   - *Posso lavorare con voi anche se vivo fuori città?* — Sì, gli incontri possono essere in videochiamata.
   - *Quanto costa una consulenza iniziale?* — La prima chiamata di 30 minuti è gratuita.
   - *Mi seguite tutto l'anno o solo per la dichiarazione?* — Tutto l'anno.
   - *Lavorate con il regime forfettario?* — Sì, è uno dei nostri ambiti principali.
   - *Come ricevo i documenti?* — Via email cifrata o di persona.
9. **Final CTA** — full-bleed band on `--color-bg-inverse` with ivory text. Heading + single button.
10. **Footer** — three columns: brand + tagline; nav links; contact (email, phone, address, P.IVA). Tiny line: "Sito realizzato con cura. © {anno}".

### 6.2 Services (`/servizi`)

- Hero (small): page title + lead paragraph.
- For each of the 7 services (see §7): a full row alternating image/text sides — service name (h2), 3 short paragraphs of plain Italian, a bullet list of "Cosa include", an "A chi è rivolto" callout, price-range hint ("a partire da €X" — placeholder), and a "Prenota questo servizio" button that deep-links to `/prenota?servizio=<slug>`.

### 6.3 Chi sono (`/chi-sono`)

Editorial single column, 720px max width:
- Portrait at top (placeholder photo)
- Three sections: *Il percorso*, *Il metodo*, *Perché PraticaMente*.
- Pull-quote in Fraunces 32px on `--color-accent-soft` background.
- CTA at the bottom.

### 6.4 Booking (`/prenota`) — public

Three-step flow on one route, state in URL search params so refresh doesn't lose progress.

**Step 1 — Choose service**
- List of active services. Card shows name, duration (e.g. *45 min*), short description, and "Seleziona".
- If the URL has `?servizio=<slug>`, skip directly to step 2 pre-selected.

**Step 2 — Choose date & time**
- Left: month calendar. Disable past dates and dates with zero availability.
- Right: list of slot buttons for the selected date, generated from §8 logic.
- Show timezone hint: *Tutti gli orari sono in ora italiana (Europe/Rome).*

**Step 3 — Your details**
- Form fields: `nome`, `email`, `telefono`, `tipo_incontro` (radio: *In studio · Videochiamata · Telefono*), `note` (textarea, optional).
- Zod validation. Italian error messages.
- Submit → POST `/api/bookings` → on success route to `/prenota/conferma?id=<id>`.

**Confirmation (`/prenota/conferma`)**
- Big checkmark in accent, "Prenotazione confermata".
- Summary box: service, date/time, meeting type, Genny's contact.
- "Aggiungi al calendario" — generates an `.ics` file.
- "Hai bisogno di disdire o spostare? Scrivi a [email]."

### 6.5 Admin

- **Login** — email + password, magic-link fallback. Single allowed user (gate via Supabase RLS + an `is_admin` flag, or check email against `ADMIN_EMAIL` env var).
- **Dashboard** — three cards across the top: *Oggi*, *Questa settimana*, *In attesa di conferma*. Below: a list of today's appointments with quick actions (confermare, riprogrammare, annullare).
- **Calendar** — `react-big-calendar` with month/week/day. Click event → side drawer with details and actions. Drag to reschedule (optional, behind a feature flag if time is tight).
- **Services** — table with toggle for active, edit dialog with name, slug (auto-generated, editable), duration, description, price hint, display order.
- **Availability** — two tabs:
  - *Orari settimanali*: for each weekday, list of start–end ranges (e.g. Mon 09:00–12:30, 14:30–18:00).
  - *Eccezioni*: pick a date → mark as fully blocked, or override with custom hours.
- **Settings** — profile (name, email, phone, address), notification email for new bookings, time zone (default `Europe/Rome`), buffer between appointments (default 15 min).

---

## 7. Services (invented — Genny can rename later)

Seed the `services` table with these. Slugs are stable; names can change.

| Slug | Name | Duration | Short description |
|---|---|---|---|
| `dichiarazione-redditi` | Dichiarazione dei Redditi | 60 min | 730, Redditi PF, dichiarazioni per privati e autonomi. |
| `apertura-partita-iva` | Apertura Partita IVA | 45 min | Codice ATECO, regime fiscale, INPS, comunicazioni iniziali. |
| `regime-forfettario` | Regime Forfettario | 45 min | Gestione completa per freelance: fatture, scadenze, imposta sostitutiva. |
| `consulenza-fiscale` | Consulenza Fiscale | 30 min | Una domanda specifica, una risposta chiara. |
| `contabilita-aziendale` | Contabilità Aziendale | 60 min | Tenuta libri, bilanci, adempimenti per SRL e ditte individuali. |
| `successioni-donazioni` | Successioni e Donazioni | 60 min | Pratiche, dichiarazione di successione, voltura catastale. |
| `pianificazione-tributaria` | Pianificazione Tributaria | 60 min | Strategia annuale per ottimizzare carico fiscale e flussi di cassa. |

Each gets a Lucide icon: `FileText`, `BadgePlus`, `Sparkles`, `MessageCircle`, `Building2`, `Scroll`, `Compass` respectively.

---

## 8. Database Schema (Supabase / Postgres)

All tables in schema `public`. Use `uuid` PKs, `timestamptz` everywhere, `created_at`/`updated_at` on every table, soft-delete only where noted.

```sql
-- 8.1 Services Genny offers
create table services (
  id              uuid primary key default gen_random_uuid(),
  slug            text not null unique,
  name            text not null,
  description     text not null default '',
  long_description text not null default '',
  duration_minutes int  not null check (duration_minutes between 15 and 240),
  price_hint      text,                       -- e.g. "a partire da €80"
  meeting_types   text[] not null default '{in_person,video,phone}',
  display_order   int  not null default 0,
  is_active       bool not null default true,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

-- 8.2 Weekly availability rules
create table availability_rules (
  id           uuid primary key default gen_random_uuid(),
  day_of_week  int  not null check (day_of_week between 0 and 6), -- 0 = Sunday
  start_time   time not null,
  end_time     time not null,
  is_active    bool not null default true,
  created_at   timestamptz not null default now(),
  check (start_time < end_time)
);

-- 8.3 Day-level overrides (block a day, or replace the day's hours)
create table availability_overrides (
  id           uuid primary key default gen_random_uuid(),
  date         date not null,
  start_time   time,
  end_time     time,
  is_blocked   bool not null default false,
  reason       text,
  created_at   timestamptz not null default now(),
  check (
    (is_blocked = true and start_time is null and end_time is null)
    or (is_blocked = false and start_time is not null and end_time is not null and start_time < end_time)
  )
);

-- 8.4 Appointments
create type appointment_status as enum ('pending','confirmed','cancelled','completed','no_show');
create type meeting_type      as enum ('in_person','video','phone');

create table appointments (
  id            uuid primary key default gen_random_uuid(),
  service_id    uuid not null references services(id) on delete restrict,
  client_name   text not null,
  client_email  text not null,
  client_phone  text,
  starts_at     timestamptz not null,
  ends_at       timestamptz not null,
  meeting_type  meeting_type not null default 'video',
  notes         text,
  status        appointment_status not null default 'confirmed',
  cancellation_reason text,
  ics_uid       text not null default gen_random_uuid()::text,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now(),
  check (ends_at > starts_at)
);

create index appointments_starts_at_idx on appointments (starts_at);
create unique index appointments_no_overlap_idx
  on appointments (starts_at)
  where status in ('pending','confirmed');

-- 8.5 Chat (optional — only if you want to persist conversations)
create table chat_sessions (
  id           uuid primary key default gen_random_uuid(),
  visitor_id   text not null,           -- cookie/local id, not PII
  created_at   timestamptz not null default now()
);

create table chat_messages (
  id           uuid primary key default gen_random_uuid(),
  session_id   uuid not null references chat_sessions(id) on delete cascade,
  role         text not null check (role in ('user','assistant','system')),
  content      text not null,
  created_at   timestamptz not null default now()
);
```

**RLS policies (essential):**
- `services`: public `select` where `is_active = true`; admin `all`.
- `availability_*`: no public access; admin `all`. Slot computation happens server-side via a service role key.
- `appointments`: public `insert` only (anonymous bookings) and only when the proposed slot validates against availability; admin `all`.
- `chat_*`: no public read; insert allowed for the visitor's own `session_id` (validated by signed cookie); admin `all`.

**Slot generation logic (server, `/api/availability`):**
1. Input: `service_id`, `date` (YYYY-MM-DD).
2. Look up service duration + buffer (15 min default).
3. Determine the day's window: override > weekly rule > nothing.
4. Walk the window in `duration + buffer` steps, generating candidate slots.
5. Drop slots that overlap existing appointments (`status in ('pending','confirmed')`).
6. Drop slots in the past (compare against `now()` in `Europe/Rome`).
7. Return as ISO strings in `Europe/Rome`.

---

## 9. Booking API

```
POST /api/bookings
Body: {
  service_slug: string,
  starts_at: ISO string,   // local Europe/Rome time
  meeting_type: 'in_person'|'video'|'phone',
  client: { nome, email, telefono?, note? }
}
Response 201: { id, starts_at, ends_at, service: {...} }
Errors:
  400 invalid input (Zod)
  409 slot no longer available (re-validate, return new availability)
  429 rate-limited (max 5/min per IP)
```

On success:
- Insert row with `status='confirmed'`.
- Send email to client (Italian) with `.ics` attachment.
- Send email to Genny with appointment summary.
- Optionally enqueue a 24h-before reminder (v2).

---

## 10. Live Chat

A floating button in the bottom-right of every public page. Round, 56px, `--color-primary` background, white message icon, gentle shadow. Click opens a 380×560 widget anchored to the same corner.

**API key:** provided by the client. Store as `CHAT_API_KEY` in env vars. **Never expose this on the client.** All chat traffic goes through a server route at `POST /api/chat` that proxies to the provider using the secret key.

**Until the provider/spec is given,** scaffold against a generic OpenAI-style endpoint and isolate the call in a single file (`lib/chat/provider.ts`) with an interface like:

```ts
type ChatMessage = { role: 'user' | 'assistant' | 'system'; content: string };
interface ChatProvider {
  send(messages: ChatMessage[], opts?: { signal?: AbortSignal }): Promise<{ reply: string }>;
}
```

So the real provider can be dropped in by swapping one file.

**System prompt for the assistant** (Italian):
> Sei l'assistente virtuale dello studio PraticaMente, di Genny.
> Aiuti i visitatori a capire i servizi, a prenotare un appuntamento e a trovare informazioni sul sito.
> Non dai mai consulenza fiscale, legale o tributaria specifica: se la domanda è tecnica, inviti gentilmente a prenotare una consulenza.
> Rispondi in italiano, in modo cortese, breve e chiaro. Massimo 4-5 frasi.
> Se non sai qualcosa, dillo onestamente e proponi di scrivere una mail o prenotare.

**UI states to handle:** closed, opening, loading first reply, streaming, error, rate-limited. Persist the session id in `localStorage` so the visitor sees their history on reload.

**Privacy:** show a one-line notice on first open: *"Conversazioni anonime. Premi 'Cancella' in basso per eliminare la cronologia."*

---

## 11. Auth

- Supabase Auth, email + password and magic link enabled.
- Single admin: gate by env var `ADMIN_EMAIL`. Middleware on `/admin/*` redirects non-admins to `/admin/login`.
- Session cookies via `@supabase/ssr`.
- No self-signup. Remove the signup route entirely.

---

## 12. Email

Transactional emails via Resend. Two templates (React Email):

1. **`BookingConfirmation`** (to client, Italian)
   - Subject: `Appuntamento confermato — PraticaMente`
   - Body: warm greeting, summary table (servizio, data, ora, modalità), .ics attachment, contact for changes.
2. **`BookingNotification`** (to Genny)
   - Subject: `Nuovo appuntamento: <servizio> — <data> <ora>`
   - Body: full client details + link to `/admin/appuntamenti/<id>`.

Sender: `prenotazioni@praticamente.it` (placeholder — confirm domain). DKIM/SPF setup goes in the README.

---

## 13. Environment Variables

```
# Public
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
NEXT_PUBLIC_SITE_URL=https://praticamente.it

# Server only
SUPABASE_SERVICE_ROLE_KEY=
ADMIN_EMAIL=
RESEND_API_KEY=
EMAIL_FROM=prenotazioni@praticamente.it
EMAIL_NOTIFY=genny@praticamente.it

# Chat
CHAT_API_KEY=
CHAT_PROVIDER_URL=     # if applicable
```

Commit a `.env.example` with all keys, no values.

---

## 14. SEO & Metadata

- `<html lang="it">`.
- Per-route metadata via Next's `generateMetadata`.
- Default title template: `%s — PraticaMente | Studio Commercialista`.
- Open Graph image: 1200×630, dark teal background, "PraticaMente" in Fraunces, gold underline.
- `sitemap.xml` and `robots.txt` generated by Next.
- Structured data (`schema.org`): `AccountingService` on the landing page, `FAQPage` on the FAQ section.

---

## 15. Accessibility

- WCAG 2.1 AA target.
- Visible focus rings everywhere.
- Booking flow fully keyboard-operable (calendar with arrow keys, Enter to pick).
- Form errors announced via `aria-live="polite"`.
- Color is never the only signal (status pills carry an icon + label).
- All images have meaningful `alt` text in Italian.
- `prefers-reduced-motion` disables non-essential transitions.

---

## 16. Quality Gates Before Handoff

A PR is mergeable only when:

- [ ] `npm run typecheck` passes (no `any` in domain code).
- [ ] `npm run lint` passes.
- [ ] `npm run build` produces no warnings about missing metadata or hydration.
- [ ] Lighthouse on `/` and `/prenota`: Performance ≥ 90, Accessibility = 100, Best Practices ≥ 95, SEO = 100.
- [ ] All forms tested with keyboard only.
- [ ] All copy in Italian, no English placeholders left.
- [ ] No API keys in client bundles (`grep -r "CHAT_API_KEY" .next/` returns nothing).
- [ ] At least one happy-path test on the booking POST (Vitest + Supabase test client or mocked).

---

## 17. Repository Layout

```
praticamente/
├── app/
│   ├── (marketing)/
│   │   ├── page.tsx                  # /
│   │   ├── servizi/page.tsx
│   │   ├── chi-sono/page.tsx
│   │   └── prenota/
│   │       ├── page.tsx
│   │       └── conferma/page.tsx
│   ├── admin/
│   │   ├── layout.tsx                # auth-protected
│   │   ├── login/page.tsx
│   │   ├── dashboard/page.tsx
│   │   ├── calendario/page.tsx
│   │   ├── appuntamenti/[id]/page.tsx
│   │   ├── servizi/page.tsx
│   │   ├── disponibilita/page.tsx
│   │   └── impostazioni/page.tsx
│   ├── api/
│   │   ├── bookings/route.ts
│   │   ├── availability/route.ts
│   │   └── chat/route.ts
│   ├── layout.tsx                    # root, fonts, theme
│   └── globals.css                   # tokens + tailwind layers
├── components/
│   ├── marketing/                    # Hero, ServiceCard, Testimonial, FAQ…
│   ├── booking/                      # ServicePicker, CalendarGrid, SlotList, DetailsForm
│   ├── admin/                        # CalendarView, AppointmentDrawer, AvailabilityEditor
│   ├── chat/                         # ChatWidget, ChatBubble, ChatMessage
│   └── ui/                           # shadcn primitives
├── lib/
│   ├── supabase/                     # browser + server clients
│   ├── chat/provider.ts
│   ├── booking/slots.ts              # slot generation logic
│   ├── email/templates/              # React Email
│   └── utils/
├── db/migrations/*.sql
├── public/
├── README.md                         # how to run + deploy
└── CLAUDE.md                         # this file
```

---

## 18. Build Order (suggested 2-week plan)

**Week 1**
- Day 1: Repo init, tokens, fonts, layout shell, marketing routes scaffolded.
- Day 2: Landing page (hero, services overview, how-it-works) — pixel pass.
- Day 3: Services page + Chi sono + FAQ + footer.
- Day 4: Supabase project, schema, RLS, seed services.
- Day 5: Public booking flow (steps 1 → 2 → 3 → confirmation), `/api/availability`, `/api/bookings`.

**Week 2**
- Day 6: Email templates + Resend wiring + .ics generation.
- Day 7: Admin auth + dashboard + appointments list/detail.
- Day 8: Admin calendar + edit/cancel/reschedule.
- Day 9: Availability editor (weekly rules + overrides) + services CRUD.
- Day 10: Chat widget UI + server proxy + system prompt.
- Day 11: SEO, metadata, sitemap, OG image, structured data.
- Day 12: Accessibility pass + Lighthouse + bug bash.
- Day 13: Buffer + Genny review + content swaps.
- Day 14: Deploy, DNS, email DKIM, handoff doc.

---

## 19. Open Questions for Genny

Track answers here as they come in.

- [ ] City / address to display in the top bar and footer.
- [ ] Real phone number, email, P.IVA, REA.
- [ ] Domain name confirmed? (`praticamente.it` placeholder)
- [ ] Logo: text-only wordmark OK, or commission a small mark?
- [ ] Portrait photograph for `/chi-sono` and the About preview.
- [ ] Chat provider details (vendor, endpoint, response format).
- [ ] Working hours and starting weekly availability.
- [ ] Default buffer between appointments (assumed 15 min).
- [ ] Should the chat persist transcripts? (default: yes, anonymous.)

---

## 20. Notes for Claude Code

- Prefer **server components** by default; promote to `'use client'` only where interactivity actually lives (calendar, forms, chat).
- Don't pull in a UI kit — install shadcn primitives one by one as you need them.
- Validate every API input with Zod. Never trust the client.
- All times in the database are `timestamptz`; only convert to `Europe/Rome` at the edges (UI and email).
- Resist scope creep: payments, document upload, and English version are explicitly v2.
- When you finish a page, take a screenshot and drop it in `docs/screens/` so Genny can review without running the app.
