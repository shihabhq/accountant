import path from "node:path";
import { defineConfig } from "prisma/config";
import { config } from "dotenv";

// Load .env.local so Prisma CLI picks up the DB credentials
config({ path: path.resolve(process.cwd(), ".env.local") });

export default defineConfig({
  schema: path.join("prisma", "schema.prisma"),
  datasource: {
    // Use the direct connection URL for migrations/schema push
    url: process.env.DIRECT_URL ?? process.env.DATABASE_URL,
  },
});
