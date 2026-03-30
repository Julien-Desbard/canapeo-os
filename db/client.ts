import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";

// Réutilise une seule connexion Pool en développement (hot-reload Next.js)
const globalForPg = global as unknown as { pool: Pool };

const pool =
  globalForPg.pool ??
  new Pool({
    connectionString: process.env.DATABASE_URL!,
  });

if (process.env.NODE_ENV !== "production") globalForPg.pool = pool;

export const db = drizzle(pool, { schema });
