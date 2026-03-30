import { defineConfig } from "drizzle-kit";
import * as dotenv from "dotenv";

// drizzle-kit ne charge pas .env.local automatiquement (contrairement à Next.js)
dotenv.config({ path: ".env.local" });

export default defineConfig({
  schema: "./db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});
