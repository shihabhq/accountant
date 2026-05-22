import path from "node:path";
import { config } from "dotenv";

// Load .env.local before anything else
config({ path: path.resolve(process.cwd(), ".env.local") });

import { Pool } from "pg";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL ?? process.env.DIRECT_URL,
});
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("Seeding services...");

  const services = [
    {
      slug: "dichiarazione-redditi",
      name: "Dichiarazione dei Redditi",
      description: "730, Redditi PF, dichiarazioni per privati e autonomi.",
      duration_minutes: 60,
      price_hint: "a partire da €150",
      display_order: 1,
    },
    {
      slug: "apertura-partita-iva",
      name: "Apertura Partita IVA",
      description:
        "Codice ATECO, regime fiscale, INPS, comunicazioni iniziali.",
      duration_minutes: 45,
      price_hint: "a partire da €100",
      display_order: 2,
    },
    {
      slug: "regime-forfettario",
      name: "Regime Forfettario",
      description:
        "Gestione completa per freelance: fatture, scadenze, imposta sostitutiva.",
      duration_minutes: 45,
      price_hint: "a partire da €600/anno",
      display_order: 3,
    },
    {
      slug: "consulenza-fiscale",
      name: "Consulenza Fiscale",
      description: "Una domanda specifica, una risposta chiara.",
      duration_minutes: 30,
      price_hint: "a partire da €80",
      display_order: 4,
    },
    {
      slug: "contabilita-aziendale",
      name: "Contabilità Aziendale",
      description:
        "Tenuta libri, bilanci, adempimenti per SRL e ditte individuali.",
      duration_minutes: 60,
      price_hint: "a partire da €200/mese",
      display_order: 5,
    },
    {
      slug: "successioni-donazioni",
      name: "Successioni e Donazioni",
      description:
        "Pratiche, dichiarazione di successione, voltura catastale.",
      duration_minutes: 60,
      price_hint: "a partire da €300",
      display_order: 6,
    },
    {
      slug: "pianificazione-tributaria",
      name: "Pianificazione Tributaria",
      description:
        "Strategia annuale per ottimizzare carico fiscale e flussi di cassa.",
      duration_minutes: 60,
      price_hint: "a partire da €200",
      display_order: 7,
    },
  ];

  for (const service of services) {
    await prisma.service.upsert({
      where: { slug: service.slug },
      update: {},
      create: service,
    });
  }

  console.log(`✓ Seeded ${services.length} services`);

  // Weekly availability: Mon–Fri, 09:00–13:00 and 14:30–18:00
  // Using $executeRaw with explicit time literals to avoid timezone conversion issues
  console.log("Seeding availability rules...");

  await prisma.$executeRaw`DELETE FROM availability_rules`;

  await prisma.$executeRaw`
    INSERT INTO availability_rules (day_of_week, start_time, end_time, is_active)
    VALUES
      (1, '09:00'::time, '13:00'::time, true),
      (1, '14:30'::time, '18:00'::time, true),
      (2, '09:00'::time, '13:00'::time, true),
      (2, '14:30'::time, '18:00'::time, true),
      (3, '09:00'::time, '13:00'::time, true),
      (3, '14:30'::time, '18:00'::time, true),
      (4, '09:00'::time, '13:00'::time, true),
      (4, '14:30'::time, '18:00'::time, true),
      (5, '09:00'::time, '13:00'::time, true),
      (5, '14:30'::time, '17:00'::time, true)
  `;

  console.log(`✓ Seeded 10 availability rules`);
  console.log("\nDone! Run db/rls.sql in Supabase SQL Editor to enable RLS.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });
