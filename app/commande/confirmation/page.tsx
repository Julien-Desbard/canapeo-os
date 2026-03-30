import { db } from "@/db/client";
import { orders, orderLines, modules, fabrics } from "@/db/schema";
import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";

type Props = {
  searchParams: Promise<{ id?: string }>;
};

export default async function ConfirmationPage({ searchParams }: Props) {
  const { id } = await searchParams;
  const orderId = id ? parseInt(id) : NaN;

  if (isNaN(orderId)) notFound();

  // Récupère la commande
  const [order] = await db
    .select()
    .from(orders)
    .where(eq(orders.id, orderId));

  if (!order) notFound();

  // Récupère les lignes avec le nom du module et du tissu
  const lines = await db
    .select({
      quantity: orderLines.quantity,
      unitPrice: orderLines.unitPrice,
      moduleName: modules.name,
      fabricName: fabrics.name,
    })
    .from(orderLines)
    .innerJoin(modules, eq(orderLines.moduleId, modules.id))
    .innerJoin(fabrics, eq(orderLines.fabricId, fabrics.id))
    .where(eq(orderLines.orderId, orderId));

  const total = parseFloat(order.totalPrice);
  const deposit = parseFloat(order.depositAmount);
  const remaining = total - deposit;

  return (
    <div className="max-w-xl mx-auto px-6 py-12">
      {/* En-tête confirmation */}
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 text-xs font-medium px-3 py-1 rounded-full mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
          Commande enregistrée
        </div>
        <h1 className="text-xl font-semibold">
          Commande n°{String(order.id).padStart(4, "0")}
        </h1>
        <p className="text-sm text-neutral-500 mt-1">
          {new Date(order.createdAt).toLocaleDateString("fr-FR", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </p>
      </div>

      {/* Infos client */}
      <section className="mb-6">
        <h2 className="text-xs font-semibold uppercase tracking-wide text-neutral-400 mb-2">
          Client
        </h2>
        <div className="rounded-lg border border-neutral-200 p-4 space-y-1 text-sm">
          <p className="font-medium">{order.clientName}</p>
          {order.clientEmail && <p className="text-neutral-500">{order.clientEmail}</p>}
          {order.clientPhone && <p className="text-neutral-500">{order.clientPhone}</p>}
        </div>
      </section>

      {/* Lignes commande */}
      <section className="mb-6">
        <h2 className="text-xs font-semibold uppercase tracking-wide text-neutral-400 mb-2">
          Configuration
        </h2>
        <div className="rounded-lg border border-neutral-200 p-4 space-y-2 text-sm">
          {lines.map((line, i) => (
            <div key={i} className="flex justify-between">
              <span className="text-neutral-700">
                {line.quantity}× {line.moduleName}{" "}
                <span className="text-neutral-400">— {line.fabricName}</span>
              </span>
              <span className="font-medium">
                {(parseFloat(line.unitPrice) * line.quantity).toLocaleString("fr-FR")} €
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Récap financier */}
      <section className="mb-8">
        <div className="rounded-lg border border-neutral-200 p-4 space-y-2 text-sm">
          <div className="flex justify-between font-semibold text-base">
            <span>Total TTC</span>
            <span>{total.toLocaleString("fr-FR")} €</span>
          </div>
          <div className="flex justify-between text-neutral-500">
            <span>Acompte encaissé</span>
            <span>− {deposit.toLocaleString("fr-FR")} €</span>
          </div>
          <div className="flex justify-between border-t border-neutral-100 pt-2 font-medium">
            <span>Reste à payer</span>
            <span>{remaining.toLocaleString("fr-FR")} €</span>
          </div>
        </div>
      </section>

      <a
        href="/configurateur"
        className="inline-block rounded-lg border border-neutral-200 px-5 py-2.5 text-sm font-medium hover:bg-neutral-50 transition-colors"
      >
        Nouvelle commande
      </a>
    </div>
  );
}
