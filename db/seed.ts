/**
 * Seed de démonstration — données Canapeo-OS
 * Exécuter : npx tsx db/seed.ts
 */
import { Pool } from "pg";
import { drizzle } from "drizzle-orm/node-postgres";
import { modules, fabrics } from "./schema";
import * as dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

const pool = new Pool({ connectionString: process.env.DATABASE_URL! });
const db = drizzle(pool);

async function main() {
  console.log("🌱 Seeding...");

  // Vider les tables dans l'ordre (FK)
  await db.delete(fabrics);
  await db.delete(modules);

  // --- Modules (costPrice = prix de revient interne ~55% du prix de vente) ---
  await db.insert(modules).values([
    {
      name: "Assise droite",
      description: "Élément de base, s'assemble avec d'autres modules.",
      basePrice: "650.00",
      costPrice: "360.00",
    },
    {
      name: "Angle 90°",
      description: "Pièce d'angle pour former un canapé en L ou en U.",
      basePrice: "980.00",
      costPrice: "540.00",
    },
    {
      name: "Méridienne",
      description: "Dossier incliné pour une position allongée.",
      basePrice: "850.00",
      costPrice: "470.00",
    },
    {
      name: "Pouf",
      description: "Repose-pieds ou assise supplémentaire.",
      basePrice: "420.00",
      costPrice: "230.00",
    },
  ]);

  // --- Tissus ---
  await db.insert(fabrics).values([
    {
      name: "Velours Cobalt",
      material: "Velours",
      colorHex: "#3B4FCC",
      priceModifier: "120.00",
    },
    {
      name: "Velours Terracotta",
      material: "Velours",
      colorHex: "#C0614B",
      priceModifier: "120.00",
    },
    {
      name: "Lin Naturel",
      material: "Lin",
      colorHex: "#D4C5A9",
      priceModifier: "0.00",
    },
    {
      name: "Lin Gris Perle",
      material: "Lin",
      colorHex: "#B8B8C0",
      priceModifier: "0.00",
    },
    {
      name: "Bouclé Ivoire",
      material: "Bouclé",
      colorHex: "#F5F0E8",
      priceModifier: "200.00",
    },
    {
      name: "Cuir Cognac",
      material: "Cuir",
      colorHex: "#A0522D",
      priceModifier: "350.00",
    },
  ]);

  console.log("✅ Seed terminé.");
  await pool.end();
}

main().catch((err) => {
  console.error("❌ Erreur seed :", err);
  process.exit(1);
});
