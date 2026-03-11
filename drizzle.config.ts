import { defineConfig } from "drizzle-kit";

// Load .env.local so DATABASE_URL is available when running drizzle-kit
import { config } from "dotenv";
config({ path: ".env.local" });
config(); // .env fallback

// Use direct connection (port 5432) for push/pull – pooler (6543) can hang at "Pulling schema from database".
// In Supabase: Settings > Database > "Connection string" > "URI" and choose "Session mode" or replace :6543 with :5432.
const databaseUrl =
  process.env.DIRECT_DATABASE_URL ?? process.env.DATABASE_URL?.replace(/:6543\//, ":5432/") ?? process.env.DATABASE_URL!;

export default defineConfig({
  schema: "./lib/db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: databaseUrl,
  },
});
