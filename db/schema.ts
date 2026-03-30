import {
  integer,
  numeric,
  pgEnum,
  pgTable,
  serial,
  text,
  timestamp,
  varchar,
} from "drizzle-orm/pg-core";

// --- Modules (sections de canapé) ---
export const modules = pgTable("modules", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 100 }).notNull(),
  description: text("description"),
  basePrice: numeric("base_price", { precision: 10, scale: 2 }).notNull(),
  // Prix de revient interne — "boîte noire", jamais exposé au client
  costPrice: numeric("cost_price", { precision: 10, scale: 2 }),
});

// --- Tissus ---
export const fabrics = pgTable("fabrics", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 100 }).notNull(),
  material: varchar("material", { length: 100 }),
  colorHex: varchar("color_hex", { length: 7 }),
  priceModifier: numeric("price_modifier", { precision: 10, scale: 2 }).notNull().default("0"),
});

// --- Statut commande ---
export const orderStatusEnum = pgEnum("order_status", [
  "pending",
  "confirmed",
  "cancelled",
]);

// --- Commandes ---
export const orders = pgTable("orders", {
  id: serial("id").primaryKey(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  clientName: varchar("client_name", { length: 200 }).notNull(),
  clientEmail: varchar("client_email", { length: 200 }),
  clientPhone: varchar("client_phone", { length: 30 }),
  totalPrice: numeric("total_price", { precision: 10, scale: 2 }).notNull(),
  depositAmount: numeric("deposit_amount", { precision: 10, scale: 2 }).notNull(),
  status: orderStatusEnum("status").default("confirmed").notNull(),
  // Suivi des encaissements — null = pas encore reçu
  depositPaidAt: timestamp("deposit_paid_at"),
  balancePaidAt: timestamp("balance_paid_at"),
});

// --- Lignes de commande ---
export const orderLines = pgTable("order_lines", {
  id: serial("id").primaryKey(),
  orderId: integer("order_id").references(() => orders.id).notNull(),
  moduleId: integer("module_id").references(() => modules.id).notNull(),
  fabricId: integer("fabric_id").references(() => fabrics.id).notNull(),
  quantity: integer("quantity").notNull().default(1),
  unitPrice: numeric("unit_price", { precision: 10, scale: 2 }).notNull(),
});
