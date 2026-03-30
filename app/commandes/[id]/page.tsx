import { db } from "@/db/client";
import { orders, orderLines, modules, fabrics } from "@/db/schema";
import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import { PaymentActions } from "./PaymentActions";

type Props = { params: Promise<{ id: string }> };

export default async function CommandeDetailPage({ params }: Props) {
  const { id } = await params;
  const orderId = parseInt(id);
  if (isNaN(orderId)) notFound();

  const [order] = await db.select().from(orders).where(eq(orders.id, orderId));
  if (!order) notFound();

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
    <div className="max-w-xl mx-auto px-6 py-8">
      <a
        href="/commandes"
        className="text-xs text-neutral-400 hover:text-neutral-700 mb-6 inline-block"
      >
        ← Toutes les commandes
      </a>

      <h1 className="text-xl font-semibold mb-1">
        Commande n°{String(order.id).padStart(4, "0")}
      </h1>
      <p className="text-sm text-neutral-500 mb-8">
        {new Date(order.createdAt).toLocaleDateString("fr-FR", {
          day: "numeric", month: "long", year: "numeric",
        })}
      </p>

      {/* Client */}
      <section className="mb-6">
        <h2 className="text-xs font-semibold uppercase tracking-wide text-neutral-400 mb-2">Client</h2>
        <div className="rounded-lg border border-neutral-200 p-4 space-y-1 text-sm">
          <p className="font-medium">{order.clientName}</p>
          {order.clientEmail && <p className="text-neutral-500">{order.clientEmail}</p>}
          {order.clientPhone && <p className="text-neutral-500">{order.clientPhone}</p>}
        </div>
      </section>

      {/* Configuration */}
      <section className="mb-6">
        <h2 className="text-xs font-semibold uppercase tracking-wide text-neutral-400 mb-2">Configuration</h2>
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
        <h2 className="text-xs font-semibold uppercase tracking-wide text-neutral-400 mb-2">Paiements</h2>
        <div className="rounded-lg border border-neutral-200 p-4 space-y-3 text-sm">
          <div className="flex justify-between font-semibold text-base">
            <span>Total TTC</span>
            <span>{total.toLocaleString("fr-FR")} €</span>
          </div>

          {/* Acompte */}
          <div className="flex items-center justify-between border-t border-neutral-100 pt-3">
            <div>
              <p className="font-medium">Acompte</p>
              <p className="text-neutral-500">{deposit.toLocaleString("fr-FR")} €</p>
            </div>
            {order.depositPaidAt ? (
              <span className="text-xs text-green-700 bg-green-50 px-2 py-1 rounded-full">
                Reçu le {new Date(order.depositPaidAt).toLocaleDateString("fr-FR")}
              </span>
            ) : (
              <PaymentActions orderId={order.id} type="deposit" />
            )}
          </div>

          {/* Solde */}
          <div className="flex items-center justify-between border-t border-neutral-100 pt-3">
            <div>
              <p className="font-medium">Solde</p>
              <p className="text-neutral-500">{remaining.toLocaleString("fr-FR")} €</p>
            </div>
            {order.balancePaidAt ? (
              <span className="text-xs text-green-700 bg-green-50 px-2 py-1 rounded-full">
                Reçu le {new Date(order.balancePaidAt).toLocaleDateString("fr-FR")}
              </span>
            ) : (
              <PaymentActions orderId={order.id} type="balance" />
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
